'use strict';
/**
 * AI 自动发布调度器：
 * 按计划（每天定时 / 每隔 N 小时 / 一次性）让 AI 生成定量文章 → 自动存入文章库 →
 * 逐一排入发布队列（与手动「立即发布」共用 queue.js 串行队列）。
 * 去重：生成时与文章库已有标题/正文比对，重复则让 AI 换个角度重写，仍重复就跳过；
 *       发布前检查该文章是否已成功发到该账号（或已在队列中），避免重复发布。
 */
const crypto = require('crypto');
const store = require('./store');
const kb = require('./kb');
const ai = require('./adapters/ai');
const queue = require('./queue');

const TICK_MS = 15000;
const busy = new Set(); // 正在运行的计划 id
let timer = null;
let ticking = false;

function bad(msg, status = 400) {
  return Object.assign(new Error(msg), { status });
}

function parseTopics(s) {
  return String(s || '')
    .split(/\r?\n/)
    .map((x) => x.trim())
    .filter(Boolean);
}

function normTitle(s) {
  return String(s || '')
    .toLowerCase()
    .replace(/[\s\p{P}\p{S}]+/gu, '');
}
function normBodyHash(s) {
  const norm = String(s || '')
    .toLowerCase()
    .replace(/[\s\p{P}\p{S}]+/gu, '');
  if (!norm) return '';
  return crypto.createHash('sha1').update(norm).digest('hex');
}

function computeNextRun(plan, now = new Date()) {
  const s = plan.schedule || {};
  if (s.type === 'once') {
    // 一次性：还没执行过就按设定时间（已过则下一轮立刻执行）；执行后置空
    if (plan.lastRunAt) return null;
    const d = new Date(s.runAt);
    return isNaN(d.getTime()) ? null : d.toISOString();
  }
  if (s.type === 'interval') {
    const h = Math.max(0.25, Math.min(24 * 30, Number(s.intervalHours) || 6));
    return new Date(now.getTime() + h * 3600 * 1000).toISOString();
  }
  // daily：下一次到达 HH:MM
  const m = /^(\d{1,2}):(\d{2})$/.exec(String(s.time || '09:00'));
  const hh = m ? Math.min(23, parseInt(m[1], 10)) : 9;
  const mm = m ? Math.min(59, parseInt(m[2], 10)) : 0;
  const next = new Date(now.getTime());
  next.setHours(hh, mm, 0, 0);
  if (next.getTime() <= now.getTime()) next.setDate(next.getDate() + 1);
  return next.toISOString();
}

function normalizePlan(raw, existing) {
  const base = existing || {};
  const merged = Object.assign({}, base, raw || {});
  // schedule 合并而不是整体替换，方便只传部分字段
  const schedIn = Object.assign({}, base.schedule || {}, (raw && raw.schedule) || {});
  const name = String(merged.name || '').trim().slice(0, 80) || 'AI 自动发布';
  const source = merged.source === 'generate' ? 'generate' : 'library';
  const topics = String(merged.topics || '').trim();
  if (source === 'generate' && !parseTopics(topics).length) throw bad('请至少填写一个选题（每行一个）');
  const count = Math.max(1, Math.min(20, parseInt(merged.count, 10) || 1));
  const type = ['daily', 'interval', 'once'].includes(schedIn.type) ? schedIn.type : 'daily';
  const time = /^\d{1,2}:\d{2}$/.test(String(schedIn.time || '')) ? String(schedIn.time) : '09:00';
  const intervalHours = Math.max(0.25, Math.min(24 * 30, Number(schedIn.intervalHours) || 6));
  const runAt = String(schedIn.runAt || '');
  if (type === 'once' && !runAt) throw bad('请选择一次性执行时间');
  if (type === 'once' && isNaN(new Date(runAt).getTime())) throw bad('一次性执行时间格式不正确');
  const schedule = { type, time, intervalHours, runAt };

  const wanted = Array.isArray(merged.accountIds) ? merged.accountIds.map(String) : [];
  const accountIds = [...new Set(wanted)].filter((id) => store.getAccount(id));
  if (!accountIds.length) throw bad('请至少选择一个已授权的发布账号');

  // 文章库模式：可选指定文章（不指定则自动从整个文章库挑选未发布的）
  const wantedPosts = Array.isArray(merged.postIds) ? [...new Set(merged.postIds.map(String))] : [];
  const postIds = wantedPosts.filter((id) => store.getPost(id));

  const tone = ['professional', 'casual', 'marketing', 'educational', 'story'].includes(merged.tone) ? merged.tone : 'professional';
  const length = Math.max(100, Math.min(5000, parseInt(merged.length, 10) || 800));
  const language = merged.language === 'en' ? 'en' : 'zh';

  return {
    name,
    source,
    postIds,
    topics,
    tone,
    length,
    language,
    keywords: String(merged.keywords || '').trim(),
    extra: String(merged.extra || '').trim(),
    useKb: merged.useKb !== false,
    count,
    schedule,
    accountIds,
    dedupe: merged.dedupe !== false,
    enabled: merged.enabled !== false,
  };
}

