'use strict';
/**
 * Sequential job queue: one publish task per target account.
 * Jobs are persisted, so the UI can reload and still show history + logs.
 */
const store = require('./store');
const platforms = require('./platforms');
const apiAdapters = require('./adapters/api');
const browserAdapter = require('./adapters/browser');

const queue = [];
let running = false;
const RETRIES = 1;
const GAP_MS = 1200; // polite gap between two platforms

function makeJob({ postId, accountId }) {
  const acc = store.getAccount(accountId);
  const post = store.getPost(postId);
  if (!acc) throw new Error('account not found: ' + accountId);
  if (!post) throw new Error('post not found: ' + postId);
  const p = platforms.get(acc.platformId);
  const job = {
    id: store.uid('job'),
    postId,
    postTitle: post.title,
    accountId,
    accountLabel: acc.label,
    platformId: acc.platformId,
    platformName: p ? p.name : acc.platformId,
    target: store.settings().dryRun || false,
    status: 'queued',
    attempts: 0,
    createdAt: new Date().toISOString(),
    startedAt: null,
    finishedAt: null,
    resultUrl: '',
    error: null,
    log: [],
  };
  store.saveJob(job);
  queue.push(job.id);
  setImmediate(pump);
  return job;
}

function appendLog(job, msg) {
  const line = `[${new Date().toISOString().slice(11, 19)}] ${msg}`;
  job.log.push(line);
  if (job.log.length > 400) job.log.shift();
  store.saveJob(job);
}

async function pump() {
  if (running) return;
  running = true;
  try {
    while (queue.length) {
      const id = queue.shift();
      const job = store.getJob(id);
      if (!job || job.status !== 'queued') continue;
      await runJob(job);
      await new Promise((r) => setTimeout(r, GAP_MS));
    }
  } finally {
    running = false;
  }
}

async function runJob(job) {
  const acc = store.getAccount(job.accountId);
  const post = store.getPost(job.postId);
  const p = platforms.get(job.platformId);
  job.status = 'running';
  job.attempts += 1;
  job.startedAt = new Date().toISOString();
  job.lastError = null;
  appendLog(job, `开始发布 → ${job.platformName} / ${job.accountLabel}`);

  if (!acc || !post || !p) {
    job.status = 'failed';
    job.error = '账号或文章已被删除';
    store.saveJob(job);
    return;
  }

  const secret = store.getSecret(acc);
  const log = (m) => appendLog(job, m);

  try {
    if (p.limits && p.limits.chars && (post.body || '').length > p.limits.chars) {
      throw new Error(`正文超长：${post.body.length} > ${p.limits.chars}`);
    }
    if (p.requiresImage && !post.coverImage) throw new Error('该平台需要封面图（公网 URL）');

    let out;
    if (p.publish.mode === 'api') {
      out = await apiAdapters.publish({ platformId: p.id, account: { ...acc, secret }, post, log });
    } else {
      if (store.settings().dryRun) log('当前为演练模式：只填内容不点发布');
      out = await browserAdapter.publish({
        platformId: p.id,
        account: { ...acc, secret },
        post,
        log,
        dryRun: !!store.settings().dryRun,
      });
    }
    job.status = 'success';
    job.resultUrl = (out && out.url) || '';
    job.finishedAt = new Date().toISOString();
    if (!job.target) {
      // 演练模式不算真正发布，只有真实成功才记入去重历史
      store.markPostPublished(post.id, { accountId: acc.id, platformId: job.platformId, url: job.resultUrl });
    }
    appendLog(job, `发布成功 ${job.resultUrl}`);
    store.patchAccount(acc.id, { status: 'authorized', lastError: null, lastCheckAt: new Date().toISOString() });
  } catch (e) {
    const retryable = !e.status || e.status >= 500 || e.status === 429 || e.code === 'NO_PLAYWRIGHT';
    appendLog(job, `失败: ${e.message}`);
    if (retryable && job.attempts <= RETRIES && e.code !== 'NO_PLAYWRIGHT') {
      job.status = 'queued';
      appendLog(job, '准备重试…');
      queue.push(job.id);
    } else {
      job.status = 'failed';
      job.error = e.message;
      job.finishedAt = new Date().toISOString();
      if (e.status === 401 || e.status === 403) {
        store.patchAccount(acc.id, { status: 'expired', lastError: '授权失效，请重新授权' });
      } else {
        store.patchAccount(acc.id, { lastError: e.message });
      }
    }
  }
  store.saveJob(job);
}

