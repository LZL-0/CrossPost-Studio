'use strict';
/**
 * Browser adapters (Playwright).
 *
 * 1) captureLogin(): opens a real Chromium window, lets the user log in by hand,
 *    waits until the logged-in marker appears (or the user clicks "I'm in"),
 *    then exports the cookie jar - the same trick the original 授权助手 uses.
 * 2) publish(): replays the cookie jar, opens the platform composer, types the
 *    post and (optionally) clicks publish.
 *
 * Selectors live in server/platforms.js so they can be fixed without touching
 * this file. Playwright is an optional dependency: the app still runs without it.
 */
const fs = require('fs');
const path = require('path');

const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36';

let _pw;
function playwright() {
  if (_pw !== undefined) return _pw;
  try {
    _pw = require('playwright');
  } catch {
    _pw = null;
  }
  return _pw;
}
function available() {
  return !!playwright();
}

function sessionDir(platformId, label) {
  const root = process.env.CPS_DATA_DIR || path.join(__dirname, '..', '..', 'data');
  const safe = String(label || 'default').replace(/[^\w.-]+/g, '_');
  const dir = path.join(root, 'sessions', `${platformId}__${safe}`);
  fs.mkdirSync(dir, { recursive: true });
  return dir;
}

async function launchContext(platformId, label) {
  const pw = playwright();
  if (!pw) {
    const err = new Error(
      'Playwright 未安装：npm i playwright && npx playwright install chromium（或用桌面版 Electron 窗口授权）'
    );
    err.code = 'NO_PLAYWRIGHT';
    throw err;
  }
  return pw.chromium.launchPersistentContext(sessionDir(platformId, label), {
    headless: false,
    viewport: { width: 1280, height: 860 },
    userAgent: UA,
    args: ['--disable-blink-features=AutomationControlled'],
  });
}

/**
 * Open a login window and wait for either the detect selector or manual confirm.
 * Returns { cookies, userAgent, detected }.
 */
async function captureLogin({ platformId, loginUrl, detect, timeoutMs = 300000, onLog = () => {} }) {
  const ctx = await launchContext(platformId, 'login');
  const page = ctx.pages()[0] || (await ctx.newPage());
  try {
    onLog(`打开登录页: ${loginUrl}`);
    await page.goto(loginUrl, { waitUntil: 'domcontentloaded', timeout: 60000 });
    const selector = detect && detect.selector;
    if (selector) {
      onLog(`等待登录标记: ${selector}`);
      await page.waitForSelector(selector, { timeout: timeoutMs }).catch(() => onLog('等待超时，按当前页面状态抓取'));
    } else {
      await page.waitForTimeout(20000);
    }
    const cookies = await ctx.cookies();
    const cookieNames = cookies.map((c) => c.name);
    const detected = detect && detect.cookie ? cookieNames.includes(detect.cookie) : true;
    onLog(`已抓取 ${cookies.length} 条 cookie，关键 cookie ${detected ? '已' : '未'}命中`);
    return { cookies, userAgent: UA, detected, url: page.url(), title: await page.title().catch(() => '') };
  } finally {
    await ctx.close().catch(() => {});
  }
}

function cookieHeader(cookies) {
  return (cookies || []).map((c) => `${c.name}=${c.value}`).join('; ');
}

/**
 * Generic composer automation: navigate -> fill title/body -> click publish.
 * Selectors come from platform config (publish.selectors).
 */
async function publish({ platformId, account, post, log = () => {}, dryRun = false }) {
  const p = require('../platforms').get(platformId);
  const cfg = (p && p.publish) || {};
  const sel = cfg.selectors || {};
  const ctx = await launchContext(platformId, account.label);
  // replay cookies so the session looks logged in
  const cookies = (account.secret && account.secret.cookies) || [];
  if (cookies.length) await ctx.addCookies(cookies.map(normalizeCookie));
  const page = ctx.pages()[0] || (await ctx.newPage());
  try {
    log(`打开编辑器: ${cfg.composeUrl}`);
    await page.goto(cfg.composeUrl, { waitUntil: 'domcontentloaded', timeout: 90000 });
    await page.waitForTimeout(2500);

    if (sel.title) {
      log('填写标题');
      await page.click(sel.title, { timeout: 20000 });
      await page.keyboard.type(post.title || '', { delay: 8 });
    }
    if (sel.body) {
      log('填写正文');
      await page.click(sel.body, { timeout: 20000 });
      await page.keyboard.type(post.body || '', { delay: 4 });
    }
    if (sel.tags && (post.tags || []).length) {
      log('填写标签');
      await page.click(sel.tags, { timeout: 8000 }).catch(() => {});
      for (const t of post.tags) {
        await page.keyboard.type(String(t), { delay: 10 });
        await page.keyboard.press('Enter');
      }
    }
    if (dryRun) {
      log('dry-run：已填入内容，未点击发布');
      return { id: 'dry-run', url: page.url() };
    }
    if (sel.publishButton) {
      log('点击发布');
      await page.click(sel.publishButton, { timeout: 20000 });
      if (sel.successIndicator) {
        await page.waitForSelector(sel.successIndicator, { timeout: 60000 });
        log('发布成功标记已出现');
      }
      await page.waitForTimeout(3000);
    } else {
      log('该平台未配置 publishButton：内容已填入，请人工确认发布');
    }
    return { id: '', url: page.url() };
  } finally {
    await ctx.close().catch(() => {});
  }
}

function normalizeCookie(c) {
  const out = {
    name: c.name,
    value: c.value,
    domain: c.domain,
    path: c.path || '/',
    httpOnly: !!c.httpOnly,
    secure: c.secure !== false,
    sameSite: c.sameSite || 'Lax',
  };
  if (typeof c.expires === 'number' && c.expires > 0) out.expires = c.expires;
  return out;
}

module.exports = { available, captureLogin, publish, cookieHeader, normalizeCookie, launchContext };