function list() {
  return store.listAutos().map((p) => Object.assign({}, p, { running: busy.has(p.id) }));
}

function savePlan(raw) {
  const input = raw || {};
  if (input.id) {
    const existing = store.getAuto(input.id);
    if (!existing) throw bad('自动发布计划不存在', 404);
    if (busy.has(existing.id)) throw bad('计划正在运行中，请稍等运行结束再修改', 409);
    const plan = normalizePlan(input, existing);
    const scheduleChanged = JSON.stringify(plan.schedule) !== JSON.stringify(existing.schedule);
    Object.assign(existing, plan, { updatedAt: new Date().toISOString() });
    if (!existing.enabled) existing.nextRunAt = null;
    else if (scheduleChanged || !existing.nextRunAt || input.enabled === true) existing.nextRunAt = computeNextRun(existing, new Date());
    if (existing.schedule.type === 'daily' || existing.schedule.type === 'interval') {
      // 修改每天/间隔计划后重新计算下次时间
      if (scheduleChanged) existing.nextRunAt = computeNextRun(existing, new Date());
    }
    store.saveAuto(existing);
    return existing;
  }
  const plan = normalizePlan(input, null);
  const now = new Date().toISOString();
  const rec = Object.assign(
    {
      id: store.uid('auto'),
      running: false,
      progress: null,
      topicIndex: 0,
      lastRunAt: null,
      lastStatus: null,
      lastError: null,
      lastSummary: null,
      createdAt: now,
      updatedAt: now,
    },
    plan
  );
  rec.nextRunAt = rec.enabled ? computeNextRun(rec, new Date()) : null;
  store.saveAuto(rec);
  return rec;
}

function deletePlan(id) {
  if (busy.has(id)) throw bad('计划正在运行中，请稍等运行结束再删除', 409);
  if (!store.deleteAuto(id)) throw bad('自动发布计划不存在', 404);
  return { ok: true };
}

function hasQueuedOrDoneJob(postId, accountId) {
  return store.listJobs().some(
    (j) => j.postId === postId && j.accountId === accountId && (j.status === 'queued' || j.status === 'running' || j.status === 'success')
  );
}

function setProgress(id, patch) {
  const cur = store.getAuto(id);
  if (!cur) return;
  Object.assign(cur, patch, { updatedAt: new Date().toISOString() });
  store.saveAuto(cur);
}

