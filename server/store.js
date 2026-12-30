'use strict';
/**
 * Local storage: single JSON file + AES-256-GCM encryption for every secret
 * (cookies / API tokens). Key lives in data/.secret with 0600 perms and never
 * leaves the machine, so a copied db.json is useless on its own.
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const DATA_DIR = process.env.CPS_DATA_DIR || path.join(__dirname, '..', 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');
const KEY_FILE = path.join(DATA_DIR, '.secret');

function ensureDir() {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

function loadKey() {
  ensureDir();
  if (!fs.existsSync(KEY_FILE)) {
    fs.writeFileSync(KEY_FILE, crypto.randomBytes(32).toString('hex'), { mode: 0o600 });
  }
  return Buffer.from(fs.readFileSync(KEY_FILE, 'utf8').trim(), 'hex');
}
const KEY = loadKey();

function seal(value) {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', KEY, iv);
  const data = Buffer.concat([cipher.update(JSON.stringify(value), 'utf8'), cipher.final()]);
  return ['enc1', iv.toString('base64'), cipher.getAuthTag().toString('base64'), data.toString('base64')].join(':');
}
function open(payload) {
  if (typeof payload !== 'string' || !payload.startsWith('enc1:')) return payload;
  const [, iv, tag, data] = payload.split(':');
  try {
    const decipher = crypto.createDecipheriv('aes-256-gcm', KEY, Buffer.from(iv, 'base64'));
    decipher.setAuthTag(Buffer.from(tag, 'base64'));
    return JSON.parse(Buffer.concat([decipher.update(Buffer.from(data, 'base64')), decipher.final()]).toString('utf8'));
  } catch (e) {
    return null;
  }
}

const empty = { accounts: [], posts: [], jobs: [], settings: { lang: 'zh' } };
let db = null;

function read() {
  if (db) return db;
  try {
    db = Object.assign({}, empty, JSON.parse(fs.readFileSync(DB_FILE, 'utf8')));
  } catch {
    db = JSON.parse(JSON.stringify(empty));
  }
  return db;
}
function flush() {
  ensureDir();
  const tmp = DB_FILE + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(read(), null, 2));
  fs.renameSync(tmp, DB_FILE);
}
function uid(prefix) {
  return (prefix || 'id') + '_' + Date.now().toString(36) + crypto.randomBytes(3).toString('hex');
}

/* ---------------- accounts ---------------- */
function listAccounts() {
  return read().accounts.map((a) => ({
    id: a.id,
    platformId: a.platformId,
    label: a.label,
    meta: a.meta || {},
    status: a.status || 'authorized',
    authType: a.authType,
    createdAt: a.createdAt,
    updatedAt: a.updatedAt,
    lastCheckAt: a.lastCheckAt || null,
    lastError: a.lastError || null,
  }));
}
function getAccount(id) {
  return read().accounts.find((a) => a.id === id) || null;
}
function getSecret(account) {
  return open(account.secret) || {};
}
function saveAccount({ platformId, label, meta, secret, authType, status }) {
  const d = read();
  const now = new Date().toISOString();
  const existing = d.accounts.find(
    (a) => a.platformId === platformId && a.label && label && a.label === label
  );
  const rec = existing || { id: uid('acc'), platformId, createdAt: now };
  rec.authType = authType;
  rec.label = label || rec.label || 'account';
  rec.meta = Object.assign({}, rec.meta, meta || {});
  rec.status = status || 'authorized';
  rec.updatedAt = now;
  rec.lastError = null;
  rec.secret = seal(secret || {});
  if (!existing) d.accounts.push(rec);
  flush();
  return rec.id;
}
function patchAccount(id, patch) {
  const acc = getAccount(id);
  if (!acc) return null;
  Object.assign(acc, patch, { updatedAt: new Date().toISOString() });
  flush();
  return acc;
}
function deleteAccount(id) {
  const d = read();
  const i = d.accounts.findIndex((a) => a.id === id);
  if (i < 0) return false;
  d.accounts.splice(i, 1);
  flush();
  return true;
}

/* ---------------- posts ---------------- */
function savePost({ id, title, body, format, tags, coverImage, canonicalUrl, draft, source }) {
  const d = read();
  const now = new Date().toISOString();
  const rec = (id && d.posts.find((p) => p.id === id)) || { id: uid('post'), createdAt: now };
  Object.assign(rec, {
    title: title || '',
    body: body || '',
    format: format || 'markdown',
    tags: tags || [],
    coverImage: coverImage || '',
    canonicalUrl: canonicalUrl || '',
    draft: draft !== false,
    source: source || rec.source || 'manual',
    updatedAt: now,
  });
  if (!d.posts.includes(rec)) d.posts.unshift(rec);
  flush();
  return rec;
}
function listPosts() {
  return read().posts;
}
function getPost(id) {
  return read().posts.find((p) => p.id === id) || null;
}
/** 记录某篇文章已成功发布到某账号（用于自动发布的去重判断） */
function markPostPublished(postId, { accountId, platformId, url }) {
  const p = getPost(postId);
  if (!p) return null;
  if (!Array.isArray(p.publishedTo)) p.publishedTo = [];
  if (!p.publishedTo.some((x) => x.accountId === accountId)) {
    p.publishedTo.push({ accountId, platformId: platformId || '', url: url || '', at: new Date().toISOString() });
    flush();
  }
  return p;
}
function isPublishedTo(postId, accountId) {
  const p = getPost(postId);
  return !!(p && Array.isArray(p.publishedTo) && p.publishedTo.some((x) => x.accountId === accountId));
}
function deletePost(id) {
  const d = read();
  const i = d.posts.findIndex((p) => p.id === id);
  if (i < 0) return false;
  d.posts.splice(i, 1);
  flush();
  return true;
}

