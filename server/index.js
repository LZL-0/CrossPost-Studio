'use strict';
/**
 * CrossPost Studio - local API server (zero npm dependencies).
 * Run: node server/index.js   →  http://127.0.0.1:8787
 */
const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');
const store = require('./store');
const platforms = require('./platforms');
const queue = require('./queue');
const browserAdapter = require('./adapters/browser');
const aiAdapter = require('./adapters/ai');
const kb = require('./kb');
const autopilot = require('./autopilot');

const PORT = Number(process.env.PORT || 8787);
const HOST = process.env.HOST || '127.0.0.1';
const PUBLIC_DIR = path.join(__dirname, '..', 'public');
const VERSION = require('../package.json').version;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
};

function send(res, status, body, headers = {}) {
  const isObj = typeof body === 'object' && !Buffer.isBuffer(body);
  const payload = isObj ? JSON.stringify(body) : body;
  res.writeHead(status, Object.assign({ 'Content-Type': isObj ? 'application/json; charset=utf-8' : 'text/plain; charset=utf-8' }, headers));
  res.end(payload);
}

const KB_MAX_BYTES = 200 * 1024 * 1024; // 知识库单文件上限 200MB

function readBody(req, maxBytes = 8 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    let raw = '';
    let overflow = false;
    req.on('data', (c) => {
      if (overflow) return;
      if (raw.length + c.length > maxBytes) {
        overflow = true;
        raw = '';
        return;
      }
      raw += c;
    });
    req.on('end', () => {
      if (overflow) return reject(Object.assign(new Error('body too large'), { status: 413 }));
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error('invalid JSON body'));
      }
    });
    req.on('error', (e) => reject(Object.assign(new Error(e.message), { status: 400 })));
  });
}

// 读取原始二进制请求体（用于大文件上传，避免 base64 膨胀）
function readRaw(req, maxBytes) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    let overflow = false;
    req.on('data', (c) => {
      if (overflow) return; // 超限后继续排空数据，最后返回明确错误
      total += c.length;
      if (total > maxBytes) {
        overflow = true;
        chunks.length = 0;
        return;
      }
      chunks.push(c);
    });
    req.on('end', () => {
      if (overflow) return reject(Object.assign(new Error(`文件超过 ${Math.round(maxBytes / 1024 / 1024)}MB 限制`), { status: 413 }));
      resolve(Buffer.concat(chunks));
    });
    req.on('error', (e) => reject(Object.assign(new Error(e.message), { status: 400 })));
  });
}

/* ------------------------- in-memory capture sessions ------------------------- */
const captures = new Map();

function parseCookieString(str) {
  return String(str || '')
    .split(';')
    .map((p) => p.trim())
    .filter(Boolean)
    .map((pair) => {
      const i = pair.indexOf('=');
      return { name: pair.slice(0, i).trim(), value: pair.slice(i + 1).trim(), path: '/', secure: true, sameSite: 'Lax' };
    })
    .filter((c) => c.name);
}

const routes = [];
const route = (method, pattern, handler) => routes.push({ method, pattern, handler });

/* ------------------------------- platforms ------------------------------- */
route('GET', /^\/api\/platforms$/, () => platforms.list());

route('GET', /^\/api\/system$/, () => ({
  version: VERSION,
  platform: process.platform,
  node: process.version,
  host: os.hostname(),
  dataDir: store.DATA_DIR,
  playwright: browserAdapter.available(),
  dryRun: !!store.settings().dryRun,
  desktop: false,
}));

/* -------------------------------- accounts -------------------------------- */
route('GET', /^\/api\/accounts$/, () => store.listAccounts());

route('POST', /^\/api\/accounts$/, async (req) => {
  const { platformId, label, fields } = await readBody(req);
  const p = platforms.get(platformId);
  if (!p) throw Object.assign(new Error('unknown platform'), { status: 400 });
  if (p.authType !== 'token') throw Object.assign(new Error('use /api/auth/* for session platforms'), { status: 400 });
  const secret = {};
  const missing = [];
  for (const f of p.fields || []) {
    const v = (fields || {})[f.key];
    if (!v) missing.push(f.label);
    secret[f.key] = String(v || '').trim();
  }
  if (missing.length) throw Object.assign(new Error('缺少字段: ' + missing.join(', ')), { status: 400 });
  const id = store.saveAccount({ platformId, label: label || secret.username || secret.siteUrl || p.name, secret, authType: 'token', status: 'unauthorized' });
  return { id };
});