async function runPlan(id, trigger) {
  const plan = store.getAuto(id);
  if (!plan) return;
  const startedAt = new Date().toISOString();
  const finish = (patch) => {
    const cur = store.getAuto(id);
    if (!cur) return;
    Object.assign(cur, patch, { updatedAt: new Date().toISOString() });
    if (cur.schedule && cur.schedule.type === 'once' && patch.lastRunAt) {
      cur.enabled = false;
      cur.nextRunAt = null;
    } else {
      cur.nextRunAt = cur.enabled ? computeNextRun(cur, new Date()) : null;
    }
    store.saveAuto(cur);
  };

  try {
    const source = plan.source === 'generate' ? 'generate' : 'library';
    setProgress(id, { running: true, progress: { phase: source === 'library' ? 'selecting' : 'writing', current: 0, total: plan.count } });
    const accounts = plan.accountIds.map((aid) => store.getAccount(aid)).filter(Boolean);
    if (!accounts.length) throw new Error('所选发布账号不存在或已被删除');

    const made = [];
    const titles = [];
    const genErrors = [];
    let failedGen = 0;
    let skippedDup = 0;
    let topicIndex = Number(plan.topicIndex) || 0;

    if (source === 'library') {
      // 文章库模式：从文章库挑选未发布过的文章（按创建时间从旧到新），去重跳过已发布/排队中的
      setProgress(id, { progress: { phase: 'selecting', current: 0, total: plan.count } });
      const wantedIds = Array.isArray(plan.postIds) ? plan.postIds : [];
      const candidates = store
        .listPosts()
        .filter((p) => (!wantedIds.length || wantedIds.includes(p.id)) && (p.title || p.body))
        .sort((a, b) => new Date(a.createdAt || 0) - new Date(b.createdAt || 0));
      for (const post of candidates) {
        if (made.length >= plan.count) break;
        const eligible = accounts.some((acc) => !(plan.dedupe !== false && (store.isPublishedTo(post.id, acc.id) || hasQueuedOrDoneJob(post.id, acc.id))));
        if (!eligible) {
          skippedDup += 1;
          continue;
        }
        made.push(post);
        titles.push(post.title || '(untitled)');
      }
      if (!made.length) {
        throw new Error('没有可发布的文章：文章库为空，或所选文章都已发布过 / 正在发布队列中');
      }
    } else {
      const cfg = store.getAiConfig();
      if (!cfg.baseUrl || !cfg.model || !cfg.apiKey) throw new Error('还没有配置 AI 接口，请先到「设置」填写');
      const topics = parseTopics(plan.topics);
      const existingPosts = store.listPosts();
      const titleSet = new Set(existingPosts.map((p) => normTitle(p.title)).filter(Boolean));
      const bodySet = new Set(existingPosts.map((p) => normBodyHash(p.body)).filter(Boolean));
      const libraryTitles = existingPosts.map((p) => p.title).filter(Boolean).slice(0, 20);

      for (let i = 0; i < plan.count; i++) {
        setProgress(id, { progress: { phase: 'writing', current: i + 1, total: plan.count } });
        const topic = topics[topicIndex % topics.length];
        let okPost = null;
        let lastDup = '';
        for (let attempt = 0; attempt < 3 && !okPost; attempt++) {
          const extraParts = [];
          if (plan.extra) extraParts.push(plan.extra);
          if (plan.count > 1) extraParts.push(`这是同一主题下的第 ${i + 1} 篇，请选择与之前不同的切入角度、结构和标题，避免内容重复。`);
          const avoidTitles = [...titles, ...libraryTitles].filter(Boolean).slice(0, 25);
          if (plan.dedupe && avoidTitles.length) extraParts.push(`不要与以下已有标题重复：${avoidTitles.join('；')}`);
          if (lastDup) extraParts.push(`上一次生成的内容与文章库已有文章重复（${lastDup}），请换一个完全不同的角度、结构和标题重写。`);
          let materials = '';
          if (plan.useKb !== false) {
            const docs = store.listKnowledgeFull();
            if (docs.length) {
              const ctx = kb.buildContext(docs, [topic, plan.keywords, extraParts.join(' ')].join(' '));
              materials = ctx.text;
            }
          }
          try {
            const out = await ai.generate(
              cfg,
              { topic, tone: plan.tone, length: plan.length, language: plan.language, keywords: plan.keywords, extra: extraParts.join(' ') },
              materials
            );
            const tk = normTitle(out.title);
            const bk = normBodyHash(out.body);
            if (plan.dedupe && ((tk && titleSet.has(tk)) || (bk && bodySet.has(bk)))) {
              lastDup = out.title || '正文重复';
              continue;
            }
            const saved = store.savePost({
              title: out.title || topic,
              body: out.body || '',
              format: 'markdown',
              tags: out.tags || [],
              coverImage: '',
              canonicalUrl: '',
              draft: true,
              source: 'ai',
            });
            if (tk) titleSet.add(tk);
            if (bk) bodySet.add(bk);
            okPost = saved;
            titles.push(saved.title);
          } catch (e) {
            genErrors.push(e.message);
            break;
          }
        }
        topicIndex += 1;
        if (okPost) made.push(okPost);
        else if (lastDup) skippedDup += 1;
        else failedGen += 1;
      }
    }

    // 发布阶段：每篇 × 每个所选账号，已成功发布过 / 已在队列中的自动跳过
    setProgress(id, { topicIndex, progress: { phase: 'publishing', current: made.length, total: made.length } });
    let jobsQueued = 0;
    let jobsSkipped = 0;
    for (const post of made) {
      for (const acc of accounts) {
        if (plan.dedupe && (store.isPublishedTo(post.id, acc.id) || hasQueuedOrDoneJob(post.id, acc.id))) {
          jobsSkipped += 1;
          continue;
        }
        try {
          queue.makeJob({ postId: post.id, accountId: acc.id });
          jobsQueued += 1;
        } catch (e) {
          jobsSkipped += 1;
          genErrors.push(e.message);
        }
      }
    }

    let lastStatus;
    let lastError = null;
    if (source === 'library') {
      lastStatus = jobsQueued > 0 ? (jobsSkipped > 0 ? 'partial' : 'success') : 'failed';
      if (!jobsQueued) lastError = genErrors[0] || '没有可发布的文章：候选文章都已发布过 / 正在发布队列中';
    } else {
      lastStatus = made.length === 0 ? 'failed' : failedGen === 0 ? 'success' : 'partial';
      if (made.length === 0) {
        lastError = genErrors[0] || (skippedDup ? `生成的 ${skippedDup} 篇均与文章库已有文章重复，已跳过` : 'AI 未生成任何文章');
      }
    }
    finish({
      running: false,
      progress: null,
      lastRunAt: startedAt,
      lastStatus,
      lastError,
      topicIndex,
      lastSummary: {
        at: startedAt,
        trigger: trigger || 'schedule',
        source,
        generated: source === 'library' ? 0 : made.length,
        published: source === 'library' ? made.length : 0,
        failedGen,
        skippedDup,
        jobsQueued,
        jobsSkipped,
        titles: titles.slice(0, 10),
        errors: genErrors.slice(0, 3),
      },
    });
  } catch (e) {
    finish({
      running: false,
      progress: null,
      lastRunAt: startedAt,
      lastStatus: 'failed',
      lastError: e.message,
      lastSummary: {
        at: startedAt,
        trigger: trigger || 'schedule',
        source: plan.source === 'generate' ? 'generate' : 'library',
        generated: 0,
        published: 0,
        failedGen: plan.source === 'generate' ? plan.count : 0,
        skippedDup: 0,
        jobsQueued: 0,
        jobsSkipped: 0,
        titles: [],
        errors: [e.message],
      },
    });
  }
}