/* ---------------- jobs ---------------- */
function saveJob(job) {
  const d = read();
  const i = d.jobs.findIndex((j) => j.id === job.id);
  if (i >= 0) d.jobs[i] = job;
  else d.jobs.unshift(job);
  d.jobs = d.jobs.slice(0, 300);
  flush();
  return job;
}
function listJobs() {
  return read().jobs;
}
function getJob(id) {
  return read().jobs.find((j) => j.id === id) || null;
}
function deleteJob(id) {
  const d = read();
  const before = d.jobs.length;
  d.jobs = d.jobs.filter((j) => j.id !== id);
  if (d.jobs.length === before) return false;
  flush();
  return true;
}
/** 删除所有已结束任务的日志，保留排队中/发布中的任务；返回删除条数 */
function clearJobs() {
  const d = read();
  const before = d.jobs.length;
  d.jobs = d.jobs.filter((j) => j.status === 'queued' || j.status === 'running');
  flush();
  return before - d.jobs.length;
}

function kbDocs() {
  const d = read();
  if (!Array.isArray(d.knowledge)) d.knowledge = [];
  return d.knowledge;
}
/** 列表（不含全文，只带 120 字预览） */
function listKnowledge() {
  return kbDocs().map((k) => ({
    id: k.id,
    name: k.name,
    ext: k.ext,
    size: k.size,
    chars: k.chars,
    truncated: !!k.truncated,
    preview: String(k.text || '').slice(0, 120),
    createdAt: k.createdAt,
  }));
}
function getKnowledge(id) {
  return kbDocs().find((k) => k.id === id) || null;
}
function listKnowledgeFull() {
  return kbDocs().map((k) => ({ id: k.id, name: k.name, text: k.text }));
}
function addKnowledge({ name, ext, size, text, truncated }) {
  const d = read();
  const item = {
    id: uid('kb'),
    name: String(name || 'untitled').slice(0, 200),
    ext: ext || '',
    size: Number(size) || 0,
    chars: String(text || '').length,
    truncated: !!truncated,
    text: String(text || ''),
    createdAt: new Date().toISOString(),
  };
  kbDocs().unshift(item);
  flush();
  return item;
}
function deleteKnowledge(id) {
  const d = read();
  const before = kbDocs().length;
  d.knowledge = kbDocs().filter((k) => k.id !== id);
  flush();
  return d.knowledge.length !== before;
}

/* ---------------- AI 自动发布计划 ---------------- */
function autoPlans() {
  const d = read();
  if (!Array.isArray(d.autos)) d.autos = [];
  return d.autos;
}
function listAutos() {
  return autoPlans();
}
function getAuto(id) {
  return autoPlans().find((a) => a.id === id) || null;
}
function saveAuto(plan) {
  const list = autoPlans();
  const i = list.findIndex((a) => a.id === plan.id);
  if (i >= 0) list[i] = plan;
  else list.unshift(plan);
  flush();
  return plan;
}
function deleteAuto(id) {
  const d = read();
  const before = autoPlans().length;
  d.autos = autoPlans().filter((a) => a.id !== id);
  if (d.autos.length === before) return false;
  flush();
  return true;
}

function settings() {
  const s = read().settings || {};
  const { ai, ...rest } = s;
  const a = ai || {};
  return Object.assign({}, rest, {
    ai: { configured: !!(a.apiKeyEnc && a.baseUrl && a.model), baseUrl: a.baseUrl || '', model: a.model || '' },
  });
}
function saveSettings(patch) {
  const p = Object.assign({}, patch || {});
  delete p.ai; // AI 配置走 saveAiConfig，避免覆盖密文或泄露 key
  Object.assign(read().settings, p);
  flush();
  return settings();
}
/* ---------------- AI 生成配置（API Key 加密存储） ---------------- */
function getAiConfig() {
  const a = read().settings.ai || {};
  return { baseUrl: a.baseUrl || '', model: a.model || '', apiKey: a.apiKeyEnc ? open(a.apiKeyEnc) : '' };
}
function saveAiConfig({ baseUrl, model, apiKey }) {
  const d = read();
  const cur = d.settings.ai || {};
  const next = {
    baseUrl: String(baseUrl || '').trim().replace(/\/+$/, ''),
    model: String(model || '').trim(),
    apiKeyEnc: cur.apiKeyEnc || '',
  };
  if (apiKey) next.apiKeyEnc = seal(String(apiKey).trim());
  d.settings.ai = next;
  flush();
  return settings().ai;
}

module.exports = {
  DATA_DIR,
  uid,
  listAccounts,
  getAccount,
  getSecret,
  saveAccount,
  patchAccount,
  deleteAccount,
  savePost,
  listPosts,
  getPost,
  deletePost,
  markPostPublished,
  isPublishedTo,
  saveJob,
  listJobs,
  getJob,
  deleteJob,
  clearJobs,
  listAutos,
  getAuto,
  saveAuto,
  deleteAuto,
  listKnowledge,
  getKnowledge,
  listKnowledgeFull,
  addKnowledge,
  deleteKnowledge,
  settings,
  saveSettings,
  getAiConfig,
  saveAiConfig,
};