/**
 * Verify an account without publishing: API platforms hit a cheap read endpoint,
 * session platforms just check that the cookie jar still contains the key cookie.
 */
async function verify({ accountId, log = () => {} }) {
  const acc = store.getAccount(accountId);
  if (!acc) throw new Error('account not found');
  const p = platforms.get(acc.platformId);
  const secret = store.getSecret(acc);

  if (p.authType === 'session') {
    const key = p.detect && p.detect.cookie;
    const names = (secret.cookies || []).map((c) => c.name);
    const ok = !key || names.includes(key);
    store.patchAccount(acc.id, {
      status: ok ? 'authorized' : 'expired',
      lastCheckAt: new Date().toISOString(),
      lastError: ok ? null : `缺少关键 cookie: ${key}`,
    });
    log(`cookie 数 ${names.length}，关键 cookie ${key || '-'} ${ok ? '存在' : '缺失'}`);
    return { ok, detail: ok ? 'cookie 有效' : `缺少关键 cookie ${key}` };
  }

  const test = {
    wordpress: async () => {
      const base = String(secret.siteUrl || '').replace(/\/+$/, '');
      const r = await fetch(`${base}/wp-json/wp/v2/users/me`, {
        headers: { Authorization: 'Basic ' + Buffer.from(`${secret.username}:${secret.appPassword}`).toString('base64') },
      });
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      const j = await r.json();
      return j.name || j.slug || 'ok';
    },
    devto: async () => {
      const r = await fetch('https://dev.to/api/users/me', { headers: { 'api-key': secret.apiKey } });
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      const j = await r.json();
      return j.username || 'ok';
    },
    hashnode: async () => {
      const r = await fetch('https://gql.hashnode.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: secret.token },
        body: JSON.stringify({ query: '{ me { username } }' }),
      });
      const j = await r.json();
      if (!r.ok || j.errors) throw new Error((j.errors && j.errors[0].message) || `HTTP ${r.status}`);
      return (j.data && j.data.me && j.data.me.username) || 'ok';
    },
    ghost: async () => {
      const url = String(secret.adminUrl || '').replace(/\/+$/, '');
      const r = await fetch(`${url}/ghost/api/admin/site/`);
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      return 'ok';
    },
    facebook: async () => {
      const r = await fetch(`https://graph.facebook.com/v21.0/${secret.pageId}?fields=name&access_token=${encodeURIComponent(secret.accessToken)}`);
      const j = await r.json();
      if (!r.ok || j.error) throw new Error((j.error && j.error.message) || `HTTP ${r.status}`);
      return j.name || 'ok';
    },
    reddit: async () => {
      const r = await fetch('https://www.reddit.com/api/v1/access_token', {
        method: 'POST',
        headers: {
          Authorization: 'Basic ' + Buffer.from(`${secret.clientId}:${secret.clientSecret}`).toString('base64'),
          'Content-Type': 'application/x-www-form-urlencoded',
          'User-Agent': 'CrossPostStudio/1.0',
        },
        body: new URLSearchParams({ grant_type: 'password', username: secret.username, password: secret.password }).toString(),
      });
      const j = await r.json();
      if (!j.access_token) throw new Error('凭据无效');
      return secret.username || 'ok';
    },
  }[p.id];

  try {
    if (!test) {
      log('该平台暂不支持主动校验，跳过');
      return { ok: true, detail: '未校验' };
    }
    const detail = await test();
    store.patchAccount(acc.id, { status: 'authorized', lastCheckAt: new Date().toISOString(), lastError: null });
    log(`校验通过: ${detail}`);
    return { ok: true, detail: String(detail) };
  } catch (e) {
    store.patchAccount(acc.id, {
      status: 'expired',
      lastCheckAt: new Date().toISOString(),
      lastError: e.message,
    });
    log(`校验失败: ${e.message}`);
    return { ok: false, detail: e.message };
  }
}

module.exports = { makeJob, verify, pump };