route('POST', /^\/api\/auth\/paste$/, async (req) => {
  const { platformId, label, cookieString, userAgent } = await readBody(req);
  const p = platforms.get(platformId);
  if (!p) throw Object.assign(new Error('unknown platform'), { status: 400 });
  const cookies = parseCookieString(cookieString);
  if (!cookies.length) throw Object.assign(new Error('cookie 为空'), { status: 400 });
  const key = p.detect && p.detect.cookie;
  const ok = !key || cookies.some((c) => c.name === key);
  const id = store.saveAccount({
    platformId,
    label: label || `${p.name} 账号`,
    secret: { cookies, userAgent: userAgent || '' },
    authType: 'session',
    status: ok ? 'authorized' : 'expired',
  });
  return { id, ok, cookieCount: cookies.length, keyCookie: key || null };
});

// used by the Electron authorization window (cookie array, already structured)
route('POST', /^\/api\/auth\/cookies$/, async (req) => {
  const { platformId, label, cookies, userAgent } = await readBody(req);
  const p = platforms.get(platformId);
  if (!p) throw Object.assign(new Error('unknown platform'), { status: 400 });
  const list = Array.isArray(cookies) ? cookies.filter((c) => c && c.name) : [];
  if (!list.length) throw Object.assign(new Error('没有抓到任何 cookie'), { status: 400 });
  const key = p.detect && p.detect.cookie;
  const ok = !key || list.some((c) => c.name === key);
  const id = store.saveAccount({
    platformId,
    label: label || `${p.name} 账号`,
    secret: { cookies: list, userAgent: userAgent || '' },
    authType: 'session',
    status: ok ? 'authorized' : 'expired',
  });
  return { id, ok, cookieCount: list.length, keyCookie: key || null };
});

route('POST', /^\/api\/auth\/browser-start$/, async (req) => {
  const { platformId } = await readBody(req);
  const p = platforms.get(platformId);
  if (!p) throw Object.assign(new Error('unknown platform'), { status: 400 });
  if (!browserAdapter.available()) {
    throw Object.assign(new Error('Playwright 未安装，请用「粘贴 Cookie」或桌面版窗口授权'), { status: 501, code: 'NO_PLAYWRIGHT' });
  }
  const sid = store.uid('cap');
  const state = { id: sid, platformId, status: 'running', log: [], startedAt: new Date().toISOString() };
  captures.set(sid, state);
  browserAdapter
    .captureLogin({
      platformId,
      loginUrl: p.loginUrl,
      detect: p.detect,
      onLog: (m) => state.log.push(m),
    })
    .then((out) => {
      state.status = 'done';
      state.result = out;
      if (out.cookies && out.cookies.length) {
        const key = p.detect && p.detect.cookie;
        const ok = !key || out.cookies.some((c) => c.name === key);
        state.accountId = store.saveAccount({
          platformId,
          label: out.title || `${p.name} 账号`,
          secret: { cookies: out.cookies, userAgent: out.userAgent },
          authType: 'session',
          status: ok ? 'authorized' : 'expired',
        });
        state.ok = ok;
      }
    })
    .catch((e) => {
      state.status = 'error';
      state.error = e.message;
    });
  return { sessionId: sid };
});

route('GET', /^\/api\/auth\/status\/([\w-]+)$/, (req, m) => {
  const s = captures.get(m[1]);
  if (!s) throw Object.assign(new Error('not found'), { status: 404 });
  return s;
});

route('POST', /^\/api\/auth\/([\w-]+)\/verify$/, async (req, m) => {
  const out = await queue.verify({ accountId: m[1] });
  return Object.assign({ accountId: m[1] }, out);
});

route('DELETE', /^\/api\/accounts\/([\w-]+)$/, (req, m) => {
  const ok = store.deleteAccount(m[1]);
  if (!ok) throw Object.assign(new Error('not found'), { status: 404 });
  return { ok };
});

