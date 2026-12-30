'use strict';
/**
 * 知识库文件解析与素材检索（零依赖）。
 * 支持：txt / md / markdown / csv / tsv / json / html / htm / docx
 * docx 用内置 zlib 解析 ZIP 中央目录，提取 word/document.xml 的文本。
 */
const path = require('path');
const zlib = require('zlib');

const MAX_TEXT_CHARS = 20000; // 单篇入库最大字符数
const SUPPORTED = ['txt', 'md', 'markdown', 'csv', 'tsv', 'json', 'html', 'htm', 'docx'];

function decodeEntities(s) {
  return String(s || '')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&apos;/gi, "'")
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(parseInt(d, 10)))
    .replace(/&amp;/gi, '&');
}

function stripHtml(html) {
  return decodeEntities(
    String(html || '')
      .replace(/<(script|style)[\s\S]*?<\/\1>/gi, ' ')
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<\/(p|div|li|h[1-6]|tr)>/gi, '\n')
      .replace(/<[^>]+>/g, ' ')
  )
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function normalizeText(text) {
  return String(text || '')
    .replace(/^\uFEFF/, '')
    .replace(/\r\n?/g, '\n')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

/* ------------------------------- ZIP / DOCX ------------------------------- */
function readZipEntry(buf, wantedName) {
  // 从末尾找 End of Central Directory (0x06054b50)
  let eocd = -1;
  for (let i = buf.length - 22; i >= Math.max(0, buf.length - 22 - 65535); i--) {
    if (buf.readUInt32LE(i) === 0x06054b50) {
      eocd = i;
      break;
    }
  }
  if (eocd < 0) throw new Error('不是合法的 zip/docx 文件');
  const count = buf.readUInt16LE(eocd + 10);
  let off = buf.readUInt32LE(eocd + 16);
  for (let n = 0; n < count; n++) {
    if (buf.readUInt32LE(off) !== 0x02014b50) break;
    const method = buf.readUInt16LE(off + 10);
    const compSize = buf.readUInt32LE(off + 20);
    const nameLen = buf.readUInt16LE(off + 28);
    const extraLen = buf.readUInt16LE(off + 30);
    const commentLen = buf.readUInt16LE(off + 32);
    const localOff = buf.readUInt32LE(off + 42);
    const name = buf.toString('utf8', off + 46, off + 46 + nameLen);
    if (name === wantedName) {
      const lnameLen = buf.readUInt16LE(localOff + 26);
      const lextraLen = buf.readUInt16LE(localOff + 28);
      const start = localOff + 30 + lnameLen + lextraLen;
      const data = buf.subarray(start, start + compSize);
      if (method === 0) return data;
      if (method === 8) return zlib.inflateRawSync(data);
      throw new Error('docx 使用了不支持的压缩方式: ' + method);
    }
    off += 46 + nameLen + extraLen + commentLen;
  }
  throw new Error('docx 中找不到正文（word/document.xml）');
}

function docxToText(buf) {
  const xml = readZipEntry(buf, 'word/document.xml').toString('utf8');
  return normalizeText(
    decodeEntities(
      xml
        .replace(/<w:tab[^>]*\/>/g, '\t')
        .replace(/<w:br[^>]*\/>/g, '\n')
        .replace(/<\/w:p>/g, '\n')
        .replace(/<[^>]+>/g, '')
    )
  );
}

/* -------------------------------- extract -------------------------------- */
function extractFile(filename, buf) {
  const ext = path.extname(String(filename || '')).slice(1).toLowerCase();
  if (!SUPPORTED.includes(ext)) {
    throw Object.assign(new Error(`不支持的文件类型 .${ext || '(无扩展名)'}，支持：${SUPPORTED.join(' / ')}`), { status: 400 });
  }
  let text;
  if (ext === 'docx') {
    try {
      text = docxToText(buf);
    } catch (e) {
      throw Object.assign(new Error('docx 解析失败：' + e.message), { status: 400 });
    }
  } else {
    const raw = buf.toString('utf8');
    if (ext === 'html' || ext === 'htm') text = stripHtml(raw);
    else if (ext === 'json') {
      try {
        text = JSON.stringify(JSON.parse(raw), null, 2);
      } catch {
        text = raw;
      }
      text = normalizeText(text);
    } else text = normalizeText(raw);
  }
  if (!text) throw Object.assign(new Error('文件内容为空或无法提取文本'), { status: 400 });
  const truncated = text.length > MAX_TEXT_CHARS;
  return { ext, text: text.slice(0, MAX_TEXT_CHARS), chars: Math.min(text.length, MAX_TEXT_CHARS), truncated, originalChars: text.length };
}

/* ------------------------------ 相关度检索 ------------------------------ */
function tokenize(s) {
  const out = new Set();
  const low = String(s || '').toLowerCase();
  for (const w of low.match(/[a-z0-9]{2,}/g) || []) out.add(w);
  const cjk = low.replace(/[^\u4e00-\u9fff]+/g, ' ');
  for (const seg of cjk.split(/\s+/)) {
    for (let i = 0; i < seg.length - 1; i++) out.add(seg.slice(i, i + 2));
  }
  return [...out];
}

/**
 * 从知识库文档里挑出与 query 最相关的片段拼接为素材上下文。
 * docs: [{id,name,text}]，返回 { text, used:[{id,name}] }
 */
function buildContext(docs, query, maxChars = 6000) {
  if (!Array.isArray(docs) || !docs.length) return { text: '', used: [] };
  const tokens = tokenize(query);
  const scored = docs
    .map((d) => {
      const hay = String(d.text || '').toLowerCase();
      const title = String(d.name || '').toLowerCase();
      let score = 0;
      for (const t of tokens) {
        if (title.includes(t)) score += 3;
        const idx = hay.indexOf(t);
        if (idx >= 0) {
          score += 1;
          // 统计出现次数，封顶避免长文刷分
          let cnt = 0;
          let p = idx;
          while (cnt < 5 && (p = hay.indexOf(t, p)) >= 0) {
            cnt++;
            p += t.length;
          }
          score += (cnt - 1) * 0.2;
        }
      }
      return { d, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score);

  // 没有任何命中时退化为最近导入的 1 篇
  const picked = scored.length ? scored.slice(0, 3).map((x) => x.d) : [docs[0]];
  const used = [];
  let text = '';
  for (const d of picked) {
    const remain = maxChars - text.length;
    if (remain < 200) break;
    const body = String(d.text || '').slice(0, remain - 60);
    if (!body) continue;
    text += `【素材：${d.name}】\n${body}\n\n`;
    used.push({ id: d.id, name: d.name });
  }
  return { text: text.trim(), used };
}

module.exports = { extractFile, buildContext, tokenize, SUPPORTED, MAX_TEXT_CHARS };