async function tick() {
  if (ticking) return;
  ticking = true;
  try {
    const now = Date.now();
    for (const p of store.listAutos()) {
      if (!p || !p.enabled || busy.has(p.id)) continue;
      const due = p.nextRunAt ? new Date(p.nextRunAt).getTime() <= now : false;
      if (!due) continue;
      // 防御：服务重启前遗留的 running 状态
      busy.add(p.id);
      runPlan(p.id, 'schedule')
        .catch(() => {})
        .finally(() => busy.delete(p.id));
    }
  } finally {
    ticking = false;
  }
}

function runNow(id) {
  const plan = store.getAuto(id);
  if (!plan) throw bad('自动发布计划不存在', 404);
  if (busy.has(id)) throw bad('该计划正在运行中', 409);
  if (plan.source === 'generate') {
    const cfg = store.getAiConfig();
    if (!cfg.baseUrl || !cfg.model || !cfg.apiKey) throw bad('还没有配置 AI 接口，请先到「设置」填写');
  }
  busy.add(id);
  // 立刻返回，后台执行
  setImmediate(() => {
    runPlan(id, 'manual')
      .catch(() => {})
      .finally(() => busy.delete(id));
  });
  return { ok: true, started: true };
}

function start() {
  if (timer) return;
  // 服务重启后清理上次遗留的运行标记
  for (const p of store.listAutos()) {
    if (p.running || p.progress) {
      p.running = false;
      p.progress = null;
      store.saveAuto(p);
    }
  }
  setTimeout(tick, 2500);
  timer = setInterval(tick, TICK_MS);
  if (timer.unref) timer.unref();
}

function stop() {
  if (timer) clearInterval(timer);
  timer = null;
}

module.exports = { start, stop, tick, list, savePlan, deletePlan, runNow, computeNextRun, parseTopics, normTitle };
