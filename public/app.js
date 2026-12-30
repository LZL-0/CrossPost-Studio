'use strict';
/* CrossPost Studio - frontend (vanilla, no build step) */

const I18N = {
  zh: {
    'app.tagline': '海外多平台发布工作台',
    'nav.dash': '仪表盘',
    'nav.accounts': '账号授权',
    'nav.composer': '内容创作',
    'nav.library': '文章库',
    'nav.kb': '知识库',
    'nav.jobs': '发布任务',
    'nav.settings': '设置',
    'dash.title': '仪表盘',
    'dash.sub': '一次创作，同步到海外各个内容平台。',
    'dash.accounts': '已授权账号',
    'dash.platforms': '支持平台',
    'dash.jobs': '累计任务',
    'dash.rate': '成功率',
    'dash.recent': '最近任务',
    'dash.start': '三步开始',
    'dash.s1': '在「账号授权」里连接平台：有官方 API 的填 Token，没有的用登录态抓 Cookie。',
    'dash.s2': '在「内容创作」里写一篇 Markdown 文章，勾选要发布的账号。',
    'dash.s3': '点「立即发布」，逐个平台串行执行，失败会自动重试并留下日志。',
    'dash.newPost': '新建文章',
    'acc.title': '账号授权',
    'acc.sub': '每个平台支持两种授权方式：官方 API Token（稳定）或登录态 Cookie（通用）。',
    'acc.connect': '授权',
    'acc.manage': '管理',
    'acc.connected': '个账号',
    'acc.list': '已连接账号',
    'acc.empty': '还没有连接任何账号，先在上方选择一个平台授权。',
    'acc.col.platform': '平台',
    'acc.col.account': '账号',
    'acc.col.status': '状态',
    'acc.col.auth': '授权方式',
    'acc.col.check': '最近校验',
    'acc.col.ops': '操作',
    'acc.verify': '校验',
    'acc.del': '删除',
    'acc.status.ok': '已授权',
    'acc.status.exp': '过期/失效',
    'acc.status.unk': '待校验',
    'acc.api': 'API Token',
    'acc.session': '登录态 Cookie',
    'acc.all': '全部',
    'auth.tab.auto': '浏览器自动抓取',
    'auth.tab.paste': '粘贴 Cookie',
    'auth.save': '保存授权',
    'auth.open': '打开登录窗口',
    'auth.opening': '登录窗口中，请完成登录…',
    'auth.autoTip': '会弹出一个真实 Chromium 窗口，你手动登录；检测到登录成功后自动抓取 Cookie 并保存。',
    'auth.noPw': '未检测到 Playwright。可执行 npm i playwright && npx playwright install chromium 启用自动抓取，或直接用「粘贴 Cookie」。',
    'auth.pasteTip': '在浏览器登录该平台后，打开开发者工具 → Network → 任意请求 → 复制 Request Headers 里的 Cookie 值粘贴到下面。',
    'auth.label': '账号昵称（可选）',
    'auth.cookie': 'Cookie 字符串',
    'auth.saved': '授权已保存',
    'comp.title': '内容创作',
    'comp.sub': 'Markdown 编写，按目标平台自动做长度与图片校验。',
    'comp.postTitle': '标题',
    'comp.format': '正文格式',
    'comp.body': '正文',
    'comp.tags': '标签（逗号分隔）',
    'comp.cover': '封面图 URL',
    'comp.canonical': '原文链接 / canonical',
    'comp.draft': '以草稿发布',
    'comp.targets': '发布目标',
    'comp.selectAll': '全选',
    'comp.none': '还没有可用账号，请先授权。',
    'comp.save': '保存草稿',
    'comp.publish': '立即发布',
    'comp.needTarget': '请至少勾选一个发布目标',
    'comp.saved': '已保存',
    'comp.limit': '字符上限',
    'ai.open': '✦ AI 生成文章',
    'ai.title': 'AI 生成文章',
    'ai.topic': '文章主题',
    'ai.topicPh': '例如：如何为独立站挑选第一批海外流量渠道',
    'ai.tone': '写作风格',
    'ai.tone.professional': '专业严谨',
    'ai.tone.casual': '轻松口语',
    'ai.tone.marketing': '营销种草',
    'ai.tone.educational': '科普教程',
    'ai.tone.story': '故事叙事',
    'ai.keywords': '关键词（逗号分隔，可选）',
    'ai.length': '目标字数',
    'ai.lang': '写作语言',
    'ai.langZh': '中文',
    'ai.langEn': 'English',
    'ai.extra': '补充要求（可选）',
    'ai.extraPh': '例如：结合我的跨境电商独立站项目，给出 3 个可执行步骤',
    'ai.submit': '开始生成',
    'ai.cancel': '取消',
    'ai.generating': 'AI 正在写作，请稍候…',
    'ai.generatingN': 'AI 正在写作：第 {i} / {n} 篇…',
    'ai.count': '生成篇数',
    'ai.doneN': '已生成 {n} 篇并存入文章库',
    'ai.donePartial': '成功 {ok} 篇，失败 {fail} 篇：{m}',
    'ai.done': '已生成并存入文章库',
    'ai.overwrite': '生成结果将覆盖当前标题和正文，继续？',
    'ai.notConfigured': '还没有配置 AI 接口，请先到「设置」填写 Base URL、模型和 API Key。',
    'ai.goSettings': '去设置',
    'ai.useKb': '使用知识库素材',
    'ai.kbCount': '共 {n} 篇，生成时按主题自动挑选最相关的',
    'ai.kbEmpty': '知识库为空（可在「知识库」页导入素材）',
    'ai.kbUsed': '已引用素材：{names}',
    'lib.title': '文章库',
    'lib.sub': 'AI 生成的每一篇文章和手动保存的草稿都会自动入库，随时可编辑并选择账号发布。',
    'lib.empty': '文章库还是空的。去「内容创作」写一篇，或用「✦ AI 生成文章」生成。',
    'lib.col.title': '标题',
    'lib.col.tags': '标签',
    'lib.col.chars': '字数',
    'lib.col.source': '来源',
    'lib.col.time': '更新时间',
    'lib.col.ops': '操作',
    'lib.edit': '编辑 / 发布',
    'lib.del': '删除',
    'lib.delConfirm': '删除这篇文章？（已发布的内容不受影响）',
    'lib.deleted': '已删除',
    'lib.src.ai': 'AI 生成',
    'lib.src.manual': '手动',
    'lib.untitled': '(无标题)',
    'kb.title': '知识库',
    'kb.sub': '导入产品资料、过往文章、FAQ 等文件，AI 写作时会自动挑选相关素材引用。',
    'kb.import': '＋ 导入文件',
    'kb.importing': '正在解析导入…',
    'kb.drop': '支持 .txt / .md / .csv / .json / .html / .docx；单个文件 ≤ 3MB，单篇最多保留 2 万字；可一次选择多个文件。',
    'kb.empty': '知识库还是空的，点击「导入文件」添加素材。',
    'kb.col.name': '文件',
    'kb.col.type': '类型',
    'kb.col.size': '大小',
    'kb.col.chars': '字数',
    'kb.col.time': '导入时间',
    'kb.col.ops': '操作',
    'kb.del': '删除',
    'kb.delConfirm': '删除这条知识库素材？',
    'kb.deleted': '已删除',
    'kb.imported': '已导入 {n} 个文件',
    'kb.importFail': '导入失败：{m}',
    'kb.truncated': '超长已截断',
    'kb.preview': '内容预览',
    'jobs.title': '发布任务',
    'jobs.sub': '串行执行，失败自动重试一次；点击行查看日志。',
    'jobs.empty': '暂无任务。',
    'jobs.col.target': '目标',
    'jobs.col.post': '文章',
    'jobs.col.status': '状态',
    'jobs.col.time': '时间',
    'jobs.open': '打开',
    'jobs.clear': '清空日志',
    'jobs.clearConfirm': '删除所有已结束任务的日志？进行中的任务会保留。',
    'jobs.del': '删除',
    'jobs.delConfirm': '删除这条任务日志？',
    'jobs.cleared': '已清空 {n} 条日志',
    'jobs.deleted': '已删除',
    'st.queued': '排队中',
    'st.running': '发布中',
    'st.success': '成功',
    'st.failed': '失败',
    'set.title': '设置',
    'set.sub': '本机运行，所有 Cookie / Token 用本机密钥 AES-256-GCM 加密存储。',
    'set.dry': '演练模式（只打开发布器填内容，不点最终发布）',
    'set.lang': '界面语言',
    'set.env': '运行环境',
    'set.data': '数据目录',
    'set.pw': 'Playwright',
    'set.yes': '可用',
    'set.no': '未安装',
    'set.tip': '合规提示：优先使用平台官方 API；Cookie 自动化请遵守各平台条款并控制频率。',
    'set.ai': 'AI 文章生成',
    'set.aiSub': '兼容 OpenAI Chat Completions 接口：可填 DeepSeek（https://api.deepseek.com/v1）、OpenAI、硅基流动等。API Key 加密保存在本机。',
    'set.aiBase': 'Base URL',
    'set.aiModel': '模型',
    'set.aiKey': 'API Key',
    'set.aiKeySaved': '已保存，留空则不修改',
    'set.aiKeyPh': 'sk-...',
    'set.aiSave': '保存 AI 设置',
    'set.aiSaved': 'AI 设置已保存',
    'set.aiStatus': '当前状态',
    'set.aiReady': '已配置',
    'set.aiUnset': '未配置',
    'common.cancel': '取消',
    'common.close': '关闭',
    'common.save': '保存',
  },
  en: {
    'app.tagline': 'Overseas multi-platform publishing studio',
    'nav.dash': 'Dashboard',
    'nav.accounts': 'Accounts',
    'nav.composer': 'Composer',
    'nav.library': 'Library',
    'nav.kb': 'Knowledge',
    'nav.jobs': 'Jobs',
    'nav.settings': 'Settings',
    'dash.title': 'Dashboard',
    'dash.sub': 'Write once, publish to every overseas channel.',
    'dash.accounts': 'Connected accounts',
    'dash.platforms': 'Platforms',
    'dash.jobs': 'Total jobs',
    'dash.rate': 'Success rate',
    'dash.recent': 'Recent jobs',
    'dash.start': 'Get started',
    'dash.s1': 'Connect platforms in Accounts - API token where the platform supports it, cookie capture otherwise.',
    'dash.s2': 'Write a Markdown post in Composer and tick the target accounts.',
    'dash.s3': 'Hit Publish - jobs run one by one with retries and full logs.',
    'dash.newPost': 'New post',
    'acc.title': 'Accounts',
    'acc.sub': 'Two ways to authorize: official API token (stable) or login-session cookies (universal).',
    'acc.connect': 'Connect',
    'acc.manage': 'Manage',
    'acc.connected': 'account(s)',
    'acc.list': 'Connected accounts',
    'acc.empty': 'No account connected yet - pick a platform above to authorize.',
    'acc.col.platform': 'Platform',
    'acc.col.account': 'Account',
    'acc.col.status': 'Status',
    'acc.col.auth': 'Auth',
    'acc.col.check': 'Last check',
    'acc.col.ops': 'Actions',
    'acc.verify': 'Verify',
    'acc.del': 'Delete',
    'acc.status.ok': 'Authorized',
    'acc.status.exp': 'Expired',
    'acc.status.unk': 'Unverified',
    'acc.api': 'API token',
    'acc.session': 'Session cookie',
    'acc.all': 'All',
    'auth.tab.auto': 'Browser capture',
    'auth.tab.paste': 'Paste cookie',
    'auth.save': 'Save',
    'auth.open': 'Open login window',
    'auth.opening': 'Waiting for you to finish login...',
    'auth.autoTip': 'A real Chromium window opens. Log in manually; cookies are captured automatically once the login marker appears.',
    'auth.noPw': 'Playwright not found. Run npm i playwright && npx playwright install chromium, or use "Paste cookie".',
    'auth.pasteTip': 'Log in with your browser, open DevTools > Network > any request > copy the Cookie request header value below.',
    'auth.label': 'Account label (optional)',
    'auth.cookie': 'Cookie string',
    'auth.saved': 'Authorization saved',
    'comp.title': 'Composer',
    'comp.sub': 'Markdown in, per-platform length/image validation out.',
    'comp.postTitle': 'Title',
    'comp.format': 'Body format',
    'comp.body': 'Body',
    'comp.tags': 'Tags (comma separated)',
    'comp.cover': 'Cover image URL',
    'comp.canonical': 'Canonical URL',
    'comp.draft': 'Publish as draft',
    'comp.targets': 'Targets',
    'comp.selectAll': 'Select all',
    'comp.none': 'No account yet - authorize one first.',
    'comp.save': 'Save draft',
    'comp.publish': 'Publish now',
    'comp.needTarget': 'Pick at least one target',
    'comp.saved': 'Saved',
    'comp.limit': 'char limit',
    'ai.open': '✦ Generate with AI',
    'ai.title': 'AI article generator',
    'ai.topic': 'Topic',
    'ai.topicPh': 'e.g. How to pick the first overseas traffic channel for your store',
    'ai.tone': 'Tone',
    'ai.tone.professional': 'Professional',
    'ai.tone.casual': 'Casual',
    'ai.tone.marketing': 'Marketing',
    'ai.tone.educational': 'Educational',
    'ai.tone.story': 'Storytelling',
    'ai.keywords': 'Keywords (comma separated, optional)',
    'ai.length': 'Target length (chars)',
    'ai.lang': 'Language',
    'ai.langZh': '中文',
    'ai.langEn': 'English',
    'ai.extra': 'Extra instructions (optional)',
    'ai.extraPh': 'e.g. Tie it to my cross-border Shopify store and give 3 actionable steps',
    'ai.submit': 'Generate',
    'ai.cancel': 'Cancel',
    'ai.generating': 'Writing, please wait...',
    'ai.generatingN': 'Writing article {i} / {n}...',
    'ai.count': 'Articles to generate',
    'ai.doneN': 'Generated {n} article(s) and saved to library',
    'ai.donePartial': '{ok} succeeded, {fail} failed: {m}',
    'ai.done': 'Generated and saved to library',
    'ai.overwrite': 'This will overwrite the current title and body. Continue?',
    'ai.notConfigured': 'AI API not configured yet. Set Base URL, model and API key in Settings first.',
    'ai.goSettings': 'Open settings',
    'ai.useKb': 'Use knowledge base',
    'ai.kbCount': '{n} doc(s), most relevant picked automatically',
    'ai.kbEmpty': 'Knowledge base is empty (import material in the Knowledge page)',
    'ai.kbUsed': 'Used material: {names}',
    'lib.title': 'Article library',
    'lib.sub': 'Every AI-generated article and manually saved draft lands here automatically - edit and pick accounts to publish anytime.',
    'lib.empty': 'Library is empty. Write a post in Composer or use "✦ Generate with AI".',
    'lib.col.title': 'Title',
    'lib.col.tags': 'Tags',
    'lib.col.chars': 'Chars',
    'lib.col.source': 'Source',
    'lib.col.time': 'Updated',
    'lib.col.ops': 'Actions',
    'lib.edit': 'Edit / Publish',
    'lib.del': 'Delete',
    'lib.delConfirm': 'Delete this article? (Already published content is not affected)',
    'lib.deleted': 'Deleted',
    'lib.src.ai': 'AI',
    'lib.src.manual': 'Manual',
    'lib.untitled': '(untitled)',
    'kb.title': 'Knowledge base',
    'kb.sub': 'Import product docs, past articles, FAQs. AI automatically picks relevant material when writing.',
    'kb.import': '+ Import files',
    'kb.importing': 'Parsing...',
    'kb.drop': 'Supports .txt / .md / .csv / .json / .html / .docx; max 3MB per file, up to 20k chars kept each; multi-select allowed.',
    'kb.empty': 'Knowledge base is empty. Click "Import files" to add material.',
    'kb.col.name': 'File',
    'kb.col.type': 'Type',
    'kb.col.size': 'Size',
    'kb.col.chars': 'Chars',
    'kb.col.time': 'Imported',
    'kb.col.ops': 'Actions',
    'kb.del': 'Delete',
    'kb.delConfirm': 'Delete this knowledge item?',
    'kb.deleted': 'Deleted',
    'kb.imported': 'Imported {n} file(s)',
    'kb.importFail': 'Import failed: {m}',
    'kb.truncated': 'truncated',
    'kb.preview': 'Preview',
    'jobs.title': 'Jobs',
    'jobs.sub': 'Sequential execution, one retry on failure. Click a row for logs.',
    'jobs.empty': 'No job yet.',
    'jobs.col.target': 'Target',
    'jobs.col.post': 'Post',
    'jobs.col.status': 'Status',
    'jobs.col.time': 'Time',
    'jobs.open': 'Open',
    'jobs.clear': 'Clear logs',
    'jobs.clearConfirm': 'Delete logs of all finished jobs? Running jobs are kept.',
    'jobs.del': 'Delete',
    'jobs.delConfirm': 'Delete this job log?',
    'jobs.cleared': 'Cleared {n} log(s)',
    'jobs.deleted': 'Deleted',
    'st.queued': 'Queued',
    'st.running': 'Running',
    'st.success': 'Success',
    'st.failed': 'Failed',
    'set.title': 'Settings',
    'set.sub': 'Runs locally. Every cookie/token is encrypted at rest with a machine-local AES-256-GCM key.',
    'set.dry': 'Dry-run mode (fill the composer, never hit the final publish button)',
    'set.lang': 'UI language',
    'set.env': 'Environment',
    'set.data': 'Data directory',
    'set.pw': 'Playwright',
    'set.yes': 'available',
    'set.no': 'not installed',
    'set.tip': 'Compliance: prefer official APIs; when using cookie automation respect each platform\'s terms and keep rates low.',
    'set.ai': 'AI article generation',
    'set.aiSub': 'Any OpenAI Chat Completions compatible endpoint: DeepSeek (https://api.deepseek.com/v1), OpenAI, SiliconFlow, etc. The API key is encrypted locally.',
    'set.aiBase': 'Base URL',
    'set.aiModel': 'Model',
    'set.aiKey': 'API key',
    'set.aiKeySaved': 'Saved - leave blank to keep',
    'set.aiKeyPh': 'sk-...',
    'set.aiSave': 'Save AI settings',
    'set.aiSaved': 'AI settings saved',
    'set.aiStatus': 'Status',
    'set.aiReady': 'Configured',
    'set.aiUnset': 'Not configured',
    'common.cancel': 'Cancel',
    'common.close': 'Close',
    'common.save': 'Save',
  },
};