/* --------------------------------- posts --------------------------------- */
route('GET', /^\/api\/posts$/, () => store.listPosts());
route('POST', /^\/api\/posts$/, async (req) => {
  const body = await readBody(req);
  if (!body.title && !body.body) throw Object.assign(new Error('标题和正文不能都为空'), { status: 400 });
  return store.savePost(body);
});
route('DELETE', /^\/api\/posts\/([\w-]+)$/, (req, m) => {
  if (!store.deletePost(m[1])) throw Object.assign(new Error('not found'), { status: 404 });
  return { ok: true };
});

/* -------------------------------- publish -------------------------------- */
route('POST', /^\/api\/publish$/, async (req) => {
  const { postId, accountIds } = await readBody(req);
  if (!store.getPost(postId)) throw Object.assign(new Error('文章不存在'), { status: 404 });
  if (!Array.isArray(accountIds) || !accountIds.length) throw Object.assign(new Error('请至少选择一个账号'), { status: 400 });
  const jobs = [];
  for (const id of accountIds) {
    try {
      jobs.push(queue.makeJob({ postId, accountId: id }));
    } catch (e) {
      jobs.push({ accountId: id, status: 'failed', error: e.message });
    }
  }
  return { jobs };
});

route('GET', /^\/api\/jobs$/, () => store.listJobs());
route('GET', /^\/api\/jobs\/([\w-]+)$/, (req, m) => {
  const j = store.getJob(m[1]);
  if (!j) throw Object.assign(new Error('not found'), { status: 404 });
  return j;
});
// 清空已结束任务的日志（排队中/发布中的保留）
route('DELETE', /^\/api\/jobs$/, () => ({ ok: true, removed: store.clearJobs() }));
// 删除单条任务日志
route('DELETE', /^\/api\/jobs\/([\w-]+)$/, (req, m) => {
  const j = store.getJob(m[1]);
  if (!j) throw Object.assign(new Error('not found'), { status: 404 });
  if (j.status === 'queued' || j.status === 'running') {
    throw Object.assign(new Error('任务进行中，暂不能删除'), { status: 409 });
  }
  store.deleteJob(m[1]);
  return { ok: true };
});

/* -------------------------------- settings -------------------------------- */
route('GET', /^\/api\/settings$/, () => store.settings());
route('POST', /^\/api\/settings$/, async (req) => store.saveSettings(await readBody(req)));

/* ----------------------------------- AI ----------------------------------- */
// 保存 AI 接口配置（apiKey 留空表示不修改已保存的 key）
route('POST', /^\/api\/settings\/ai$/, async (req) => {
  const body = await readBody(req);
  return store.saveAiConfig({ baseUrl: body.baseUrl, model: body.model, apiKey: body.apiKey });
});
// 根据主题生成文章（标题 + Markdown 正文 + 标签）；默认自动从知识库检索相关素材
route('POST', /^\/api\/ai\/generate$/, async (req) => {
  const body = (await readBody(req)) || {};
  let materials = '';
  let usedKb = [];
  if (body.useKb !== false) {
    const docs = store.listKnowledgeFull();
    if (docs.length) {
      const ctx = kb.buildContext(docs, [body.topic, body.keywords, body.extra].filter(Boolean).join(' '));
      materials = ctx.text;
      usedKb = ctx.used;
    }
  }
  const out = await aiAdapter.generate(store.getAiConfig(), body, materials);
  return Object.assign({}, out, { usedKb });
});

/* ------------------------------ AI 自动发布 ------------------------------ */
route('GET', /^\/api\/autos$/, () => autopilot.list());
route('POST', /^\/api\/autos$/, async (req) => autopilot.savePlan(await readBody(req)));
route('POST', /^\/api\/autos\/([\w-]+)\/run$/, (req, m) => autopilot.runNow(m[1]));
route('DELETE', /^\/api\/autos\/([\w-]+)$/, (req, m) => autopilot.deletePlan(m[1]));

