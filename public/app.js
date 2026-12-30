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
    'nav.auto': 'AI 自动发布',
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
    'auto.title': 'AI 自动发布',
    'auto.sub': '按计划自动从文章库挑选文章发布到所选平台：可定时、可定量、可选平台、自动去重；也可以让 AI 现场生成新文章再发布。',
    'auto.source': '文章来源',
    'auto.src.library': '从文章库发布（定时定量发文章库里的文章）',
    'auto.src.generate': 'AI 现场生成并发布（生成后自动写入文章库）',
    'auto.srcBadge.lib': '文章库',
    'auto.srcBadge.gen': 'AI 生成',
    'auto.pickPosts': '指定文章（不勾选则自动从整个文章库挑选未发布的，按创建时间从旧到新）',
    'auto.pickPostsHint': '留空 = 自动挑选；勾选后只发这几篇。已发布过的会被去重跳过。',
    'auto.postsEmpty': '文章库为空，请先在「内容创作」写文章或生成文章。',
    'auto.pickN': '已指定 {n} 篇',
    'auto.autoPick': '自动从文章库挑选',
    'auto.needAiGen': '当前有「AI 生成」类型的计划，但还没有配置 AI 接口；请到「设置」填写，或把文章来源改为「从文章库发布」。',
    'auto.progressSelecting': '正在从文章库挑选文章…',
    'auto.countLib': '每次发布篇数',
    'auto.summaryLib': '发布 {p} 篇 · 排队发布 {q} 个任务 · 跳过重复 {s} 个',
    'auto.new': '+ 新建自动发布',
    'auto.empty': '还没有自动发布计划，点右上角「新建自动发布」创建第一个。',
    'auto.needAi': '还没有配置 AI 接口，自动发布无法生成文章；请先到「设置」填写 Base URL、模型和 API Key。',
    'auto.newTitle': '新建自动发布计划',
    'auto.editTitle': '编辑自动发布计划',
    'auto.name': '计划名称',
    'auto.topics': '选题列表（每行一个）',
    'auto.topicsHint': '每次运行按顺序轮换一个选题；同一批多篇会自动要求不同角度，避免重复。',
    'auto.topicsPh': '例如：\n独立站如何挑选第一批海外流量渠道\nTikTok 短视频带货选品思路',
    'auto.count': '每次生成并发布篇数',
    'auto.sched': '执行时间',
    'auto.schedType': '定时方式',
    'auto.sched.daily': '每天 {time}',
    'auto.sched.interval': '每 {h} 小时',
    'auto.sched.once': '一次性 {time}',
    'auto.time': '每天执行时间（HH:MM）',
    'auto.intervalHours': '间隔小时（最少 0.25）',
    'auto.runAt': '执行时间',
    'auto.targets': '发布平台 / 账号',
    'auto.targetsEmpty': '还没有已授权账号，请先到「账号授权」连接平台。',
    'auto.dedupe': '去重发布：生成时不与文章库已有文章重复；已成功发布过该文章的账号不再重复发（文章库模式同样生效）',
    'auto.enabled': '保存后启用此计划',
    'auto.save': '保存计划',
    'auto.saved': '自动发布计划已保存',
    'auto.deleted': '计划已删除',
    'auto.delConfirm': '删除这个自动发布计划？（已生成的文章和已排队的任务不受影响）',
    'auto.run': '立即运行',
    'auto.started': '已开始运行，AI 正在生成文章…',
    'auto.toggleOn': '启用',
    'auto.toggleOff': '停用',
    'auto.enabledOn': '已启用',
    'auto.enabledOff': '已停用',
    'auto.running': '运行中',
    'auto.nextRun': '下次运行',
    'auto.lastRun': '上次运行',
    'auto.never': '尚未运行',
    'auto.summary': '生成 {g} 篇 · 排队发布 {q} 个任务 · 跳过重复 {s} 个',
    'auto.perRun': '每次 {n} 篇',
    'auto.accountsN': '{n} 个账号',
    'auto.progressWriting': '正在写作：第 {i} / {n} 篇…',
    'auto.progressPublishing': '正在排入发布队列…',
    'auto.dedupeOn': '去重开',
    'auto.dedupeOff': '去重关',
    'kb.title': '知识库',
    'kb.sub': '导入产品资料、过往文章、FAQ 等文件，AI 写作时会自动挑选相关素材引用。',
    'kb.import': '＋ 导入文件',
    'kb.importing': '正在解析导入…',
    'kb.drop': '支持 .txt / .md / .csv / .json / .html / .docx / .pptx；单个文件 ≤ 200MB，单篇最多保留 2 万字；可一次选择多个文件。',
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
    'nav.auto': 'AI Auto-publish',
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
    'auto.title': 'AI auto-publish',
    'auto.sub': 'Automatic publishing from your article library on a schedule: timed, quantified, platform-selectable and deduplicated. AI can also generate new articles first.',
    'auto.source': 'Article source',
    'auto.src.library': 'Publish from article library (scheduled library publishing)',
    'auto.src.generate': 'Generate with AI then publish (saved to library)',
    'auto.srcBadge.lib': 'Library',
    'auto.srcBadge.gen': 'AI generated',
    'auto.pickPosts': 'Pick specific articles (leave unchecked to auto-pick unpublished ones from the whole library, oldest first)',
    'auto.pickPostsHint': 'Empty = auto pick; checked = only those articles. Already-published ones are skipped by dedupe.',
    'auto.postsEmpty': 'Library is empty. Write or generate articles in Composer first.',
    'auto.pickN': '{n} selected',
    'auto.autoPick': 'Auto pick from library',
    'auto.needAiGen': 'Some plans use "AI generate" source but AI API is not configured. Set it in Settings, or switch the source to article library.',
    'auto.progressSelecting': 'Picking articles from library...',
    'auto.countLib': 'Articles to publish per run',
    'auto.summaryLib': '{p} published · {q} jobs queued · {s} duplicates skipped',
    'auto.new': '+ New auto-publish',
    'auto.empty': 'No auto-publish plan yet. Click "New auto-publish" to create one.',
    'auto.needAi': 'AI API is not configured yet. Set Base URL, model and API key in Settings first.',
    'auto.newTitle': 'New auto-publish plan',
    'auto.editTitle': 'Edit auto-publish plan',
    'auto.name': 'Plan name',
    'auto.topics': 'Topics (one per line)',
    'auto.topicsHint': 'Topics rotate one per run; multiple articles in a run get different angles to avoid repetition.',
    'auto.topicsPh': 'e.g.\nHow to pick your first overseas traffic channel for a DTC store\nTikTok short-video product selection tips',
    'auto.count': 'Articles per run',
    'auto.sched': 'Schedule',
    'auto.schedType': 'Schedule type',
    'auto.sched.daily': 'Daily at {time}',
    'auto.sched.interval': 'Every {h} hour(s)',
    'auto.sched.once': 'Once at {time}',
    'auto.time': 'Daily time (HH:MM)',
    'auto.intervalHours': 'Interval in hours (min 0.25)',
    'auto.runAt': 'Run at',
    'auto.targets': 'Target platforms / accounts',
    'auto.targetsEmpty': 'No authorized account yet. Connect a platform in Accounts first.',
    'auto.dedupe': 'Deduplicate: skip articles already in the library when generating; never publish the same article to an account twice (also applies to library mode)',
    'auto.enabled': 'Enable this plan after saving',
    'auto.save': 'Save plan',
    'auto.saved': 'Auto-publish plan saved',
    'auto.deleted': 'Plan deleted',
    'auto.delConfirm': 'Delete this auto-publish plan? (Generated articles and queued jobs are kept)',
    'auto.run': 'Run now',
    'auto.started': 'Started - AI is writing articles...',
    'auto.toggleOn': 'Enable',
    'auto.toggleOff': 'Disable',
    'auto.enabledOn': 'Enabled',
    'auto.enabledOff': 'Disabled',
    'auto.running': 'Running',
    'auto.nextRun': 'Next run',
    'auto.lastRun': 'Last run',
    'auto.never': 'Never run yet',
    'auto.summary': '{g} generated · {q} jobs queued · {s} duplicates skipped',
    'auto.perRun': '{n} article(s) per run',
    'auto.accountsN': '{n} account(s)',
    'auto.progressWriting': 'Writing article {i} / {n}...',
    'auto.progressPublishing': 'Queueing publish jobs...',
    'auto.dedupeOn': 'Dedupe on',
    'auto.dedupeOff': 'Dedupe off',
    'kb.title': 'Knowledge base',
    'kb.sub': 'Import product docs, past articles, FAQs. AI automatically picks relevant material when writing.',
    'kb.import': '+ Import files',
    'kb.importing': 'Parsing...',
    'kb.drop': 'Supports .txt / .md / .csv / .json / .html / .docx / .pptx; max 200MB per file, up to 20k chars kept each; multi-select allowed.',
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
  autos: [],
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
  const [platforms, accounts, system, settings, jobs, kb, posts, autos] = await Promise.all([
    api('/api/platforms'),
    api('/api/accounts'),
    api('/api/system'),
    api('/api/settings'),
    api('/api/jobs'),
    api('/api/kb'),
    api('/api/posts'),
    api('/api/autos').catch(() => []),
  ]);
  S.platforms = platforms;
  S.accounts = accounts;
  S.system = system;
  S.settings = settings || {};
  S.jobs = jobs;
  S.kb = kb || [];
  S.posts = posts || [];
  S.autos = autos || [];
  S.lang = (settings && settings.lang) || 'zh';
  render();
  setInterval(pollJobs, 3000);
  setInterval(pollAuto, 4000);
}