const S = {
  lang: 'zh',
  view: 'dash',
  platforms: [],
  accounts: [],
  jobs: [],
  system: null,
  settings: { dryRun: false, ai: { configured: false, baseUrl: '', model: '' } },
  aiGen: { loading: false },
  kb: [],
  kbBusy: false,
  posts: [],
  filter: 'all',
  targets: new Set(),
  composer: { id: null, title: '', body: '', format: 'markdown', tags: '', coverImage: '', canonicalUrl: '', draft: false },
  expanded: new Set(),
  modal: null,
  capture: null,
};

const t = (k) => (I18N[S.lang] && I18N[S.lang][k]) || I18N.zh[k] || k;
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const $ = (sel) => document.querySelector(sel);

async function api(path, opts = {}) {
  const res = await fetch(path, Object.assign({ headers: { 'Content-Type': 'application/json' } }, opts));
  const text = await res.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = { raw: text };
  }
  if (!res.ok) {
    const err = new Error((data && data.error) || res.status + ' ' + res.statusText);
    err.code = data && data.code;
    throw err;
  }
  return data;
}

function toast(msg, isErr) {
  const div = document.createElement('div');
  div.className = 'toast' + (isErr ? ' err' : '');
  div.textContent = msg;
  document.body.appendChild(div);
  setTimeout(() => div.remove(), 3600);
}

