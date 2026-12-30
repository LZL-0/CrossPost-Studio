'use strict';
/**
 * AI 文章生成：调用任意兼容 OpenAI Chat Completions 的服务
 * （DeepSeek / OpenAI / 硅基流动 / Moonshot 等）。
 * 只依赖 Node 内置 fetch，无需安装 SDK。
 */

const TONES = {
  professional: '专业、严谨、结构清晰',
  casual: '轻松、口语化、像朋友聊天',
  marketing: '有说服力、突出卖点、带行动号召',
  educational: '通俗易懂、循序渐进、适当举例',
  story: '有画面感、用故事和细节带入',
};

function buildMessages({ topic, tone, keywords, language, length, extra, materials }) {
  const lang = language === 'en' ? 'English' : '简体中文';
  const toneDesc = TONES[tone] || TONES.professional;
  const len = Math.max(100, Math.min(5000, parseInt(length, 10) || 800));
  const kw = Array.isArray(keywords) ? keywords.filter(Boolean) : String(keywords || '').split(/[,，\n]/).map((s) => s.trim()).filter(Boolean);
  const sys = [
    '你是一名资深海外内容创作者兼编辑，擅长为社交媒体和博客撰写可直接发布的高质量文章。',
    `请使用${lang}写作，语气风格：${toneDesc}。`,
    `正文长度约 ${len} 字符（可按内容自然浮动 ±20%），使用 Markdown 格式（小标题、列表、必要时加粗），不要输出 HTML。`,
    '开头要有一个抓人的钩子，结尾给出总结或行动建议。',
    ...(materials
      ? [
          '用户提供了「知识库素材」，请优先依据素材中的事实、数据与观点写作，并自然融入；不要编造素材里没有的数据或来源。若素材与主题无关可以忽略。',
        ]
      : []),
    '只输出一个 JSON 对象，不要输出任何解释或 Markdown 代码块标记，格式为：',
    '{"title":"文章标题","body":"Markdown 正文","tags":["标签1","标签2","标签3"]}',
    '其中 body 必须是合法的 JSON 字符串（换行用 \\n 转义），tags 为 3-6 个短标签（不带 # 号）。',
  ].join('\n');
  const userLines = [`主题：${topic || ''}`];
  if (kw.length) userLines.push(`必须自然融入的关键词：${kw.join('、')}`);
  if (extra) userLines.push(`补充要求：${extra}`);
  if (materials) userLines.push(`\n知识库素材如下（可能多篇）：\n${materials}`);
  return [
    { role: 'system', content: sys },
    { role: 'user', content: userLines.join('\n') },
  ];
}

function extractJson(text) {
  let s = String(text || '').trim();
  const fence = s.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/i);
  if (fence) s = fence[1].trim();
  try {
    return JSON.parse(s);
  } catch {}
  const start = s.indexOf('{');
  const end = s.lastIndexOf('}');
  if (start >= 0 && end > start) {
    try {
      return JSON.parse(s.slice(start, end + 1));
    } catch {}
  }
  return null;
}

async function generate(config, params, materials) {
  const { baseUrl, model, apiKey } = config || {};
  if (!baseUrl || !model || !apiKey) {
    throw Object.assign(new Error('请先在「设置」中配置 AI 接口（Base URL / 模型 / API Key）'), { status: 400, code: 'NO_AI_CONFIG' });
  }
  const topic = String((params && params.topic) || '').trim();
  if (!topic) throw Object.assign(new Error('请填写文章主题'), { status: 400 });

  const endpoint = /\/chat\/completions$/.test(baseUrl) ? baseUrl : baseUrl.replace(/\/+$/, '') + '/chat/completions';
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 120000);
  let res;
  try {
    res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({
        model,
        temperature: 0.8,
        messages: buildMessages({ ...params, topic, materials: materials || '' }),
      }),
      signal: controller.signal,
    });
  } catch (e) {
    const msg = e && e.name === 'AbortError' ? 'AI 接口响应超时（120 秒）' : `无法连接 AI 接口：${e.message}`;
    throw Object.assign(new Error(msg), { status: 502, code: 'AI_NETWORK' });
  } finally {
    clearTimeout(timer);
  }
  const raw = await res.text();
  if (!res.ok) {
    let detail = raw.slice(0, 300);
    try {
      const j = JSON.parse(raw);
      detail = (j.error && (j.error.message || j.error)) || j.message || detail;
    } catch {}
    throw Object.assign(new Error(`AI 接口返回 ${res.status}：${typeof detail === 'string' ? detail : JSON.stringify(detail)}`), { status: 502, code: 'AI_UPSTREAM' });
  }
  let data;
  try {
    data = JSON.parse(raw);
  } catch {
    throw Object.assign(new Error('AI 接口返回的不是 JSON：' + raw.slice(0, 200)), { status: 502 });
  }
  const content = data && data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content;
  if (!content) throw Object.assign(new Error('AI 接口未返回内容：' + raw.slice(0, 200)), { status: 502 });

  const parsed = extractJson(content);
  if (parsed && (parsed.title || parsed.body)) {
    return {
      title: String(parsed.title || topic).trim(),
      body: String(parsed.body || '').trim(),
      tags: Array.isArray(parsed.tags) ? parsed.tags.map((x) => String(x).replace(/^#/, '').trim()).filter(Boolean).slice(0, 8) : [],
      model: data.model || model,
      usage: data.usage || null,
    };
  }
  // 模型没按 JSON 输出时，降级为：第一行当标题，其余当正文
  const lines = String(content).trim().split('\n');
  const title = lines[0].replace(/^#+\s*/, '').trim().slice(0, 120) || topic;
  const body = lines.slice(1).join('\n').trim() || String(content).trim();
  return { title, body, tags: [], model: data.model || model, usage: data.usage || null };
}

module.exports = { generate, buildMessages };
