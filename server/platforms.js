'use strict';
/**
 * Platform registry.
 *
 * authType:
 *   'token'   -> user pastes an official API credential (OAuth token / API key / app password).
 *   'session' -> user logs in once; we capture the cookie jar and reuse it.
 *
 * publish.mode:
 *   'api'     -> adapters/api.js performs a real HTTP publish.
 *   'browser' -> adapters/browser.js drives the real web composer with Playwright.
 *
 * Adding a platform = adding one object here (+ an adapter function when mode === 'api').
 */

const PLATFORMS = [
  {
    id: 'x',
    name: 'X (Twitter)',
    group: 'social',
    color: '#111111',
    authType: 'session',
    loginUrl: 'https://x.com/i/flow/login',
    homeUrl: 'https://x.com/home',
    detect: { selector: '[data-testid="SideNav_AccountSwitcher_Button"]', cookie: 'auth_token' },
    limits: { chars: 25000, images: 4 },
    publish: {
      mode: 'browser',
      composeUrl: 'https://x.com/compose/post',
      selectors: {
        body: '[data-testid="tweetTextarea_0"]',
        publishButton: '[data-testid="tweetButton"]',
      },
    },
    hint: '内嵌浏览器登录后自动抓取 auth_token。>280 字符需要 X Premium，否则请把正文控制在 280 字内或拆成串推。',
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    group: 'social',
    color: '#0A66C2',
    authType: 'token',
    fields: [
      { key: 'accessToken', label: 'Access Token', type: 'password', hint: 'OAuth 2.0 token，scope 需含 w_member_social' },
      { key: 'authorUrn', label: 'Author URN', type: 'text', hint: 'urn:li:person:xxxx 或 urn:li:organization:xxxx' },
    ],
    limits: { chars: 3000, images: 20 },
    publish: { mode: 'api' },
    hint: '走官方 /v2/ugcPosts 接口；token 有效期 60 天，过期后重新授权即可。',
  },
  {
    id: 'facebook',
    name: 'Facebook Page',
    group: 'social',
    color: '#1877F2',
    authType: 'token',
    fields: [
      { key: 'pageId', label: 'Page ID', type: 'text' },
      { key: 'accessToken', label: 'Page Access Token', type: 'password' },
    ],
    limits: { chars: 63206, images: 10 },
    publish: { mode: 'api' },
    hint: '用 Page Access Token（不是个人 token），发布的是主页动态。',
  },
  {
    id: 'threads',
    name: 'Threads',
    group: 'social',
    color: '#000000',
    authType: 'token',
    fields: [
      { key: 'userId', label: 'Threads User ID', type: 'text' },
      { key: 'accessToken', label: 'Access Token', type: 'password' },
    ],
    limits: { chars: 500, images: 10 },
    publish: { mode: 'api' },
    hint: '两步发布（create container → publish），同一账号发文有频率限制。',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    group: 'social',
    color: '#E4405F',
    authType: 'session',
    loginUrl: 'https://www.instagram.com/accounts/login/',
    homeUrl: 'https://www.instagram.com/',
    detect: { selector: 'svg[aria-label="Home"], a[href="/direct/inbox/"]', cookie: 'sessionid' },
    limits: { chars: 2200, images: 10 },
    publish: { mode: 'browser', composeUrl: 'https://www.instagram.com/' },
    hint: 'IG 没有面向个人的发帖 API（需商业账号 + 图片公网 URL）。默认走浏览器自动化，请控制频率。',
  },
  {
    id: 'pinterest',
    name: 'Pinterest',
    group: 'social',
    color: '#E60023',
    authType: 'token',
    fields: [
      { key: 'accessToken', label: 'Access Token', type: 'password' },
      { key: 'boardId', label: 'Board ID', type: 'text' },
    ],
    limits: { chars: 500, images: 1 },
    publish: { mode: 'api' },
    requiresImage: true,
    hint: 'Pin 必须有图片，封面图请填公网可访问的 URL。',
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    group: 'video',
    color: '#000000',
    authType: 'session',
    loginUrl: 'https://www.tiktok.com/login',
    homeUrl: 'https://www.tiktok.com/upload',
    detect: { selector: '[data-e2e="upload-btn"], [data-e2e="profile-icon"]', cookie: 'sessionid' },
    limits: { chars: 2200, images: 0 },
    publish: { mode: 'browser', composeUrl: 'https://www.tiktok.com/tiktokstudio/upload' },
    hint: '视频发布请走浏览器自动化（上传本地视频 + 填标题/话题）。',
  },
  {
    id: 'youtube',
    name: 'YouTube',
    group: 'video',
    color: '#FF0000',
    authType: 'session',
    loginUrl: 'https://accounts.google.com/ServiceLogin?service=youtube',
    homeUrl: 'https://studio.youtube.com',
    detect: { selector: 'ytcp-button#create-icon, #avatar-btn', cookie: 'SID' },
    limits: { chars: 5000, images: 0 },
    publish: { mode: 'browser', composeUrl: 'https://studio.youtube.com' },
    hint: '上传流程较长（选文件 → 填标题描述 → 可见性），建议作为半自动：脚本填好，人工点发布。',
  },
  {
    id: 'reddit',
    name: 'Reddit',
    group: 'forum',
    color: '#FF4500',
    authType: 'token',
    fields: [
      { key: 'clientId', label: 'Client ID', type: 'text' },
      { key: 'clientSecret', label: 'Client Secret', type: 'password' },
      { key: 'username', label: 'Username', type: 'text' },
      { key: 'password', label: 'Password', type: 'password' },
      { key: 'subreddit', label: 'Default Subreddit', type: 'text', hint: '不含 r/ 前缀' },
    ],
    limits: { chars: 40000, images: 20 },
    publish: { mode: 'api' },
    hint: '在 reddit.com/prefs/apps 建一个 "script" 类型应用，用 password 模式换 token。',
  },
  {
    id: 'tumblr',
    name: 'Tumblr',
    group: 'blog',
    color: '#36465D',
    authType: 'session',
    loginUrl: 'https://www.tumblr.com/login',
    homeUrl: 'https://www.tumblr.com/dashboard',
    detect: { selector: '[aria-label="Account"], .identity', cookie: 'tumblr-cookie' },
    limits: { chars: 4000, images: 10 },
    publish: { mode: 'browser', composeUrl: 'https://www.tumblr.com/new/text' },
    hint: '文本贴 + 标签，浏览器自动化发布。',
  },
  {
    id: 'medium',
    name: 'Medium',
    group: 'blog',
    color: '#000000',
    authType: 'session',
    loginUrl: 'https://medium.com/m/signin',
    homeUrl: 'https://medium.com/',
    detect: { selector: '[data-testid="headerWriteButton"], [aria-label="Profile"]', cookie: 'sid' },
    limits: { chars: 100000, images: 30 },
    publish: { mode: 'browser', composeUrl: 'https://medium.com/new-story' },
    hint: 'Medium 已下线个人 Integration Token，只能走登录态 + 编辑器自动化。',
  },
  {
    id: 'substack',
    name: 'Substack',
    group: 'blog',
    color: '#FF6719',
    authType: 'session',
    loginUrl: 'https://substack.com/sign-in',
    homeUrl: 'https://substack.com/home',
    detect: { selector: '[data-testid="publish-button"], a[href*="/publish"]', cookie: 'substack.sid' },
    limits: { chars: 200000, images: 30 },
    publish: { mode: 'browser', composeUrl: 'https://substack.com/publish/post' },
    hint: '草稿模式更稳：自动填好标题正文后，人工确认 send。',
  },
  {
    id: 'wordpress',
    name: 'WordPress',
    group: 'cms',
    color: '#21759B',
    authType: 'token',
    fields: [
      { key: 'siteUrl', label: 'Site URL', type: 'text', hint: 'https://example.com（不带 /wp-json）' },
      { key: 'username', label: 'Username', type: 'text' },
      { key: 'appPassword', label: 'Application Password', type: 'password', hint: '后台 用户 → 应用程序密码 生成' },
    ],
    limits: { chars: 500000, images: 50 },
    publish: { mode: 'api' },
    hint: '官方 REST API，支持草稿/发布、标签、特色图，最稳的一条链路。',
  },
  {
    id: 'ghost',
    name: 'Ghost',
    group: 'cms',
    color: '#15171A',
    authType: 'token',
    fields: [
      { key: 'adminUrl', label: 'Admin URL', type: 'text', hint: 'https://yourblog.com' },
      { key: 'adminApiKey', label: 'Admin API Key', type: 'password', hint: '格式 id:secret' },
    ],
    limits: { chars: 500000, images: 50 },
    publish: { mode: 'api' },
    hint: '用 Admin API Key 现场签 JWT，支持 HTML 或 mobiledoc。',
  },
  {
    id: 'blogger',
    name: 'Blogger',
    group: 'cms',
    color: '#FF5722',
    authType: 'token',
    fields: [
      { key: 'accessToken', label: 'OAuth Access Token', type: 'password' },
      { key: 'blogId', label: 'Blog ID', type: 'text' },
    ],
    limits: { chars: 500000, images: 50 },
    publish: { mode: 'api' },
    hint: 'Google OAuth token 1 小时过期，建议接入 refresh token 流程（authType 可扩展）。',
  },
  {
    id: 'devto',
    name: 'Dev.to',
    group: 'dev',
    color: '#0A0A0A',
    authType: 'token',
    fields: [{ key: 'apiKey', label: 'API Key', type: 'password', hint: 'Settings → Extensions → DEV API Keys' }],
    limits: { chars: 100000, images: 30 },
    publish: { mode: 'api' },
    hint: 'Forem API，Markdown 直发，支持 tags 与 canonical_url。',
  },
  {
    id: 'hashnode',
    name: 'Hashnode',
    group: 'dev',
    color: '#2962FF',
    authType: 'token',
    fields: [
      { key: 'token', label: 'Personal Access Token', type: 'password' },
      { key: 'publicationId', label: 'Publication ID', type: 'text' },
    ],
    limits: { chars: 100000, images: 30 },
    publish: { mode: 'api' },
    hint: 'GraphQL publishPost mutation，Markdown 直发。',
  },
];

const byId = new Map(PLATFORMS.map((p) => [p.id, p]));

function list() {
  // never leak secrets-related internals; registry is static config
  return PLATFORMS.map((p) => ({
    id: p.id,
    name: p.name,
    group: p.group,
    color: p.color,
    authType: p.authType,
    fields: p.fields || [],
    loginUrl: p.loginUrl || null,
    detect: p.detect || null,
    limits: p.limits,
    publishMode: p.publish.mode,
    requiresImage: !!p.requiresImage,
    hint: p.hint,
  }));
}

function get(id) {
  return byId.get(id) || null;
}

module.exports = { list, get, PLATFORMS };