const groupLabel = (g) => ({ social: S.lang === 'zh' ? '社交' : 'Social', blog: S.lang === 'zh' ? '博客' : 'Blog', cms: S.lang === 'zh' ? 'CMS' : 'CMS', dev: S.lang === 'zh' ? '开发者' : 'Dev', video: S.lang === 'zh' ? '视频' : 'Video', forum: S.lang === 'zh' ? '论坛' : 'Forum' }[g] || g);

function statusPill(status) {
  const map = { authorized: ['ok', t('acc.status.ok')], expired: ['exp', t('acc.status.exp')], unauthorized: ['unk', t('acc.status.unk')], queued: ['q', t('st.queued')], running: ['run', t('st.running')], success: ['ok', t('st.success')], failed: ['exp', t('st.failed')] };
  const [cls, label] = map[status] || ['unk', status];
  return `<span class="pill ${cls}">${esc(label)}</span>`;
}

/* ------------------------------- data load ------------------------------- */
async function boot() {
  const [platforms, accounts, system, settings, jobs, kb, posts] = await Promise.all([
    api('/api/platforms'),
    api('/api/accounts'),
    api('/api/system'),
    api('/api/settings'),
    api('/api/jobs'),
    api('/api/kb'),
    api('/api/posts'),
  ]);
  S.platforms = platforms;
  S.accounts = accounts;
  S.system = system;
  S.settings = settings || {};
  S.jobs = jobs;
  S.kb = kb || [];
  S.posts = posts || [];
  S.lang = (settings && settings.lang) || 'zh';
  render();
  setInterval(pollJobs, 3000);
}

async function refresh() {
  [S.accounts, S.jobs, S.settings, S.kb, S.posts] = await Promise.all([api('/api/accounts'), api('/api/jobs'), api('/api/settings'), api('/api/kb'), api('/api/posts')]);
  render();
}

async function pollJobs() {
  if (!S.jobs.some((j) => j.status === 'queued' || j.status === 'running')) return;
  const jobs = await api('/api/jobs').catch(() => null);
  if (!jobs) return;
  S.jobs = jobs;
  if (S.view === 'jobs' || S.view === 'dash') render();
}

/* -------------------------------- render -------------------------------- */
function render() {
  document.documentElement.lang = S.lang === 'zh' ? 'zh-CN' : 'en';
  document.title = 'CrossPost Studio';
  const nav = [
    ['dash', '◈', t('nav.dash')],
    ['accounts', '◉', t('nav.accounts')],
    ['composer', '✎', t('nav.composer')],
    ['library', '▦', t('nav.library')],
    ['kb', '▤', t('nav.kb')],
    ['jobs', '⇅', t('nav.jobs')],
    ['settings', '⚙', t('nav.settings')],
  ];
  const running = S.jobs.filter((j) => j.status === 'running' || j.status === 'queued').length;
  $('#app').innerHTML = `
    <aside class="side">
      <div class="brand">
        <div class="logo">C</div>
        <div><b>CrossPost Studio</b><small>${esc(t('app.tagline'))}</small></div>
      </div>
      <nav class="nav">
        ${nav.map(([k, ico, label]) => `<button data-act="nav" data-view="${k}" class="${S.view === k ? 'on' : ''}"><span class="ico">${ico}</span>${esc(label)}${k === 'jobs' && running ? ` <span class="pill run">${running}</span>` : ''}</button>`).join('')}
      </nav>
      <div class="side-foot">
        <div><span class="dot" style="background:${S.system && S.system.playwright ? 'var(--ok)' : 'var(--warn)'}"></span>Playwright ${S.system && S.system.playwright ? t('set.yes') : t('set.no')}</div>
        <div>v${S.system ? S.system.version : '-'} · local only</div>
      </div>
    </aside>
    <main class="main" id="view">${view()}</main>
    ${S.modal ? modal() : ''}`;
}

function view() {
  if (S.view === 'accounts') return viewAccounts();
  if (S.view === 'composer') return viewComposer();
  if (S.view === 'library') return viewLibrary();
  if (S.view === 'kb') return viewKb();
  if (S.view === 'jobs') return viewJobs();
  if (S.view === 'settings') return viewSettings();
  return viewDash();
}

