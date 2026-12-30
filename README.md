# CrossPost Studio

海外多平台「账号授权 + 一键发布」工作台。定位与原本的 `auth helper（授权助手）` 一致，但把国内平台换成了海外平台：
**X / LinkedIn / Facebook Page / Threads / Instagram / Pinterest / TikTok / YouTube / Reddit / Tumblr / Medium / Substack / WordPress / Ghost / Blogger / Dev.to / Hashnode**（共 17 个，可扩展）。

零依赖即可运行（只用 Node 内置模块），Electron + Playwright 为可选增强。

---

## 1. 快速开始

```bash
cd crosspost-studio
node server/index.js          # 或 npm start
# 打开 http://127.0.0.1:8787
```

- **网页模式**：直接跑上面这条命令，浏览器打开就能用（授权支持「粘贴 Cookie」）。
- **桌面模式**（推荐，和原版一样是本地桌面软件）：

```bash
npm install                   # 装 electron / electron-builder / playwright
npm run desktop               # 启动 Electron 窗口
npm run dist                  # 打包 Windows 安装包（NSIS）
```

- **浏览器自动抓 Cookie**（可选，网页模式用）：

```bash
npm i playwright
npx playwright install chromium
```

装好后「账号授权 → 浏览器自动抓取」会弹出真实 Chromium，你手动登录，脚本检测到登录标记后自动把 Cookie 存下来。

> 桌面模式不依赖 Playwright：Electron 自己开一个带独立分区的登录窗口，登录完成后用 `session.cookies` 抓取，逻辑见 `electron/main.js` 的 `auth:open`。

### 1.1 一键启动（Windows 桌面快捷方式）

本机已在桌面创建 **`CrossPost Studio.lnk`**，双击即可启动桌面版，无需再开终端敲命令。快捷方式等价于：

| 项 | 值 |
| --- | --- |
| 目标 | `crosspost-studio\node_modules\electron\dist\electron.exe` |
| 参数 | `.` |
| 起始位置 | `crosspost-studio` |
| 图标 | `electron.exe,0`（Electron 默认图标） |

等价命令（新机器手动创建时参考）：

```powershell
$ws = New-Object -ComObject WScript.Shell
$sc = $ws.CreateShortcut("$env:USERPROFILE\Desktop\CrossPost Studio.lnk")
$sc.TargetPath   = "C:\Users\LZL\Desktop\CrossPost Studio\crosspost-studio\node_modules\electron\dist\electron.exe"
$sc.Arguments    = "."
$sc.WorkingDirectory = "C:\Users\LZL\Desktop\CrossPost Studio\crosspost-studio"
$sc.IconLocation = "$($sc.TargetPath),0"
$sc.Save()
```

使用注意：

- **同一时间只开一个实例**：桌面版已占用 `127.0.0.1:8787`，再开第二个会报 `EADDRINUSE`。要换用命令行版前先关掉窗口。
- **访问海外平台需先开代理**（如 Clash Verge，系统代理 `127.0.0.1:7897`），否则内嵌登录窗会白屏、自动发布也会卡在加载。
- 快捷方式指向 `node_modules\electron\dist\electron.exe`，重装依赖删掉 `node_modules` 后快捷方式会失效，需要重建。

---

## 2. 两种授权方式（对应原软件的「授权」逻辑）

| 方式 | 适用平台 | 怎么工作 |
| --- | --- | --- |
| **API Token** | WordPress、Ghost、Blogger、Dev.to、Hashnode、LinkedIn、Facebook、Threads、Pinterest、Reddit | 填官方凭据，发布走官方 REST / GraphQL 接口，最稳定 |
| **登录态 Cookie** | X、Instagram、TikTok、YouTube、Medium、Substack、Tumblr | 内嵌登录窗口 → 轮询 DOM 里的登录标记（如 X 的 `[data-testid="SideNav_AccountSwitcher_Button"]`）→ 导出 cookie jar → 复用 cookie 打开发布器 |

**每个平台的登录标记、编辑器选择器都写在 `server/platforms.js` 里**（`detect` / `publish.selectors`）。
平台改版导致失效时，只改这个文件，不用碰代码逻辑 —— 这是原版把脚本一个平台一个 js 拆开的等价设计，但更集中。

---

## 3. 目录结构

