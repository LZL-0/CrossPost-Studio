'use strict';
/**
 * API adapters: real HTTP publishing against each platform's official endpoint.
 * Every adapter receives { account, secret, post, log } and returns { url, id }.
 */
const crypto = require('crypto');

async function http(url, opts = {}, log) {
  const res = await fetch(url, opts);
  const text = await res.text();
  let json = null;
  try {
    json = text ? JSON.parse(text) : null;
  } catch {
    /* non-json body */
  }
  if (log) log(`${opts.method || 'GET'} ${url} -> ${res.status}`);
  if (!res.ok) {
    const msg = (json && (json.message || json.error_description || (json.error && (json.error.message || json.error)))) || text.slice(0, 400);
    const err = new Error(`${res.status} ${typeof msg === 'string' ? msg : JSON.stringify(msg)}`);
    err.status = res.status;
    throw err;
  }
  return { status: res.status, json, text, headers: res.headers };
}

function basic(user, pass) {
  return 'Basic ' + Buffer.from(`${user}:${pass}`).toString('base64');
}

/** Tiny markdown -> HTML (headings, bold, italic, links, images, lists, paragraphs). */
function mdToHtml(md) {
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const lines = String(md || '').replace(/\r\n/g, '\n').split('\n');
  let html = '';
  let inList = false;
  const closeList = () => {
    if (inList) {
      html += '</ul>\n';
      inList = false;
    }
  };
  for (const raw of lines) {
    const line = raw.trimEnd();
    if (!line.trim()) {
      closeList();
      continue;
    }
    let m;
    if ((m = line.match(/^(#{1,6})\s+(.*)$/))) {
      closeList();
      html += `<h${m[1].length}>${inline(m[2])}</h${m[1].length}>\n`;
    } else if ((m = line.match(/^\s*[-*+]\s+(.*)$/))) {
      if (!inList) {
        html += '<ul>\n';
        inList = true;
      }
      html += `<li>${inline(m[1])}</li>\n`;
    } else if (/^>\s?/.test(line)) {
      closeList();
      html += `<blockquote><p>${inline(line.replace(/^>\s?/, ''))}</p></blockquote>\n`;
    } else {
      closeList();
      html += `<p>${inline(line)}</p>\n`;
    }
  }
  closeList();
  return html;

  function inline(s) {
    return esc(s)
      .replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, '<img src="$2" alt="$1" />')
      .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2">$1</a>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/(^|[^*])\*([^*]+)\*/g, '$1<em>$2</em>')
      .replace(/`([^`]+)`/g, '<code>$1</code>');
  }
}

/* ------------------------------- adapters ------------------------------- */

const adapters = {
  async wordpress({ secret, post, log }) {
    const base = String(secret.siteUrl || '').replace(/\/+$/, '');
    if (!base) throw new Error('siteUrl is required');
    const body = {
      title: post.title,
      content: post.format === 'html' ? post.body : mdToHtml(post.body),
      status: post.draft ? 'draft' : 'publish',
    };
    if (post.canonicalUrl) body.meta = { canonical: post.canonicalUrl };
    const r = await http(
      `${base}/wp-json/wp/v2/posts`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: basic(secret.username, secret.appPassword),
        },
        body: JSON.stringify(body),
      },
      log
    );
    return { id: String(r.json.id), url: r.json.link };
  },

  async ghost({ secret, post, log }) {
    const url = String(secret.adminUrl || '').replace(/\/+$/, '');
    const [kid, secretHex] = String(secret.adminApiKey || '').split(':');
    if (!kid || !secretHex) throw new Error('adminApiKey must be "id:secret"');
    const now = Math.floor(Date.now() / 1000);
    const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT', kid })).toString('base64url');
    const payload = Buffer.from(JSON.stringify({ iat: now, exp: now + 300, aud: '/admin/' })).toString('base64url');
    const sig = crypto.createHmac('sha256', Buffer.from(secretHex, 'hex')).update(`${header}.${payload}`).digest('base64url');
    const token = `${header}.${payload}.${sig}`;
    const r = await http(
      `${url}/ghost/api/admin/posts/?source=html`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Ghost ${token}` },
        body: JSON.stringify({
          posts: [
            {
              title: post.title,
              html: post.format === 'html' ? post.body : mdToHtml(post.body),
              status: post.draft ? 'draft' : 'published',
              tags: (post.tags || []).map((t) => ({ name: t })),
            },
          ],
        }),
      },
      log
    );
    const row = r.json.posts && r.json.posts[0];
    return { id: row && row.id, url: row && row.url };
  },

  async blogger({ secret, post, log }) {
    const r = await http(
      `https://www.googleapis.com/blogger/v3/blogs/${encodeURIComponent(secret.blogId)}/posts/`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${secret.accessToken}` },
        body: JSON.stringify({
          kind: 'blogger#post',
          title: post.title,
          content: post.format === 'html' ? post.body : mdToHtml(post.body),
        }),
      },
      log
    );
    return { id: r.json.id, url: r.json.url };
  },

  async devto({ secret, post, log }) {
    const r = await http(
      'https://dev.to/api/articles',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'api-key': secret.apiKey },
        body: JSON.stringify({
          article: {
            title: post.title,
            published: !post.draft,
            body_markdown: post.body,
            tags: (post.tags || []).slice(0, 4),
            canonical_url: post.canonicalUrl || undefined,
            main_image: post.coverImage || undefined,
          },
        }),
      },
      log
    );
    return { id: String(r.json.id), url: r.json.url };
  },

  async hashnode({ secret, post, log }) {
    const query = `mutation Publish($input: PublishPostInput!) { publishPost(input: $input) { post { id url } } }`;
    const r = await http(
      'https://gql.hashnode.com',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: secret.token },
        body: JSON.stringify({
          query,
          variables: {
            input: {
              title: post.title,
              contentMarkdown: post.body,
              publicationId: secret.publicationId,
              tags: (post.tags || []).map((t) => ({ slug: String(t).toLowerCase().replace(/[^a-z0-9]+/g, '-') })),
              coverImageOptions: post.coverImage ? { coverImageURL: post.coverImage } : undefined,
            },
          },
        }),
      },
      log
    );
    if (r.json.errors) throw new Error(r.json.errors.map((e) => e.message).join('; '));
    const p = r.json.data.publishPost.post;
    return { id: p.id, url: p.url };
  },

  async linkedin({ secret, post, log }) {
    const urn = secret.authorUrn;
    const r = await http(
      'https://api.linkedin.com/v2/ugcPosts',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${secret.accessToken}`,
          'X-Restli-Protocol-Version': '2.0.0',
          'LinkedIn-Version': '202404',
        },
        body: JSON.stringify({
          author: urn,
          lifecycleState: 'PUBLISHED',
          specificContent: {
            'com.linkedin.ugc.ShareContent': {
              shareCommentary: { text: post.body },
              shareMediaCategory: 'NONE',
            },
          },
          visibility: { 'com.linkedin.ugc.MemberNetworkVisibility': 'PUBLIC' },
        }),
      },
      log
    );
    const id = r.json.id || r.headers.get('x-restli-id');
    return { id, url: id ? `https://www.linkedin.com/feed/update/${id}/` : '' };
  },

  async facebook({ secret, post, log }) {
    const r = await http(
      `https://graph.facebook.com/v21.0/${secret.pageId}/feed`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: post.body, link: post.canonicalUrl || undefined, access_token: secret.accessToken }),
      },
      log
    );
    return { id: r.json.id, url: `https://www.facebook.com/${r.json.id}` };
  },

  async threads({ secret, post, log }) {
    const create = await http(
      `https://graph.threads.net/v1.0/${secret.userId}/threads`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ media_type: 'TEXT', text: post.body, access_token: secret.accessToken }),
      },
      log
    );
    const creationId = create.json.id;
    const pub = await http(
      `https://graph.threads.net/v1.0/${secret.userId}/threads_publish`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ creation_id: creationId, access_token: secret.accessToken }),
      },
      log
    );
    return { id: pub.json.id, url: '' };
  },

  async pinterest({ secret, post, log }) {
    if (!post.coverImage) throw new Error('Pinterest requires a public image URL (coverImage)');
    const r = await http(
      'https://api.pinterest.com/v5/pins',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${secret.accessToken}` },
        body: JSON.stringify({
          board_id: secret.boardId,
          title: post.title.slice(0, 100),
          description: post.body.slice(0, 500),
          media_source: { source_type: 'image_url', url: post.coverImage },
          link: post.canonicalUrl || undefined,
        }),
      },
      log
    );
    return { id: r.json.id, url: `https://www.pinterest.com/pin/${r.json.id}/` };
  },

  async reddit({ secret, post, log }) {
    const tokenRes = await http(
      'https://www.reddit.com/api/v1/access_token',
      {
        method: 'POST',
        headers: {
          Authorization: basic(secret.clientId, secret.clientSecret),
          'Content-Type': 'application/x-www-form-urlencoded',
          'User-Agent': 'CrossPostStudio/1.0',
        },
        body: new URLSearchParams({
          grant_type: 'password',
          username: secret.username,
          password: secret.password,
        }).toString(),
      },
      log
    );
    const token = tokenRes.json.access_token;
    if (!token) throw new Error('Reddit token exchange failed');
    const sub = String(secret.subreddit || '').replace(/^r\//, '');
    const r = await http(
      'https://oauth.reddit.com/api/submit',
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/x-www-form-urlencoded',
          'User-Agent': 'CrossPostStudio/1.0',
        },
        body: new URLSearchParams({
          api_type: 'json',
          sr: sub,
          title: post.title,
          kind: 'self',
          text: post.format === 'html' ? post.body : mdToHtml(post.body),
        }).toString(),
      },
      log
    );
    const j = r.json && r.json.json;
    if (j && j.errors && j.errors.length) throw new Error(JSON.stringify(j.errors));
    const data = (j && j.data) || {};
    return { id: data.id || '', url: data.url || `https://www.reddit.com/r/${sub}` };
  },
};

async function publish({ platformId, account, post, log }) {
  const fn = adapters[platformId];
  if (!fn) throw new Error(`No API adapter for "${platformId}" (publishMode=browser)`);
  return fn({ account, secret: account.secret, post, log });
}

module.exports = { publish, mdToHtml, adapters };
