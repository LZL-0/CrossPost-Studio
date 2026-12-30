'use strict';
/**
 * 知识库文件解析与素材检索（零依赖）。
 * 支持：txt / md / markdown / csv / tsv / json / html / htm / docx
 * docx 用内置 zlib 解析 ZIP 中央目录，提取 word/document.xml 的文本。
 */
const path = require('path');
const zlib = require('zlib');

const MAX_TEXT_CHARS = 20000; // 单篇入库最大字符数
const SUPPORTED = ['txt', 'md', 'markdown', 'csv', 'tsv', 'json', 'html', 'htm', 'docx', 'pptx'];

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

/* ------------------------------- ZIP / DOCX / PPTX ------------------------------- */
function listZipEntries(buf) {
  // 从末尾找 End of Central Directory (0x06054b50)
  let eocd = -1;
  for (let i = buf.length - 22; i >= Math.max(0, buf.length - 22 - 65535); i--) {
    if (buf.readUInt32LE(i) === 0x06054b50) {
      eocd = i;
      break;
    }
  }
  if (eocd < 0) throw new Error('不是合法的 zip 文件（docx/pptx 本质是 zip 压缩包）');
  const count = buf.readUInt16LE(eocd + 10);
  let off = buf.readUInt32LE(eocd + 16);
  const entries = [];
  for (let n = 0; n < count; n++) {
    if (buf.readUInt32LE(off) !== 0x02014b50) break;
    const method = buf.readUInt16LE(off + 10);
    const compSize = buf.readUInt32LE(off + 20);
    const nameLen = buf.readUInt16LE(off + 28);
    const extraLen = buf.readUInt16LE(off + 30);
    const commentLen = buf.readUInt16LE(off + 32);
    const localOff = buf.readUInt32LE(off + 42);
    const name = buf.toString('utf8', off + 46, off + 46 + nameLen);
    entries.push({ name, method, compSize, localOff });
    off += 46 + nameLen + extraLen + commentLen;
  }
  return entries;
}

function readZipEntryData(buf, entry) {
  const lnameLen = buf.readUInt16LE(entry.localOff + 26);
  const lextraLen = buf.readUInt16LE(entry.localOff + 28);
  const start = entry.localOff + 30 + lnameLen + lextraLen;
  const data = buf.subarray(start, start + entry.compSize);
  if (entry.method === 0) return data;
  if (entry.method === 8) return zlib.inflateRawSync(data);
  throw new Error('使用了不支持的压缩方式: ' + entry.method);
}

function readZipEntry(buf, wantedName) {
  const entry = listZipEntries(buf).find((e) => e.name === wantedName);
  if (!entry) throw new Error('压缩包中找不到 ' + wantedName);
  return readZipEntryData(buf, entry);
}

function docxToText(buf) {
  let xml;
  try {
    xml = readZipEntry(buf, 'word/document.xml').toString('utf8');
  } catch (e) {
    throw new Error('找不到正文（word/document.xml）：' + e.message);
  }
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

// 从 PowerPoint 的 DrawingML 片段里提取可见文字：
// 只取 <a:t> 文本节点（忽略 tableStyleId 等非文本节点）；普通段落一行，表格行用 " | " 连接单元格
function drawmlToLines(xml) {
  const lines = [];
  let cur = '';
  let cell = null;
  let row = null;
  const pushLine = (s) => {
    const t = String(s || '').replace(/\s+/g, ' ').trim();
    if (t) lines.push(t);
  };
  const re = /<a:tc\b[^>]*>|<a:tr\b[^>]*>|<\/a:tc>|<\/a:tr>|<a:t\b[^>]*>([\s\S]*?)<\/a:t>|<a:br\b[^>]*\/>|<\/a:p>/g;
  let m;
  while ((m = re.exec(xml))) {
    const tok = m[0];
    if (tok.startsWith('<a:tc')) {
      cell = [];
    } else if (tok.startsWith('<a:tr')) {
      row = [];
    } else if (tok.startsWith('</a:tc')) {
      if (row) row.push((cell || []).join(' ').trim());
      cell = null;
    } else if (tok.startsWith('</a:tr')) {
      if (row) {
        const cells = row.map((c) => c.replace(/\s+/g, ' ').trim());
        if (cells.some(Boolean)) lines.push(cells.join(' | '));
      }
      row = null;
    } else if (tok.startsWith('<a:t')) {
      const txt = decodeEntities(m[1] || '');
      if (cell) cell.push(txt);
      else cur += txt;
    } else if (tok.startsWith('<a:br')) {
      pushLine(cur);
      cur = '';
    } else if (tok === '</a:p>') {
      if (!cell) {
        pushLine(cur);
        cur = '';
      }
    }
  }
  pushLine(cur);
  return lines;
}

function slideNo(name) {
  const m = /(\d+)\.xml$/i.exec(name);
  return m ? parseInt(m[1], 10) : 0;
}

function pptxToText(buf) {
  const entries = listZipEntries(buf);
  const slides = entries
    .filter((e) => /^ppt\/slides\/slide\d+\.xml$/i.test(e.name))
    .sort((a, b) => slideNo(a.name) - slideNo(b.name));
  if (!slides.length) throw new Error('找不到幻灯片（ppt/slides/slide*.xml）');
  const notes = entries.filter((e) => /^ppt\/notesSlides\/notesSlide\d+\.xml$/i.test(e.name));
  const notesByNo = new Map(notes.map((e) => [slideNo(e.name), e]));
  const parts = [];
  for (const s of slides) {
    const no = slideNo(s.name);
    const lines = drawmlToLines(readZipEntryData(buf, s).toString('utf8'));
    let block = `【第 ${no} 页】\n${lines.join('\n')}`;
    const n = notesByNo.get(no);
    if (n) {
      let nlines = [];
      try {
        nlines = drawmlToLines(readZipEntryData(buf, n).toString('utf8')).filter((l) => l !== String(no) && !/^\d+$/.test(l));
      } catch {}
      if (nlines.length) block += `\n（备注：${nlines.join(' ')}）`;
    }
    parts.push(block);
  }
  return normalizeText(parts.join('\n\n'));
}

/* -------------------------------- extract -------------------------------- */
function extractFile(filename, buf) {
  const ext = path.extname(String(filename || '')).slice(1).toLowerCase();
  if (ext === 'ppt') {
    throw Object.assign(new Error('不支持旧版 .ppt 二进制格式，请在 PowerPoint / WPS 中另存为 .pptx 后再导入'), { status: 400 });
  }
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
  } else if (ext === 'pptx') {
    try {
      text = pptxToText(buf);
    } catch (e) {
      throw Object.assign(new Error('pptx 解析失败：' + e.message), { status: 400 });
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