```
crosspost-studio/
├─ server/
│  ├─ index.js            # 本地 HTTP 服务 + REST API + 静态资源（零依赖）
│  ├─ store.js            # JSON 存储 + AES-256-GCM 加密（密钥在 data/.secret）
│  ├─ platforms.js        # 平台注册表：授权方式 / 登录检测 / 选择器 / 长度限制
│  ├─ queue.js            # 串行任务队列、失败重试、日志、账号状态回写
│  ├─ kb.js               # 知识库：文件文本提取与素材相关度检索
│  ├─ autopilot.js        # 自动发布调度器：定时从文章库选文（或 AI 生成）并排入发布队列 + 去重
│  └─ adapters/
│     ├─ api.js           # 各平台官方 API 发布实现（含 Markdown→HTML）
│     ├─ browser.js       # Playwright：抓 Cookie / 驱动网页编辑器发布
│     └─ ai.js            # AI 文章生成（OpenAI 兼容接口）
├─ public/                # 前端（原生 JS，无构建步骤）：仪表盘/授权/创作/任务/设置
├─ electron/              # 桌面壳：拉起本地服务 + 原生授权窗口
└─ data/                  # 运行时生成：db.json、.secret、sessions/（勿提交）
```

## 4. 数据与安全

- 所有 Cookie / Token 落盘前用 **AES-256-GCM** 加密，密钥 `data/.secret`（0600），复制 `db.json` 到别的机器解不开。
- 服务默认只监听 `127.0.0.1`，不对外暴露端口。
- 不要把 `data/` 提交到 Git（`.gitignore` 已排除）。

## 5. 发布流程与失败处理

1. 创作页保存文章 → `POST /api/posts`
2. 勾选目标 → `POST /api/publish` 生成每个账号一条 job
3. 队列串行执行（每条之间 1.2s 间隔），失败自动重试 1 次
4. `401 / 403` 会直接把账号标记为「过期/失效」，提示重新授权
5. 任务日志逐行留存，UI 点行展开
6. 日志清理：任务页每行有「删除」按钮（`DELETE /api/jobs/:id`），右上角「清空日志」（`DELETE /api/jobs`）会删除所有已结束任务，排队中/发布中的任务保留且不可删除（接口返回 409）

「设置 → 演练模式」开启后，浏览器型平台只把内容填进编辑器、不点最终发布，用来验证选择器。

**浏览器自动发布的覆盖范围**：目前仅 **X (Twitter)** 在 `platforms.js` 里配置了 `publish.selectors`（正文 `[data-testid="tweetTextarea_0"]`、发送按钮 `[data-testid="tweetButton"]`）。其余浏览器模式平台（Instagram / TikTok / YouTube / Tumblr / Medium / Substack）尚未配置选择器，触发时会明确报「该平台尚未配置发布选择器」，不会假装成功。

## 6. AI 文章生成

创作页右上角「✦ AI 生成文章」：填主题、写作风格、关键词、目标字数、语言、**生成篇数（数字输入框，1–50 任意填）**、补充要求 → 生成后自动填回标题 / 正文（Markdown）/ 标签，并自动存入「文章库」。

- 批量生成：篇数大于 1 时按顺序逐篇生成，弹窗显示「第 i / n 篇」进度；每篇会追加「换个切入角度、不重复标题、不与已生成标题重复」的要求，每成功一篇立即存入文章库；全部完成后编辑器显示最后一篇，toast 汇总「已生成 n 篇并存入文章库」；中途某篇失败会继续生成其余篇，最后提示「成功 x 篇，失败 y 篇」
- 弹窗会记住上次填写的主题、风格、字数、篇数、语言、关键词等，再次打开直接回填

- 接口：`POST /api/ai/generate`，服务端调用任意兼容 OpenAI Chat Completions 的接口（`server/adapters/ai.js`，只用 Node 内置 `fetch`，无额外依赖）
- 配置：设置页「AI 文章生成」填 Base URL / 模型 / API Key（`POST /api/settings/ai`）。例：DeepSeek `https://api.deepseek.com/v1` + `deepseek-chat`；OpenAI `https://api.openai.com/v1` + `gpt-4o-mini`
- 安全：API Key 用本机密钥 AES-256-GCM 加密存为 `settings.ai.apiKeyEnc`，`GET /api/settings` 只返回 `configured / baseUrl / model`，不返回 key；保存时 key 留空表示不修改旧值
- 生成的正文固定为 Markdown；编辑器已有内容时会先确认是否覆盖
- 兼容推理模型（如 deepseek-flash / deepseek-reasoner）：按目标字数自动设置 max_tokens（4096–16384）为思考过程预留额度；若思考过程仍耗尽额度导致正文为空，会自动关闭思考模式（`thinking: {type:'disabled'}`）重试一次
- 未配置时会跳转设置页并提示；上游报错或超时（120 秒）以 toast 显示状态码与信息
- 若使用 OpenAI 等海外接口，Node 进程需能直连或走代理（可开 Clash TUN 模式，或在 Base URL 填可直连的中转地址；DeepSeek 国内可直连）