async function refresh() {
  [S.accounts, S.jobs, S.settings, S.kb, S.posts, S.autos] = await Promise.all([
    api('/api/accounts'),
    api('/api/jobs'),
    api('/api/settings'),
    api('/api/kb'),
    api('/api/posts'),
    api('/api/autos').catch(() => S.autos || []),
  ]);
  render();
}

async function pollAuto() {
  if (S.view !== 'auto' && !S.autos.some((a) => a.running)) return;
  const autos = await api('/api/autos').catch(() => null);
  if (!autos) return;
  const changed = JSON.stringify(autos) !== JSON.stringify(S.autos);
  S.autos = autos;
  // 弹窗打开时不重绘，避免打断填写；只在列表页刷新
  if (changed && !S.modal && (S.view === 'auto' || S.view === 'jobs' || S.view === 'library')) render();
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
    ['auto', '↻', t('nav.auto')],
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
  if (S.view === 'auto') return viewAuto();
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

const pad2 = (n) => String(n).padStart(2, '0');
function fmtLocalTime(iso) {
  if (!iso) return '-';
  const d = new Date(iso);
  if (isNaN(d.getTime())) return String(iso);
  return `${pad2(d.getMonth() + 1)}-${pad2(d.getDate())} ${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
}
function toDatetimeLocal(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  if (isNaN(d.getTime())) return String(iso).slice(0, 16);
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}T${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
}
function autoScheduleText(p) {
  const s = p.schedule || {};
  if (s.type === 'interval') return t('auto.sched.interval').replace('{h}', s.intervalHours);
  if (s.type === 'once') return t('auto.sched.once').replace('{time}', fmtLocalTime(s.runAt));
  return t('auto.sched.daily').replace('{time}', s.time || '09:00');
}
function autoPill(p) {
  if (p.running) return `<span class="pill run">${esc(t('auto.running'))}</span>`;
  if (!p.enabled) return `<span class="pill q">${esc(t('auto.enabledOff'))}</span>`;
  return `<span class="pill ok">${esc(t('auto.enabledOn'))}</span>`;
}

function viewAuto() {
  const plans = S.autos || [];
  const aiOk = S.settings && S.settings.ai && S.settings.ai.configured;
  const needAi = plans.some((p) => p.source === 'generate');
  return `
    <div class="row" style="justify-content:space-between;align-items:flex-start">
      <div><h1>${esc(t('auto.title'))}</h1><p class="sub">${esc(t('auto.sub'))}</p></div>
      <button class="btn primary" data-act="auto-new">${esc(t('auto.new'))}</button>
    </div>
    ${!aiOk && needAi ? `<div class="card" style="margin-bottom:14px;color:#ffce6b">${esc(t('auto.needAiGen'))}</div>` : ''}
    ${plans.length
      ? plans.map((p) => {
          const isLib = p.source !== 'generate';
          const accs = (p.accountIds || []).map((id) => S.accounts.find((a) => a.id === id)).filter(Boolean);
          const topicLines = String(p.topics || '').split(/\r?\n/).map((x) => x.trim()).filter(Boolean);
          const sum = p.lastSummary;
          const progress = p.running && p.progress
            ? p.progress.phase === 'writing'
              ? t('auto.progressWriting').replace('{i}', p.progress.current || 1).replace('{n}', p.progress.total || p.count)
              : p.progress.phase === 'selecting'
              ? t('auto.progressSelecting')
              : t('auto.progressPublishing')
            : '';
          const pickCount = (p.postIds || []).length;
          const sumText = sum
            ? isLib
              ? t('auto.summaryLib').replace('{p}', sum.published || 0).replace('{q}', sum.jobsQueued || 0).replace('{s}', (sum.skippedDup || 0) + (sum.jobsSkipped || 0))
              : t('auto.summary').replace('{g}', sum.generated || 0).replace('{q}', sum.jobsQueued || 0).replace('{s}', (sum.skippedDup || 0) + (sum.jobsSkipped || 0))
            : '';
          return `<div class="card" style="margin-bottom:14px">
            <div class="row" style="justify-content:space-between;align-items:flex-start">
              <div>
                <div class="row" style="gap:8px"><b style="font-size:15px">${esc(p.name)}</b>${autoPill(p)}
                  <span class="pill ${isLib ? 'run' : 'q'}">${esc(isLib ? t('auto.srcBadge.lib') : t('auto.srcBadge.gen'))}</span>
                  <span class="pill q">${esc(autoScheduleText(p))}</span>
                  <span class="pill q">${esc(t('auto.perRun').replace('{n}', p.count))}</span>
                  <span class="pill ${p.dedupe !== false ? 'ok' : 'q'}">${esc(p.dedupe !== false ? t('auto.dedupeOn') : t('auto.dedupeOff'))}</span>
                </div>
                <div class="mono" style="margin-top:6px;opacity:.8">${isLib ? esc(pickCount ? t('auto.pickN').replace('{n}', pickCount) : t('auto.autoPick')) : esc(topicLines.slice(0, 2).join(' / ')) + (topicLines.length > 2 ? ` 等 ${topicLines.length} 个选题` : '')}</div>
                <div class="mono" style="margin-top:4px;opacity:.8">${esc(accs.map((a) => a.label).join('、') || '-')} · ${esc(t('auto.accountsN').replace('{n}', accs.length))}</div>
                ${progress ? `<div class="mono" style="margin-top:6px;color:#8dc2ff">${esc(progress)}</div>` : ''}
                ${p.lastRunAt ? `<div class="mono" style="margin-top:6px;opacity:.75">${esc(t('auto.lastRun'))}: ${esc(fmtLocalTime(p.lastRunAt))}${sum ? ' · ' + esc(sumText) : ''}</div>` : `<div class="mono" style="margin-top:6px;opacity:.6">${esc(t('auto.lastRun'))}: ${esc(t('auto.never'))}</div>`}
                ${p.lastError ? `<div class="mono" style="margin-top:4px;color:#ff9b9b">${esc(p.lastError)}</div>` : ''}
              </div>
              <div style="text-align:right;flex:none">
                <div class="mono" style="opacity:.7">${esc(t('auto.nextRun'))}</div>
                <div class="mono" style="margin:2px 0 10px">${p.enabled && p.nextRunAt ? esc(fmtLocalTime(p.nextRunAt)) : '-'}</div>
                <div class="row" style="justify-content:flex-end;gap:8px">
                  <button class="btn sm primary" data-act="auto-run" data-id="${esc(p.id)}" ${p.running ? 'disabled' : ''}>${esc(t('auto.run'))}</button>
                  <button class="btn sm" data-act="auto-toggle" data-id="${esc(p.id)}" ${p.running ? 'disabled' : ''}>${esc(p.enabled ? t('auto.toggleOff') : t('auto.toggleOn'))}</button>
                  <button class="btn sm" data-act="auto-edit" data-id="${esc(p.id)}" ${p.running ? 'disabled' : ''}>${esc(t('lib.edit'))}</button>
                  <button class="btn sm ghost" data-act="auto-del" data-id="${esc(p.id)}" ${p.running ? 'disabled' : ''}>${esc(t('lib.del'))}</button>
                </div>
              </div>
            </div>
          </div>`;
        }).join('')
      : `<div class="card"><div class="empty">${esc(t('auto.empty'))}</div></div>`}`;
}

function autoModal() {
  const d = (S.modal && S.modal.draft) || {};
  const isGen = d.source === 'generate';
  const s = d.schedule || { type: 'daily', time: '09:00', intervalHours: 6, runAt: '' };
  const st = s.type || 'daily';
  const tone = d.tone || 'professional';
  const length = String(d.length || 800);
  const lang = d.language || S.lang;
  const selected = new Set(d.accountIds || []);
  const picked = new Set(d.postIds || []);
  const disp = (k) => (st === k ? 'block' : 'none');
  return `<div class="mask" data-act="mask-close"><div class="modal" style="max-width:720px">
    <div class="row" style="justify-content:space-between"><h3>${esc(d.id ? t('auto.editTitle') : t('auto.newTitle'))}</h3><button type="button" class="btn sm ghost" data-act="close-modal">✕</button></div>
    <form data-act="auto-form" data-id="${esc(d.id || '')}">
      <label class="f"><span>${esc(t('auto.name'))}</span><input type="text" name="name" value="${esc(d.name || 'AI 自动发布')}" placeholder="AI 自动发布"></label>
      <label class="f"><span>${esc(t('auto.source'))}</span>
        <select name="source" data-act="auto-source">
          <option value="library" ${!isGen ? 'selected' : ''}>${esc(t('auto.src.library'))}</option>
          <option value="generate" ${isGen ? 'selected' : ''}>${esc(t('auto.src.generate'))}</option>
        </select>
      </label>
      <div class="src-fields" data-src="library" style="display:${isGen ? 'none' : 'block'}">
        <div class="f"><span style="display:block;font-size:12px;color:var(--muted);margin-bottom:5px">${esc(t('auto.pickPosts'))}</span>
          <div class="targets" style="max-height:170px">
            ${S.posts.length
              ? S.posts.map((p) => `<label class="target"><input type="checkbox" name="posts" value="${esc(p.id)}" ${picked.has(p.id) ? 'checked' : ''}><div style="flex:1;min-width:0"><div class="nm">${esc(p.title || t('lib.untitled'))}</div><div class="pl">${esc(t(p.source === 'ai' ? 'lib.src.ai' : 'lib.src.manual'))} · ${String((p.body || '').length)} 字</div></div></label>`).join('')
              : `<div class="empty">${esc(t('auto.postsEmpty'))}</div>`}
          </div>
          <em style="font-style:normal;color:#5c6579;font-size:11px;display:block;margin-top:5px">${esc(t('auto.pickPostsHint'))}</em>
        </div>
      </div>
      <div class="src-fields" data-src="generate" style="display:${isGen ? 'block' : 'none'}">
        <label class="f"><span>${esc(t('auto.topics'))} *</span><textarea name="topics" rows="3" ${isGen ? 'required' : ''} placeholder="${esc(t('auto.topicsPh'))}">${esc(d.topics || '')}</textarea><em>${esc(t('auto.topicsHint'))}</em></label>
        <div class="row" style="gap:14px;align-items:flex-start">
          <label class="f" style="flex:1"><span>${esc(t('ai.tone'))}</span><select name="tone">${['professional', 'casual', 'marketing', 'educational', 'story'].map((k) => `<option value="${k}" ${tone === k ? 'selected' : ''}>${esc(t('ai.tone.' + k))}</option>`).join('')}</select></label>
          <label class="f" style="width:120px"><span>${esc(t('ai.length'))}</span><select name="length">${['400', '800', '1200', '2000'].map((k) => `<option value="${k}" ${length === k ? 'selected' : ''}>${k}</option>`).join('')}</select></label>
          <label class="f" style="width:120px"><span>${esc(t('ai.lang'))}</span><select name="language"><option value="zh" ${lang === 'zh' ? 'selected' : ''}>${esc(t('ai.langZh'))}</option><option value="en" ${lang === 'en' ? 'selected' : ''}>${esc(t('ai.langEn'))}</option></select></label>
        </div>
        <label class="f"><span>${esc(t('ai.keywords'))}</span><input type="text" name="keywords" value="${esc(d.keywords || '')}" placeholder="SEO, Shopify, 跨境电商"></label>
        <label class="f"><span>${esc(t('ai.extra'))}</span><input type="text" name="extra" value="${esc(d.extra || '')}" placeholder="${esc(t('ai.extraPh'))}"></label>
        ${S.kb.length ? `<label class="chk" style="margin-bottom:12px"><input type="checkbox" name="useKb" ${d.useKb === false ? '' : 'checked'}> ${esc(t('ai.useKb'))}</label>` : ''}
      </div>
      <div class="row" style="gap:16px;align-items:flex-end;margin-bottom:12px">
        <label class="f" style="width:220px;margin:0"><span data-role="countLabel">${esc(isGen ? t('auto.count') : t('auto.countLib'))}</span><input type="number" name="count" min="1" max="20" step="1" value="${esc(d.count || 1)}" required></label>
      </div>
      <div class="row" style="gap:16px;margin-bottom:12px">
        <label class="chk"><input type="checkbox" name="dedupe" ${d.dedupe === false ? '' : 'checked'}> ${esc(t('auto.dedupe'))}</label>
      </div>
      <b>${esc(t('auto.sched'))}</b>
      <div class="row" style="gap:14px;align-items:flex-start;margin-top:10px">
        <label class="f" style="flex:1"><span>${esc(t('auto.schedType'))}</span>
          <select name="schedType" data-act="auto-sched">
            <option value="daily" ${st === 'daily' ? 'selected' : ''}>${esc(t('auto.sched.daily').replace('{time}', 'HH:MM'))}</option>
            <option value="interval" ${st === 'interval' ? 'selected' : ''}>${esc(t('auto.sched.interval').replace('{h}', 'N'))}</option>
            <option value="once" ${st === 'once' ? 'selected' : ''}>${esc(t('auto.sched.once').replace('{time}', '...'))}</option>
          </select>
        </label>
        <label class="f" data-sched="daily" style="width:190px;display:${disp('daily')}"><span>${esc(t('auto.time'))}</span><input type="time" name="schedTime" value="${esc(s.time || '09:00')}"></label>
        <label class="f" data-sched="interval" style="width:190px;display:${disp('interval')}"><span>${esc(t('auto.intervalHours'))}</span><input type="number" name="intervalHours" min="0.25" step="0.25" value="${esc(s.intervalHours || 6)}"></label>
        <label class="f" data-sched="once" style="width:250px;display:${disp('once')}"><span>${esc(t('auto.runAt'))}</span><input type="datetime-local" name="runAt" value="${esc(toDatetimeLocal(s.runAt))}"></label>
      </div>
      <label class="chk" style="margin-bottom:14px"><input type="checkbox" name="enabled" ${d.enabled === false && d.id ? '' : 'checked'}> ${esc(t('auto.enabled'))}</label>
      <b>${esc(t('auto.targets'))}</b>
      <div class="targets" style="margin-top:10px;max-height:220px">
        ${S.accounts.length
          ? S.accounts.map((a) => {
              const pl = S.platforms.find((x) => x.id === a.platformId) || { name: a.platformId };
              const on = selected.has(a.id);
              return `<label class="target ${on ? 'on' : ''}"><input type="checkbox" name="accounts" value="${esc(a.id)}" ${on ? 'checked' : ''}><div style="flex:1;min-width:0"><div class="nm">${esc(a.label)}</div><div class="pl">${esc(pl.name)} · ${esc(a.status)}</div></div>${statusPill(a.status)}</label>`;
            }).join('')
          : `<div class="empty">${esc(t('auto.targetsEmpty'))}</div>`}
      </div>
      <div class="row" style="margin-top:16px"><button type="button" class="btn ghost" data-act="close-modal">${esc(t('common.cancel'))}</button><div class="spacer"></div><button class="btn primary" type="submit">${esc(t('auto.save'))}</button></div>
    </form>
  </div></div>`;
}

function viewKb() {
  return `
    <div class="row" style="justify-content:space-between;align-items:flex-start">
      <div><h1>${esc(t('kb.title'))}</h1><p class="sub">${esc(t('kb.sub'))}</p></div>
      <div class="row">
        <input id="kb-file" type="file" multiple accept=".txt,.md,.markdown,.csv,.tsv,.json,.html,.htm,.docx,.pptx" style="display:none" data-act="kb-file">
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
            <label class="f" style="width:120px"><span>${esc(t('ai.count'))}</span><input type="number" name="count" min="1" max="50" step="1" value="${esc(count)}" required></label>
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
  if (S.modal.type === 'auto') return autoModal();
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
    } else if (act === 'auto-new') {
      if (!(S.accounts || []).length) return toast(t('auto.targetsEmpty'), true);
      S.modal = {
        type: 'auto',
        draft: {
          name: t('auto.title'),
          source: 'library',
          postIds: [],
          topics: '',
          tone: 'professional',
          length: 800,
          count: 1,
          language: S.lang,
          keywords: '',
          extra: '',
          useKb: true,
          dedupe: true,
          enabled: true,
          schedule: { type: 'daily', time: '09:00', intervalHours: 6, runAt: '' },
          accountIds: [],
        },
      };
      render();
    } else if (act === 'auto-edit') {
      const p = (S.autos || []).find((x) => x.id === el.dataset.id);
      if (!p) return;
      S.modal = { type: 'auto', draft: JSON.parse(JSON.stringify(p)) };
      render();
    } else if (act === 'auto-run') {
      await api('/api/autos/' + el.dataset.id + '/run', { method: 'POST', body: '{}' });
      S.autos = await api('/api/autos');
      render();
      toast(t('auto.started'));
    } else if (act === 'auto-toggle') {
      const p = (S.autos || []).find((x) => x.id === el.dataset.id);
      if (!p) return;
      await api('/api/autos', { method: 'POST', body: JSON.stringify({ id: p.id, enabled: !p.enabled }) });
      S.autos = await api('/api/autos');
      render();
    } else if (act === 'auto-del') {
      if (!confirm(t('auto.delConfirm'))) return;
      await api('/api/autos/' + el.dataset.id, { method: 'DELETE' });
      S.autos = await api('/api/autos');
      render();
      toast(t('auto.deleted'));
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
  if (el.dataset.act === 'auto-sched') {
    const form = el.closest('form');
    if (form) {
      form.querySelectorAll('[data-sched]').forEach((node) => {
        node.style.display = node.dataset.sched === el.value ? 'block' : 'none';
      });
    }
  }
  if (el.dataset.act === 'auto-source') {
    const form = el.closest('form');
    if (form) {
      form.querySelectorAll('.src-fields').forEach((node) => {
        node.style.display = node.dataset.src === el.value ? 'block' : 'none';
      });
      const topics = form.querySelector('textarea[name="topics"]');
      if (topics) topics.required = el.value === 'generate';
      const lbl = form.querySelector('[data-role="countLabel"]');
      if (lbl) lbl.textContent = el.value === 'generate' ? t('auto.count') : t('auto.countLib');
    }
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
        if (f.size > 200 * 1024 * 1024) throw new Error('文件超过 200MB 限制');
        // 以原始二进制上传，避免大文件 base64 膨胀
        await api('/api/kb/import?filename=' + encodeURIComponent(f.name), {
          method: 'POST',
          headers: { 'Content-Type': 'application/octet-stream' },
          body: f,
        });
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
    } else if (act === 'auto-form') {
      const fd = new FormData(form);
      const source = fd.get('source') === 'generate' ? 'generate' : 'library';
      const body = {
        name: fd.get('name'),
        source,
        postIds: fd.getAll('posts'),
        topics: fd.get('topics'),
        tone: fd.get('tone'),
        length: Number(fd.get('length')) || 800,
        count: parseInt(fd.get('count'), 10) || 1,
        language: fd.get('language'),
        keywords: fd.get('keywords'),
        extra: fd.get('extra'),
        useKb: fd.get('useKb') !== null,
        dedupe: fd.get('dedupe') !== null,
        enabled: fd.get('enabled') !== null,
        schedule: {
          type: fd.get('schedType'),
          time: fd.get('schedTime') || '09:00',
          intervalHours: Number(fd.get('intervalHours')) || 6,
          runAt: fd.get('runAt') || '',
        },
        accountIds: fd.getAll('accounts'),
      };
      if (form.dataset.id) body.id = form.dataset.id;
      if (source === 'generate' && !String(body.topics || '').trim()) throw new Error(t('auto.topics') + ' *');
      if (body.schedule.type === 'once' && !body.schedule.runAt) throw new Error('请选择一次性执行时间');
      await api('/api/autos', { method: 'POST', body: JSON.stringify(body) });
      S.modal = null;
      await refresh();
      toast(t('auto.saved'));
    } else if (act === 'ai-form') {
      const fd = new FormData(form);
      syncComposerFromDom();
      const count = Math.max(1, Math.min(50, parseInt(fd.get('count'), 10) || 1));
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