function viewDash() {
  const done = S.jobs.filter((j) => j.status === 'success').length;
  const failed = S.jobs.filter((j) => j.status === 'failed').length;
  const rate = done + failed ? Math.round((done / (done + failed)) * 100) + '%' : '-';
  return `
    <div class="row" style="justify-content:space-between;align-items:flex-start">
      <div><h1>${esc(t('dash.title'))}</h1><p class="sub">${esc(t('dash.sub'))}</p></div>
      <button class="btn primary" data-act="nav" data-view="composer">${esc(t('dash.newPost'))}</button>
    </div>
    <div class="grid g4">
      <div class="card stat"><div class="k">${esc(t('dash.accounts'))}</div><div class="v">${S.accounts.length}</div><div class="meta">${S.accounts.filter((a) => a.status === 'authorized').length} active</div></div>
      <div class="card stat"><div class="k">${esc(t('dash.platforms'))}</div><div class="v">${S.platforms.length}</div><div class="meta">${S.platforms.filter((p) => p.authType === 'token').length} API · ${S.platforms.filter((p) => p.authType === 'session').length} session</div></div>
      <div class="card stat"><div class="k">${esc(t('dash.jobs'))}</div><div class="v">${S.jobs.length}</div><div class="meta">${S.jobs.filter((j) => j.status === 'running' || j.status === 'queued').length} in flight</div></div>
      <div class="card stat"><div class="k">${esc(t('dash.rate'))}</div><div class="v">${rate}</div><div class="meta">${done} ok / ${failed} fail</div></div>
    </div>
    <div class="grid g2" style="margin-top:16px">
      <div class="card">
        <div class="row" style="justify-content:space-between"><b>${esc(t('dash.recent'))}</b><button class="btn sm ghost" data-act="nav" data-view="jobs">${esc(t('nav.jobs'))} →</button></div>
        ${S.jobs.slice(0, 6).map((j) => `<div class="row" style="padding:9px 0;border-bottom:1px solid #1d2230">${statusPill(j.status)}<div style="flex:1;min-width:0"><div style="font-size:13px">${esc(j.postTitle || '(untitled)')}</div><div class="mono">${esc(j.platformName)} · ${esc(j.accountLabel)}</div></div><span class="mono">${esc((j.createdAt || '').slice(11, 16))}</span></div>`).join('') || `<div class="empty">${esc(t('jobs.empty'))}</div>`}
      </div>
      <div class="card">
        <b>${esc(t('dash.start'))}</b>
        <ol class="steps" style="margin-top:14px">
          <li>${esc(t('dash.s1'))}</li>
          <li>${esc(t('dash.s2'))}</li>
          <li>${esc(t('dash.s3'))}</li>
        </ol>
      </div>
    </div>`;
}

function viewAccounts() {
  const groups = ['all', ...new Set(S.platforms.map((p) => p.group))];
  const list = S.platforms.filter((p) => S.filter === 'all' || p.group === S.filter);
  const count = (id) => S.accounts.filter((a) => a.platformId === id).length;
  return `
    <h1>${esc(t('acc.title'))}</h1><p class="sub">${esc(t('acc.sub'))}</p>
    <div class="row" style="margin-bottom:14px">
      ${groups.map((g) => `<button class="btn sm ${S.filter === g ? 'primary' : 'ghost'}" data-act="filter" data-group="${esc(g)}">${esc(g === 'all' ? t('acc.all') : groupLabel(g))}</button>`).join('')}
    </div>
    <div class="grid g3">
      ${list.map((p) => `
        <div class="pcard">
          <div class="top">
            <div class="plogo" style="background:${esc(p.color)}">${esc(p.name.slice(0, 1))}</div>
            <div style="flex:1">
              <div class="nm">${esc(p.name)}</div>
              <div class="ty">${groupLabel(p.group)} · ${p.publishMode === 'api' ? 'API' : 'Browser'}</div>
            </div>
            <span class="tag ${p.authType === 'token' ? 'api' : 'sess'}">${esc(p.authType === 'token' ? t('acc.api') : t('acc.session'))}</span>
          </div>
          <div class="hint">${esc(p.hint || '')}</div>
          <div class="foot">
            <span class="mono">${count(p.id)} ${esc(t('acc.connected'))}</span>
            <div class="spacer"></div>
            <button class="btn sm ${count(p.id) ? '' : 'primary'}" data-act="auth" data-pid="${esc(p.id)}">${esc(count(p.id) ? t('acc.manage') : t('acc.connect'))}</button>
          </div>
        </div>`).join('')}
    </div>
    <div class="card" style="margin-top:18px">
      <b>${esc(t('acc.list'))}</b>
      ${S.accounts.length ? `<table style="margin-top:10px">
        <thead><tr><th>${esc(t('acc.col.platform'))}</th><th>${esc(t('acc.col.account'))}</th><th>${esc(t('acc.col.status'))}</th><th>${esc(t('acc.col.auth'))}</th><th>${esc(t('acc.col.check'))}</th><th>${esc(t('acc.col.ops'))}</th></tr></thead>
        <tbody>${S.accounts.map((a) => {
          const p = S.platforms.find((x) => x.id === a.platformId) || { name: a.platformId, color: '#333' };
          return `<tr>
            <td><div class="row" style="gap:8px"><div class="plogo" style="width:24px;height:24px;font-size:11px;background:${esc(p.color)}">${esc(p.name.slice(0, 1))}</div>${esc(p.name)}</div></td>
            <td>${esc(a.label)}${a.lastError ? `<div class="mono" style="color:#ff9b9b">${esc(a.lastError)}</div>` : ''}</td>
            <td>${statusPill(a.status)}</td>
            <td class="mono">${esc(a.authType)}</td>
            <td class="mono">${esc((a.lastCheckAt || '-').replace('T', ' ').slice(0, 16))}</td>
            <td><button class="btn sm" data-act="verify" data-id="${esc(a.id)}">${esc(t('acc.verify'))}</button> <button class="btn sm danger" data-act="delacc" data-id="${esc(a.id)}">${esc(t('acc.del'))}</button></td>
          </tr>`;
        }).join('')}</tbody></table>` : `<div class="empty">${esc(t('acc.empty'))}</div>`}
    </div>`;
}

function viewComposer() {
  const c = S.composer;
  return `
    <div class="row" style="justify-content:space-between;align-items:flex-start">
      <div><h1>${esc(t('comp.title'))}</h1><p class="sub">${esc(t('comp.sub'))}</p></div>
      <div class="row"><button class="btn ghost" data-act="nav" data-view="library">${esc(t('nav.library'))} →</button><button class="btn" data-act="ai-open">${esc(t('ai.open'))}</button></div>
    </div>
    <div class="composer">
      <div class="card">
        <label class="f"><span>${esc(t('comp.postTitle'))}</span><input id="f-title" type="text" value="${esc(c.title)}" placeholder="Post title"></label>
        <div class="row" style="gap:14px;align-items:flex-start">
          <label class="f" style="width:170px"><span>${esc(t('comp.format'))}</span>
            <select id="f-format"><option value="markdown" ${c.format === 'markdown' ? 'selected' : ''}>Markdown</option><option value="html" ${c.format === 'html' ? 'selected' : ''}>HTML</option></select>
          </label>
          <label class="f" style="flex:1"><span>${esc(t('comp.tags'))}</span><input id="f-tags" type="text" value="${esc(c.tags)}" placeholder="ai, growth, saas"></label>
        </div>
        <label class="f"><span>${esc(t('comp.body'))} <span class="mono" id="count"></span></span><textarea id="f-body" class="code" rows="16" placeholder="# Hello world&#10;&#10;Write once, publish everywhere.">${esc(c.body)}</textarea></label>
        <div class="row" style="gap:14px">
          <label class="f" style="flex:1"><span>${esc(t('comp.cover'))}</span><input id="f-cover" type="text" value="${esc(c.coverImage)}" placeholder="https://.../cover.png"></label>
          <label class="f" style="flex:1"><span>${esc(t('comp.canonical'))}</span><input id="f-canon" type="text" value="${esc(c.canonicalUrl)}" placeholder="https://yourblog.com/slug"></label>
        </div>
        <label class="chk"><input id="f-draft" type="checkbox" ${c.draft ? 'checked' : ''}> ${esc(t('comp.draft'))}</label>
        <hr>
        <div class="row">
          <button class="btn" data-act="savepost">${esc(t('comp.save'))}</button>
          <div class="spacer"></div>
          <button class="btn primary" data-act="publish">${esc(t('comp.publish'))} →</button>
        </div>
      </div>
      <div class="card">
        <div class="row" style="justify-content:space-between"><b>${esc(t('comp.targets'))}</b><button class="btn sm ghost" data-act="selectall">${esc(t('comp.selectAll'))}</button></div>
        <div class="targets" style="margin-top:12px">
          ${S.accounts.length ? S.accounts.map((a) => {
            const p = S.platforms.find((x) => x.id === a.platformId) || { name: a.platformId, limits: {}, color: '#333' };
            const on = S.targets.has(a.id);
            return `<div class="target ${on ? 'on' : ''}" data-act="toggle-target" data-id="${esc(a.id)}">
              <input type="checkbox" ${on ? 'checked' : ''} data-act="toggle-target" data-id="${esc(a.id)}">
              <div style="flex:1;min-width:0"><div class="nm">${esc(a.label)}</div><div class="pl">${esc(p.name)} · ${p.limits && p.limits.chars ? p.limits.chars + ' ' + esc(t('comp.limit')) : ''}</div></div>
              ${statusPill(a.status)}
            </div>`;
          }).join('') : `<div class="empty">${esc(t('comp.none'))}</div>`}
        </div>
        <div class="mono" style="margin-top:12px">${S.targets.size} selected</div>
      </div>
    </div>`;
}