## 7. 知识库（AI 写作素材）

「知识库」页可批量导入素材文件，生成文章时自动检索相关片段交给 AI 引用。

- 支持格式：`.txt / .md / .markdown / .csv / .tsv / .json / .html / .htm / .docx / .pptx`（docx 与 pptx 均用内置 zlib 解析 ZIP，无需第三方库）；单个文件 ≤ 200MB，单篇最多保留 2 万字（超出截断并标记）；上传走原始二进制（`POST /api/kb/import?filename=xxx`，`Content-Type: application/octet-stream`），避免大文件 base64 膨胀
- PPTX 解析：按页顺序读取 `ppt/slides/slideN.xml` 中所有 `<a:t>` 文字（含文本框、表格、SmartArt 文字），输出「【第 N 页】…」分段，并附带对应页的演讲者备注；旧版二进制 `.ppt` 不支持，需先另存为 `.pptx`
- 接口：`GET /api/kb`、`POST /api/kb/import`（支持原始二进制 `?filename=xxx`，也兼容 `{ filename, base64 }`）、`DELETE /api/kb/:id`
- 存储：提取后的纯文本存于 `db.json` 的 `knowledge` 数组；列表接口只返回 120 字预览，不下发全文
- 检索：`server/kb.js` 的 `buildContext` 按「主题 + 关键词 + 补充要求」与素材做中文二元组 / 英文单词匹配打分，取最相关的至多 3 篇（无命中时退化用最近导入的 1 篇），拼接上下文上限 6000 字符
- AI 生成弹窗有「使用知识库素材」勾选项（默认勾选）；生成结果 toast 会显示实际引用的素材文件名（接口返回 `usedKb`）
- 不支持 PDF / Excel / 旧版 .ppt（需要额外依赖或二进制解析），导入时会给出明确报错不落库

## 8. 文章库

「文章库」页集中管理所有文章，供后续选择账号发布。

- **自动入库**：每次「✦ AI 生成文章」成功后，自动新建一条文章记录（`source: 'ai'`，含标题、Markdown 正文、标签）存入 `db.json` 的 `posts`；多次生成会累积成多篇，互不覆盖。手动「保存草稿」同样入库
- **编辑 / 发布**：点某篇文章的「编辑 / 发布」会载入创作页，勾选目标账号后点「立即发布」走原有发布队列；创作页右上角也有「文章库 →」入口
- **删除**：`DELETE /api/posts/:id`（不影响已发布到平台的内容）
- 列表展示标题、正文摘要、标签、字数、来源（AI 生成 / 手动）、更新时间
- 接口：`GET /api/posts`、`POST /api/posts`（`source` 可选 `ai` / `manual`）、`DELETE /api/posts/:id`

## 9. AI 自动发布（定时 / 定量 / 选平台 / 去重）

「AI 自动发布」页可创建自动发布计划：按时间自动把**文章库**里的文章发布到所选平台（默认模式），也支持让 AI 现场生成新文章再发布（可选模式）。

- **文章来源**：
  - **从文章库发布（默认）**：定时从文章库挑选文章发布；可在弹窗里指定某几篇，不勾选则自动挑选整个文章库里未发布的文章（按创建时间从旧到新）。不需要 AI 接口
  - **AI 现场生成并发布（可选）**：按选题让 AI 写文章并自动存入文章库后再发布
- **定时**：支持「每天 HH:MM」「每隔 N 小时（最少 0.25 小时）」「一次性指定时间」三种方式；服务端每 15 秒检查一次到期计划（需保持 CrossPost Studio 运行）
- **定量**：每次发布（或生成）N 篇（1–20）；文章库模式下即每次最多挑选 N 篇可发布文章
- **选平台**：勾选任意已授权账号，同一篇文章会分别排入每个所选账号的发布队列（与手动发布共用串行队列，失败重试与日志一致）
- **去重**：
  - 文章库模式：已成功发布到某个账号的文章不会再发到该账号，正在队列中的也会跳过；候选文章都发过则本次提示「没有可发布的文章」
  - 生成模式：新文章标题/正文与文章库已有文章比对，重复则让 AI 换角度重写（最多 3 次），仍重复就跳过并计入「跳过重复」
  - 发布记录：真实发布成功后写入文章记录的 `publishedTo`（账号 + 链接 + 时间），演练模式不算已发布