/* ------------------------------ knowledge base ------------------------------ */
route('GET', /^\/api\/kb$/, () => store.listKnowledge());
route('POST', /^\/api\/kb\/import$/, async (req, m, url) => {
  let filename = '';
  let buf;
  const ct = String(req.headers['content-type'] || '').toLowerCase();
  if (ct.includes('application/octet-stream')) {
    // 原始二进制上传：POST /api/kb/import?filename=xxx，请求体为文件本身
    filename = String(url.searchParams.get('filename') || '').trim();
    if (!filename) throw Object.assign(new Error('缺少文件名'), { status: 400 });
    buf = await readRaw(req, KB_MAX_BYTES);
  } else {
    // 兼容旧版 JSON（{ filename, base64 }）
    const body = (await readBody(req, Math.ceil(KB_MAX_BYTES * 1.4))) || {};
    filename = String(body.filename || '').trim();
    if (!filename) throw Object.assign(new Error('缺少文件名'), { status: 400 });
    const b64 = String(body.base64 || '').replace(/^data:[^,]*,/, '');
    if (!b64) throw Object.assign(new Error('缺少文件内容'), { status: 400 });
    buf = Buffer.from(b64, 'base64');
    if (buf.length > KB_MAX_BYTES) throw Object.assign(new Error('文件超过 200MB 限制'), { status: 413 });
  }
  if (!buf || !buf.length) throw Object.assign(new Error('文件为空'), { status: 400 });
  const out = kb.extractFile(filename, buf);
  const item = store.addKnowledge({ name: filename, ext: out.ext, size: buf.length, text: out.text, truncated: out.truncated });
  return { ok: true, item: { id: item.id, name: item.name, ext: item.ext, size: item.size, chars: item.chars, truncated: item.truncated, createdAt: item.createdAt } };
});
route('DELETE', /^\/api\/kb\/([\w-]+)$/, (req, m) => {
  if (!store.getKnowledge(m[1])) throw Object.assign(new Error('not found'), { status: 404 });
  store.deleteKnowledge(m[1]);
  return { ok: true };
});

/* --------------------------------- static --------------------------------- */
function serveStatic(req, res, pathname) {
  let rel = pathname === '/' ? '/index.html' : pathname;
  const file = path.join(PUBLIC_DIR, path.normalize(rel).replace(/^(\.\.[/\\])+/, ''));
  if (!file.startsWith(PUBLIC_DIR)) return send(res, 403, 'forbidden');
  fs.readFile(file, (err, data) => {
    if (err) {
      // SPA fallback
      return fs.readFile(path.join(PUBLIC_DIR, 'index.html'), (e2, html) => {
        if (e2) return send(res, 404, 'not found');
        res.writeHead(200, { 'Content-Type': MIME['.html'] });
        res.end(html);
      });
    }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream' });
    res.end(data);
  });
}

/* --------------------------------- server --------------------------------- */
const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const pathname = decodeURIComponent(url.pathname);

  if (!pathname.startsWith('/api/')) return serveStatic(req, res, pathname);

  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,DELETE,OPTIONS');
  if (req.method === 'OPTIONS') return send(res, 204, '');

  for (const r of routes) {
    if (r.method !== req.method) continue;
    const m = pathname.match(r.pattern);
    if (!m) continue;
    try {
      const out = await r.handler(req, m, url);
      return send(res, 200, out === undefined ? { ok: true } : out);
    } catch (e) {
      return send(res, e.status || 500, { error: e.message, code: e.code });
    }
  }
  send(res, 404, { error: 'no such endpoint' });
});

server.listen(PORT, HOST, () => {
  const line = `CrossPost Studio v${VERSION}  →  http://${HOST}:${PORT}`;
  console.log(line);
  console.log(`数据目录: ${store.DATA_DIR}`);
  try {
    autopilot.start();
  } catch (e) {
    console.error('自动发布调度器启动失败:', e.message);
  }
  console.log(`Playwright: ${browserAdapter.available() ? '已安装（可自动抓 Cookie）' : '未安装（用粘贴 Cookie 或桌面版）'}`);
  if (process.send) process.send({ type: 'ready', port: PORT, url: `http://${HOST}:${PORT}` });
});

module.exports = server;