const fmtSize = (n) => (n >= 1024 * 1024 ? (n / 1024 / 1024).toFixed(1) + ' MB' : n >= 1024 ? Math.round(n / 1024) + ' KB' : n + ' B');
const postPreview = (body) => String(body || '').replace(/[#>*`_\-\[\]()!]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 90);

function viewLibrary() {
  return `
    <h1>${esc(t('lib.title'))}</h1><p class="sub">${esc(t('lib.sub'))}</p>
    <div class="card">
      ${S.posts.length ? `<table>
        <thead><tr><th>${esc(t('lib.col.title'))}</th><th>${esc(t('lib.col.tags'))}</th><th>${esc(t('lib.col.chars'))}</th><th>${esc(t('lib.col.source'))}</th><th>${esc(t('lib.col.time'))}</th><th>${esc(t('lib.col.ops'))}</th></tr></thead>
        <tbody>${S.posts.map((p) => `<tr>
          <td><b>${esc(p.title || t('lib.untitled'))}</b><div class="mono" style="opacity:.6">${esc(postPreview(p.body))}${(p.body || '').length > 90 ? '…' : ''}</div></td>
          <td class="mono">${esc((p.tags || []).join(', ')) || '-'}</td>
          <td class="mono">${String((p.body || '').length)}</td>
          <td><span class="pill ${p.source === 'ai' ? 'run' : 'unk'}">${esc(p.source === 'ai' ? t('lib.src.ai') : t('lib.src.manual'))}</span></td>
          <td class="mono">${esc((p.updatedAt || p.createdAt || '').replace('T', ' ').slice(0, 16))}</td>
          <td><div class="row" style="gap:8px"><button class="btn sm" data-act="lib-open" data-id="${esc(p.id)}">${esc(t('lib.edit'))}</button><button class="btn sm ghost" data-act="lib-del" data-id="${esc(p.id)}">${esc(t('lib.del'))}</button></div></td>
        </tr>`).join('')}</tbody></table>` : `<div class="empty">${esc(t('lib.empty'))}</div>`}
    </div>`;
}

function viewKb() {
  return `
    <div class="row" style="justify-content:space-between;align-items:flex-start">
      <div><h1>${esc(t('kb.title'))}</h1><p class="sub">${esc(t('kb.sub'))}</p></div>
      <div class="row">
        <input id="kb-file" type="file" multiple accept=".txt,.md,.markdown,.csv,.tsv,.json,.html,.htm,.docx" style="display:none" data-act="kb-file">
        <button class="btn primary" data-act="kb-import" ${S.kbBusy ? 'disabled' : ''}>${esc(S.kbBusy ? t('kb.importing') : t('kb.import'))}</button>
      </div>
    </div>
    <div class="card">
      <p class="mono" style="margin:0 0 12px">${esc(t('kb.drop'))}</p>
      ${S.kb.length ? `<table>
        <thead><tr><th>${esc(t('kb.col.name'))}</th><th>${esc(t('kb.col.type'))}</th><th>${esc(t('kb.col.size'))}</th><th>${esc(t('kb.col.chars'))}</th><th>${esc(t('kb.col.time'))}</th><th></th></tr></thead>
        <tbody>${S.kb.map((k) => `<tr>
          <td><b>${esc(k.name)}</b><div class="mono" style="opacity:.6">${esc(k.preview || '')}${(k.preview || '').length >= 120 ? '…' : ''}</div></td>
          <td class="mono">${esc(k.ext)}</td>
          <td class="mono">${esc(fmtSize(k.size))}</td>
          <td class="mono">${esc(k.chars)}${k.truncated ? ` <span class="pill q">${esc(t('kb.truncated'))}</span>` : ''}</td>
          <td class="mono">${esc((k.createdAt || '').replace('T', ' ').slice(0, 16))}</td>
          <td><button class="btn sm ghost" data-act="kb-del" data-id="${esc(k.id)}">${esc(t('kb.del'))}</button></td>
        </tr>`).join('')}</tbody></table>` : `<div class="empty">${esc(t('kb.empty'))}</div>`}
    </div>`;
}

function viewJobs() {
  const finished = S.jobs.filter((j) => j.status !== 'queued' && j.status !== 'running').length;
  return `
    <div class="row" style="justify-content:space-between;align-items:flex-start">
      <div><h1>${esc(t('jobs.title'))}</h1><p class="sub">${esc(t('jobs.sub'))}</p></div>
      ${S.jobs.length ? `<button class="btn sm ghost" data-act="job-clear" ${finished ? '' : 'disabled'}>${esc(t('jobs.clear'))}</button>` : ''}
    </div>
    <div class="card">
      ${S.jobs.length ? `<table>
        <thead><tr><th>${esc(t('jobs.col.target'))}</th><th>${esc(t('jobs.col.post'))}</th><th>${esc(t('jobs.col.status'))}</th><th>${esc(t('jobs.col.time'))}</th><th></th></tr></thead>
        <tbody>${S.jobs.map((j) => `<tr data-act="job-toggle" data-id="${esc(j.id)}" style="cursor:pointer">
          <td><b>${esc(j.platformName)}</b><div class="mono">${esc(j.accountLabel)}</div></td>
          <td>${esc(j.postTitle || '(untitled)')}</td>
          <td>${statusPill(j.status)}${j.error ? `<div class="mono" style="color:#ff9b9b">${esc(j.error)}</div>` : ''}</td>
          <td class="mono">${esc((j.createdAt || '').replace('T', ' ').slice(0, 16))}</td>
          <td><div class="row" style="gap:10px;justify-content:flex-end">${j.resultUrl ? `<a href="${esc(j.resultUrl)}" target="_blank" rel="noreferrer" onclick="event.stopPropagation()">${esc(t('jobs.open'))}</a>` : ''}<button class="btn sm ghost" data-act="job-del" data-id="${esc(j.id)}" ${j.status === 'queued' || j.status === 'running' ? 'disabled' : ''}>${esc(t('jobs.del'))}</button></div></td>
        </tr>${S.expanded.has(j.id) ? `<tr><td colspan="5"><pre class="log">${esc((j.log || []).join('\n') || '-')}</pre></td></tr>` : ''}`).join('')}</tbody></table>` : `<div class="empty">${esc(t('jobs.empty'))}</div>`}
    </div>`;
}

function viewSettings() {
  const ai = (S.settings && S.settings.ai) || { configured: false, baseUrl: '', model: '' };
  return `
    <h1>${esc(t('set.title'))}</h1><p class="sub">${esc(t('set.sub'))}</p>
    <div class="card" style="max-width:760px">
      <label class="chk" style="margin-bottom:14px"><input type="checkbox" id="s-dry" ${S.settings.dryRun ? 'checked' : ''} data-act="toggle-dry"> ${esc(t('set.dry'))}</label>
      <label class="f" style="max-width:240px"><span>${esc(t('set.lang'))}</span>
        <select id="s-lang" data-act="set-lang"><option value="zh" ${S.lang === 'zh' ? 'selected' : ''}>中文</option><option value="en" ${S.lang === 'en' ? 'selected' : ''}>English</option></select>
      </label>
      <hr>
      <div class="mono">
        <div>${esc(t('set.env'))}: node ${esc(S.system ? S.system.node : '')} · ${esc(S.system ? S.system.platform : '')}</div>
        <div>${esc(t('set.data'))}: ${esc(S.system ? S.system.dataDir : '')}</div>
        <div>${esc(t('set.pw'))}: ${S.system && S.system.playwright ? esc(t('set.yes')) : esc(t('set.no'))}</div>
      </div>
      <hr>
      <div class="mono" style="color:#ffce6b">${esc(t('set.tip'))}</div>
    </div>
    <div class="card" style="max-width:760px">
      <b>${esc(t('set.ai'))}</b>
      <p class="sub" style="margin:6px 0 14px">${esc(t('set.aiSub'))}</p>
      <label class="f"><span>${esc(t('set.aiBase'))}</span><input id="ai-base" type="text" value="${esc(ai.baseUrl)}" placeholder="https://api.deepseek.com/v1"></label>
      <div class="row" style="gap:14px;align-items:flex-start">
        <label class="f" style="flex:1"><span>${esc(t('set.aiModel'))}</span><input id="ai-model" type="text" value="${esc(ai.model)}" placeholder="deepseek-chat"></label>
        <label class="f" style="flex:2"><span>${esc(t('set.aiKey'))}</span><input id="ai-key" type="password" autocomplete="off" placeholder="${ai.configured ? esc(t('set.aiKeySaved')) : esc(t('set.aiKeyPh'))}"></label>
      </div>
      <div class="row" style="margin-top:6px">
        <span class="mono">${esc(t('set.aiStatus'))}: ${ai.configured ? '✓ ' + esc(t('set.aiReady')) : esc(t('set.aiUnset'))}</span>
        <div class="spacer"></div>
        <button class="btn primary" data-act="save-ai">${esc(t('set.aiSave'))}</button>
      </div>
    </div>`;
}

/* --------------------------------- modal --------------------------------- */
function aiModal() {
  const g = S.aiGen || {};
  const last = g.last || {};
  const tone = last.tone || 'professional';
  const length = String(last.length || 800);
  const lang = last.language || S.lang;
  const count = String(last.count || '1');
  const loadingText = g.total > 1
    ? t('ai.generatingN').replace('{i}', g.progress || 1).replace('{n}', g.total)
    : t('ai.generating');
  return `<div class="mask" data-act="mask-close"><div class="modal" style="max-width:640px">
    <div class="row" style="justify-content:space-between"><h3>${esc(t('ai.title'))}</h3><button type="button" class="btn sm ghost" data-act="close-modal">✕</button></div>
    ${g.loading
      ? `<p class="mono" style="color:#8dc2ff;padding:18px 0">${esc(loadingText)}</p>`
      : `<form data-act="ai-form">
          <label class="f"><span>${esc(t('ai.topic'))} *</span><input type="text" name="topic" required value="${esc(last.topic || '')}" placeholder="${esc(t('ai.topicPh'))}"></label>
          <div class="row" style="gap:14px;align-items:flex-start">
            <label class="f" style="flex:1"><span>${esc(t('ai.tone'))}</span><select name="tone">${['professional', 'casual', 'marketing', 'educational', 'story'].map((k) => `<option value="${k}" ${tone === k ? 'selected' : ''}>${esc(t('ai.tone.' + k))}</option>`).join('')}</select></label>
            <label class="f" style="width:130px"><span>${esc(t('ai.length'))}</span><select name="length">${['400', '800', '1200', '2000'].map((k) => `<option value="${k}" ${length === k ? 'selected' : ''}>${k}</option>`).join('')}</select></label>
            <label class="f" style="width:120px"><span>${esc(t('ai.count'))}</span><select name="count">${['1', '2', '3', '5', '10'].map((k) => `<option value="${k}" ${count === k ? 'selected' : ''}>${k}</option>`).join('')}</select></label>
            <label class="f" style="width:120px"><span>${esc(t('ai.lang'))}</span><select name="language"><option value="zh" ${lang === 'zh' ? 'selected' : ''}>${esc(t('ai.langZh'))}</option><option value="en" ${lang === 'en' ? 'selected' : ''}>${esc(t('ai.langEn'))}</option></select></label>
          </div>
          <label class="f"><span>${esc(t('ai.keywords'))}</span><input type="text" name="keywords" value="${esc(last.keywords || '')}" placeholder="SEO, Shopify, 跨境电商"></label>
          <label class="f"><span>${esc(t('ai.extra'))}</span><input type="text" name="extra" value="${esc(last.extra || '')}" placeholder="${esc(t('ai.extraPh'))}"></label>
          ${S.kb.length
            ? `<label class="chk" style="margin-bottom:12px"><input type="checkbox" name="useKb" ${last.useKb === false ? '' : 'checked'}> ${esc(t('ai.useKb'))} <span class="mono" style="opacity:.65">· ${esc(t('ai.kbCount').replace('{n}', S.kb.length))}</span></label>`
            : `<p class="mono" style="opacity:.6;margin:0 0 12px">${esc(t('ai.kbEmpty'))}</p>`}
          <div class="row"><button type="button" class="btn ghost" data-act="close-modal">${esc(t('ai.cancel'))}</button><div class="spacer"></div><button class="btn primary" type="submit">${esc(t('ai.submit'))}</button></div>
        </form>`}
  </div></div>`;
}

function modal() {
  if (S.modal.type === 'ai') return aiModal();
  const p = S.platforms.find((x) => x.id === S.modal.pid);
  if (!p) return '';
  if (S.modal.tab === undefined)
    S.modal.tab =
      p.authType === 'session' && ((window.desktop && window.desktop.isDesktop) || (S.system && S.system.playwright))
        ? 'auto'
        : p.authType === 'token'
        ? 'token'
        : 'paste';
  const body =
    p.authType === 'token'
      ? `<form data-act="token-form" data-pid="${esc(p.id)}">
          ${(p.fields || []).map((f) => `<label class="f"><span>${esc(f.label)}</span><input type="text" name="${esc(f.key)}" autocomplete="off" ${f.type === 'password' ? 'type="password"' : ''} placeholder="${esc(f.label)}">${f.hint ? `<em>${esc(f.hint)}</em>` : ''}</label>`).join('')}
          <label class="f"><span>${esc(t('auth.label'))}</span><input type="text" name="__label" placeholder="${esc(p.name)} account"></label>
          <div class="row"><button type="button" class="btn ghost" data-act="close-modal">${esc(t('common.cancel'))}</button><div class="spacer"></div><button class="btn primary" type="submit">${esc(t('auth.save'))}</button></div>
        </form>`
      : `<div class="tabs">
          <button class="${S.modal.tab === 'auto' ? 'on' : ''}" data-act="auth-tab" data-tab="auto">${esc(t('auth.tab.auto'))}</button>
          <button class="${S.modal.tab === 'paste' ? 'on' : ''}" data-act="auth-tab" data-tab="paste">${esc(t('auth.tab.paste'))}</button>
        </div>
        ${S.modal.tab === 'auto'
          ? `<p class="mono">${esc(t('auth.autoTip'))}</p>
             ${window.desktop && window.desktop.isDesktop
               ? `<button class="btn primary" data-act="capture-desktop" data-pid="${esc(p.id)}">${esc(t('auth.open'))} · Desktop</button>`
               : S.system && S.system.playwright
               ? (S.capture && S.capture.status === 'running'
                  ? `<div class="mono" style="color:#8dc2ff">${esc(t('auth.opening'))}</div><pre class="log">${esc((S.capture.log || []).join('\n'))}</pre>`
                  : `<button class="btn primary" data-act="capture" data-pid="${esc(p.id)}">${esc(t('auth.open'))}</button>`)
               : `<p class="mono" style="color:#ffce6b">${esc(t('auth.noPw'))}</p>`}`
          : `<p class="mono">${esc(t('auth.pasteTip'))}</p>
             <form data-act="paste-form" data-pid="${esc(p.id)}">
               <label class="f"><span>${esc(t('auth.label'))}</span><input type="text" name="__label" placeholder="${esc(p.name)} account"></label>
               <label class="f"><span>${esc(t('auth.cookie'))}</span><textarea name="cookieString" class="code" rows="6" placeholder="auth_token=...; ct0=..."></textarea></label>
               <div class="row"><button type="button" class="btn ghost" data-act="close-modal">${esc(t('common.cancel'))}</button><div class="spacer"></div><button class="btn primary" type="submit">${esc(t('auth.save'))}</button></div>
             </form>`}`;
  const existing = S.accounts.filter((a) => a.platformId === p.id);
  return `<div class="mask" data-act="mask-close"><div class="modal">
    <div class="row"><div class="plogo" style="background:${esc(p.color)}">${esc(p.name.slice(0, 1))}</div><div><h3>${esc(p.name)}</h3><p class="m-sub">${esc(p.hint || '')}</p></div></div>
    ${body}
    ${existing.length ? `<hr><div class="mono">${existing.map((a) => `${esc(a.label)} · ${esc(a.status)}`).join('<br>')}</div>` : ''}
    <div class="row" style="margin-top:14px"><div class="spacer"></div><button class="btn sm ghost" data-act="close-modal">${esc(t('common.close'))}</button></div>
  </div></div>`;
}

/* -------------------------------- actions -------------------------------- */
function syncComposerFromDom() {
  const c = S.composer;
  if ($('#f-title')) c.title = $('#f-title').value;
  if ($('#f-body')) c.body = $('#f-body').value;
  if ($('#f-format')) c.format = $('#f-format').value;
  if ($('#f-tags')) c.tags = $('#f-tags').value;
  if ($('#f-cover')) c.coverImage = $('#f-cover').value;
  if ($('#f-canon')) c.canonicalUrl = $('#f-canon').value;
  if ($('#f-draft')) c.draft = $('#f-draft').checked;
}

async function doPublish() {
  syncComposerFromDom();
  if (!S.targets.size) return toast(t('comp.needTarget'), true);
  const post = await api('/api/posts', {
    method: 'POST',
    body: JSON.stringify({
      id: S.composer.id,
      title: S.composer.title,
      body: S.composer.body,
      format: S.composer.format,
      tags: S.composer.tags.split(',').map((s) => s.trim()).filter(Boolean),
      coverImage: S.composer.coverImage,
      canonicalUrl: S.composer.canonicalUrl,
      draft: S.composer.draft,
    }),
  });
  S.composer.id = post.id;
  await api('/api/publish', { method: 'POST', body: JSON.stringify({ postId: post.id, accountIds: [...S.targets] }) });
  S.view = 'jobs';
  S.jobs = await api('/api/jobs');
  render();
  toast('Jobs queued');
}

async function doSavePost() {
  syncComposerFromDom();
  const post = await api('/api/posts', {
    method: 'POST',
    body: JSON.stringify({
      id: S.composer.id,
      title: S.composer.title,
      body: S.composer.body,
      format: S.composer.format,
      tags: S.composer.tags.split(',').map((s) => s.trim()).filter(Boolean),
      coverImage: S.composer.coverImage,
      canonicalUrl: S.composer.canonicalUrl,
      draft: true,
    }),
  });
  S.composer.id = post.id;
  toast(t('comp.saved'));
}

document.addEventListener('click', async (e) => {
  const el = e.target.closest('[data-act]');
  if (!el) return;
  const act = el.dataset.act;
  try {
    if (act === 'nav') {
      if (S.view === 'composer') syncComposerFromDom();
      S.view = el.dataset.view;
      S.modal = null;
      render();
    } else if (act === 'filter') {
      S.filter = el.dataset.group;
      render();
    } else if (act === 'auth') {
      S.modal = { pid: el.dataset.pid, tab: undefined };
      render();
    } else if (act === 'close-modal' || act === 'mask-close') {
      if (act === 'mask-close' && e.target !== el) return;
      S.modal = null;
      S.capture = null;
      render();
    } else if (act === 'auth-tab') {
      S.modal.tab = el.dataset.tab;
      render();
    } else if (act === 'capture') {
      const r = await api('/api/auth/browser-start', { method: 'POST', body: JSON.stringify({ platformId: el.dataset.pid }) });
      S.capture = { id: r.sessionId, status: 'running', log: [] };
      render();
      const timer = setInterval(async () => {
        const st = await api('/api/auth/status/' + S.capture.id).catch(() => null);
        if (!st) return;
        S.capture = st;
        if (st.status === 'running') {
          if (S.modal) render();
          return;
        }
        clearInterval(timer);
        await refresh();
        S.modal = null;
        S.capture = null;
        render();
        toast(st.status === 'done' ? t('auth.saved') : st.error || 'failed', st.status !== 'done');
      }, 1500);
    } else if (act === 'capture-desktop') {
      const p = S.platforms.find((x) => x.id === el.dataset.pid);
      const r = await window.desktop.openAuth({ platformId: p.id, loginUrl: p.loginUrl, detect: p.detect, timeoutMs: 300000 });
      if (!r || r.cancelled) return toast('Cancelled', true);
      const out = await api('/api/auth/cookies', {
        method: 'POST',
        body: JSON.stringify({ platformId: p.id, cookies: r.cookies }),
      });
      await refresh();
      S.modal = null;
      render();
      toast(out.ok ? t('auth.saved') : `Saved (missing key cookie ${out.keyCookie || ''})`, !out.ok);
    } else if (act === 'verify') {
      const out = await api(`/api/auth/${el.dataset.id}/verify`, { method: 'POST', body: '{}' });
      await refresh();
      toast(out.ok ? `OK · ${out.detail}` : `FAIL · ${out.detail}`, !out.ok);
    } else if (act === 'delacc') {
      if (!confirm('Delete this authorization?')) return;
      await api('/api/accounts/' + el.dataset.id, { method: 'DELETE' });
      await refresh();
    } else if (act === 'toggle-target') {
      const id = el.dataset.id;
      if (S.targets.has(id)) S.targets.delete(id);
      else S.targets.add(id);
      render();
    } else if (act === 'selectall') {
      if (S.targets.size === S.accounts.length) S.targets.clear();
      else S.accounts.filter((a) => a.status === 'authorized').forEach((a) => S.targets.add(a.id));
      render();
    } else if (act === 'savepost') {
      await doSavePost();
    } else if (act === 'publish') {
      await doPublish();
    } else if (act === 'ai-open') {
      const ai = S.settings && S.settings.ai;
      if (!ai || !ai.configured) {
        S.view = 'settings';
        render();
        toast(t('ai.notConfigured'), true);
        return;
      }
      syncComposerFromDom();
      S.aiGen = Object.assign({}, S.aiGen, { loading: false });
      S.modal = { type: 'ai' };
      render();
    } else if (act === 'save-ai') {
      const val = (id) => ($('#' + id) && $('#' + id).value) || '';
      S.settings.ai = await api('/api/settings/ai', {
        method: 'POST',
        body: JSON.stringify({ baseUrl: val('ai-base'), model: val('ai-model'), apiKey: val('ai-key') }),
      });
      render();
      toast(t('set.aiSaved'));
    } else if (act === 'kb-import') {
      const inp = $('#kb-file');
      if (inp) inp.click();
    } else if (act === 'kb-del') {
      if (!confirm(t('kb.delConfirm'))) return;
      await api('/api/kb/' + el.dataset.id, { method: 'DELETE' });
      await refresh();
      toast(t('kb.deleted'));
    } else if (act === 'lib-open') {
      const p = S.posts.find((x) => x.id === el.dataset.id);
      if (!p) return;
      S.composer = {
        id: p.id,
        title: p.title || '',
        body: p.body || '',
        format: p.format || 'markdown',
        tags: (p.tags || []).join(', '),
        coverImage: p.coverImage || '',
        canonicalUrl: p.canonicalUrl || '',
        draft: p.draft !== false,
      };
      S.view = 'composer';
      render();
    } else if (act === 'lib-del') {
      if (!confirm(t('lib.delConfirm'))) return;
      await api('/api/posts/' + el.dataset.id, { method: 'DELETE' });
      if (S.composer.id === el.dataset.id) S.composer.id = null;
      await refresh();
      toast(t('lib.deleted'));
    } else if (act === 'job-toggle') {
      const id = el.dataset.id;
      if (S.expanded.has(id)) S.expanded.delete(id);
      else S.expanded.add(id);
      render();
    } else if (act === 'job-del') {
      if (!confirm(t('jobs.delConfirm'))) return;
      await api('/api/jobs/' + el.dataset.id, { method: 'DELETE' });
      S.expanded.delete(el.dataset.id);
      S.jobs = await api('/api/jobs');
      render();
      toast(t('jobs.deleted'));
    } else if (act === 'job-clear') {
      if (!confirm(t('jobs.clearConfirm'))) return;
      const r = await api('/api/jobs', { method: 'DELETE' });
      S.expanded.clear();
      S.jobs = await api('/api/jobs');
      render();
      toast(t('jobs.cleared').replace('{n}', r.removed != null ? r.removed : 0));
    } else if (act === 'toggle-dry') {
      await api('/api/settings', { method: 'POST', body: JSON.stringify({ dryRun: el.checked }) });
      S.settings.dryRun = el.checked;
    } else if (act === 'set-lang') {
      S.lang = el.value;
      await api('/api/settings', { method: 'POST', body: JSON.stringify({ lang: S.lang }) });
      render();
    }
  } catch (err) {
    toast(err.message, true);
  }
});

document.addEventListener('change', async (e) => {
  const el = e.target.closest('[data-act]');
  if (!el) return;
  if (el.dataset.act === 'set-lang') {
    S.lang = el.value;
    await api('/api/settings', { method: 'POST', body: JSON.stringify({ lang: S.lang }) });
    render();
  }
  if (el.dataset.act === 'toggle-dry') {
    S.settings.dryRun = el.checked;
    await api('/api/settings', { method: 'POST', body: JSON.stringify({ dryRun: el.checked }) }).catch(() => {});
  }
  if (el.dataset.act === 'kb-file') {
    const files = [...(el.files || [])];
    el.value = '';
    if (!files.length) return;
    S.kbBusy = true;
    render();
    let ok = 0;
    const errs = [];
    for (const f of files) {
      try {
        const dataUrl = await new Promise((res, rej) => {
          const r = new FileReader();
          r.onload = () => res(r.result);
          r.onerror = () => rej(new Error('读取文件失败'));
          r.readAsDataURL(f);
        });
        await api('/api/kb/import', { method: 'POST', body: JSON.stringify({ filename: f.name, base64: dataUrl }) });
        ok++;
      } catch (err) {
        errs.push(f.name + ': ' + err.message);
      }
    }
    S.kbBusy = false;
    await refresh();
    if (ok) toast(t('kb.imported').replace('{n}', ok));
    if (errs.length) toast(t('kb.importFail').replace('{m}', errs.join('；')), true);
  }
});

document.addEventListener('submit', async (e) => {
  const form = e.target.closest('[data-act]');
  if (!form) return;
  e.preventDefault();
  const act = form.dataset.act;
  const pid = form.dataset.pid;
  try {
    if (act === 'token-form') {
      const fields = {};
      let label = '';
      for (const [k, v] of new FormData(form).entries()) {
        if (k === '__label') label = v;
        else fields[k] = v;
      }
      await api('/api/accounts', { method: 'POST', body: JSON.stringify({ platformId: pid, label, fields }) });
      await refresh();
      S.modal = null;
      render();
      toast(t('auth.saved'));
    } else if (act === 'paste-form') {
      const fd = new FormData(form);
      const out = await api('/api/auth/paste', {
        method: 'POST',
        body: JSON.stringify({ platformId: pid, label: fd.get('__label'), cookieString: fd.get('cookieString') }),
      });
      await refresh();
      S.modal = null;
      render();
      toast(out.ok ? t('auth.saved') : `Saved but missing key cookie ${out.keyCookie || ''}`, !out.ok);
    } else if (act === 'ai-form') {
      const fd = new FormData(form);
      syncComposerFromDom();
      const count = Math.max(1, Math.min(10, parseInt(fd.get('count'), 10) || 1));
      if ((S.composer.title || S.composer.body) && !confirm(t('ai.overwrite'))) return;
      const base = {
        topic: fd.get('topic'),
        tone: fd.get('tone'),
        length: Number(fd.get('length')) || 800,
        language: fd.get('language'),
        keywords: fd.get('keywords'),
        extra: fd.get('extra'),
        useKb: fd.get('useKb') !== null,
      };
      const last = Object.assign({ count: String(count) }, base);
      S.aiGen = { loading: true, progress: 1, total: count, last };
      render();
      const titles = [];
      const errors = [];
      let ok = 0;
      let lastUsed = [];
      for (let i = 0; i < count; i++) {
        if (i > 0) {
          S.aiGen = { loading: true, progress: i + 1, total: count, last };
          render();
        }
        const extraParts = [base.extra].filter(Boolean);
        if (count > 1) extraParts.push(`这是同一主题下的第 ${i + 1} 篇，请选择与之前不同的切入角度、结构和标题，避免内容重复。`);
        if (titles.length) extraParts.push(`不要与以下已有标题重复：${titles.join('；')}`);
        try {
          const out = await api('/api/ai/generate', {
            method: 'POST',
            body: JSON.stringify(Object.assign({}, base, { extra: extraParts.join(' ') })),
          });
          // 自动导入文章库：每生成一篇都新建一条文章记录
          const saved = await api('/api/posts', {
            method: 'POST',
            body: JSON.stringify({
              title: out.title || '',
              body: out.body || '',
              format: 'markdown',
              tags: out.tags || [],
              coverImage: '',
              canonicalUrl: '',
              draft: true,
              source: 'ai',
            }),
          });
          titles.push(out.title || '');
          lastUsed = out.usedKb || [];
          ok++;
          S.composer = {
            id: saved.id,
            title: out.title || '',
            body: out.body || '',
            format: 'markdown',
            tags: (out.tags || []).join(', '),
            coverImage: '',
            canonicalUrl: '',
            draft: true,
          };
        } catch (err) {
          errors.push(err.message);
        }
      }
      S.aiGen = { loading: false, last };
      S.modal = null;
      S.view = 'composer';
      await refresh();
      if (ok) {
        const used = lastUsed.length ? ' · ' + t('ai.kbUsed').replace('{names}', lastUsed.map((x) => x.name).join('、')) : '';
        if (errors.length) toast(t('ai.donePartial').replace('{ok}', ok).replace('{fail}', errors.length).replace('{m}', errors[0]), true);
        else toast((count > 1 ? t('ai.doneN').replace('{n}', ok) : t('ai.done')) + used);
      } else {
        render();
        throw new Error(errors[0] || 'AI 生成失败');
      }
    }
  } catch (err) {
    toast(err.message, true);
  }
});

document.addEventListener('input', (e) => {
  if (e.target.id === 'f-body') {
    const n = e.target.value.length;
    const el = $('#count');
    if (el) el.textContent = n + ' chars';
  }
  if (e.target.closest('#view') && S.view === 'composer') syncComposerFromDom();
});

boot().catch((e) => {
  document.body.innerHTML = `<div style="padding:40px;font-family:monospace;color:#ff9b9b">启动失败: ${esc(e.message)}<br><br>请确认服务已运行: node server/index.js</div>`;
});