- **运行记录**：每张计划卡片显示启用状态、文章来源、下次运行时间、上次运行结果（发布篇数 / 排队任务数 / 跳过重复数）与失败原因；排队后的进度在「发布任务」页查看
- **操作**：立即运行（不等到定时）、启用/停用、编辑、删除；运行中不可编辑或删除
- 接口：`GET /api/autos`、`POST /api/autos`（新增/更新，带 `id` 即更新）、`POST /api/autos/:id/run`（立即运行）、`DELETE /api/autos/:id`
- 代码：调度与生成/去重逻辑在 `server/autopilot.js`，计划持久化在 `db.json` 的 `autos` 数组
## 10. 各平台凭据获取速查

| 平台 | 位置 |
| --- | --- |
| WordPress | 后台 用户 → 应用程序密码（用户名 + App Password，走 `/wp-json/wp/v2/posts`） |
| Ghost | Settings → Integrations → Add custom integration（`id:secret`，现场签 JWT） |
| Dev.to | Settings → Extensions → DEV API Keys |
| Hashnode | Account Settings → Developer → Personal Access Token + Publication ID |
| LinkedIn | Developer App → OAuth 2.0（scope `w_member_social`），author = `urn:li:person:...` |
| Facebook | Graph API Explorer 取 **Page** Access Token + Page ID |
| Threads | Threads API（user id + long-lived token） |
| Pinterest | Developer App token + Board ID（Pin 必须有公网图片） |
| Reddit | reddit.com/prefs/apps 建 `script` 应用（client id/secret + 账号密码 + 子版块） |
| Blogger | Google OAuth token（1 小时过期）+ Blog ID |
| X / Medium / Substack / Tumblr / IG / TikTok / YouTube | 无需凭据，用登录态授权 |

## 11. 扩展一个新平台

1. `server/platforms.js` 里加一个对象：
   - 有官方 API：`authType:'token'` + `fields` + `publish:{mode:'api'}`
   - 只有网页：`authType:'session'` + `loginUrl` + `detect` + `publish:{mode:'browser', composeUrl, selectors}`
2. 若走 API：在 `server/adapters/api.js` 加同名函数 `async ({secret, post, log}) => ({id, url})`。
3. 重启服务即可，前端自动出现新平台卡片。

## 12. 常见问题（FAQ）

| 现象 | 原因 / 解决 |
| --- | --- |
| 双击启动就报 `Electron failed to install correctly` | `node_modules\electron` 里缺少 `dist\` 和 `path.txt`，二进制未下载成功。用国内镜像补装：`$env:ELECTRON_MIRROR='https://npmmirror.com/mirrors/electron/'; node node_modules\electron\install.js` |
| 点「打开登录窗口 · Desktop」没反应、或弹窗白屏 | 先确认代理已开启且能访问目标站（`curl.exe -s -o NUL -m 8 -x http://127.0.0.1:7897 -w "%{http_code}" https://x.com` 返回 200）。授权窗是 Electron 原生窗口，走系统代理 |
| 授权弹窗里按钮/标签点了没反应 | 历史 bug：`.modal` 上写了 `onclick="event.stopPropagation()"` 把点击吞了，已在 `public/app.js` 移除 |
| 发布报 `cookies[0].sameSite: expected one of (Strict\|Lax\|None)` | 历史 bug：Electron 的 `no_restriction`/`unspecified` 与 Playwright 不兼容，已在 `normalizeCookie` 中做映射 |
| 发布报 `已在运行的浏览器会话中打开` / profile 被占用 | 上次失败的浏览器进程没关闭。结束残留进程（`Get-Process chrome -ErrorAction SilentlyContinue \| Stop-Process -Force`）后重试；新代码已用 `try/finally` 自动关闭 |
| 命令行启动报 `EADDRINUSE 127.0.0.1:8787` | 桌面版已在运行占用了端口。直接使用已开的窗口，或先关掉再跑 `node server/index.js`，也可换端口 `$env:PORT=8790; node server/index.js` |
| Google / YouTube 在内嵌窗登录被拒（"浏览器不安全"） | Google 限制内嵌 WebView 登录。这类平台改用「粘贴 Cookie」或网页模式的 Playwright 抓取 |

## 13. 合规提醒

优先用官方 API；Cookie 自动化请遵守各平台服务条款、控制频率、只发布自己有权发布的内容。原版的「AI 模型授权（抓国内大模型 cookie 免费用）」这类能力**没有**移植 —— 那属于绕过付费/授权体系，不在这个工具范围内。
