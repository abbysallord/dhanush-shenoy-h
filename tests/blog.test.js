import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { render, serialize } from '../dist-server/entry-server.js';
import { createBlogHandler } from '../server/blog-handler.js';
import { getConfig, loadBlog, querySanity, PUBLISHED_FILTER } from '../server/content.js';
import { safeUrl, readingTime, imageUrl, studioOrigins } from '../src/blog/content.js';

const config = { projectId: 'example123', dataset: 'production', siteUrl: 'https://www.dshenoyh.in', studioUrl: 'https://notebook.sanity.studio' };
const post = {
  _id: 'post-1', _type: 'post', title: 'Testing <script>alert(1)</script>', slug: { current: 'testing-tools' },
  excerpt: 'A note about "tools" & reliability.', publishedAt: '2026-10-29T00:00:00Z', _updatedAt: '2026-10-29T01:00:00Z', tags: ['Tools'],
  body: [
    { _type: 'block', _key: 'intro', style: 'normal', markDefs: [], children: [{ _type: 'span', _key: 'text', marks: [], text: 'A real article body for readers without JavaScript.' }] },
    { _type: 'block', _key: 'heading', style: 'h2', markDefs: [], children: [{ _type: 'span', _key: 'h', marks: [], text: 'What I learned' }] },
    { _type: 'code', _key: 'code', language: 'javascript', code: 'const text = "</script><script>alert(1)</script>";' },
  ],
};
const template = await readFile(new URL('../dist/blog.html', import.meta.url), 'utf8');
const env = { SANITY_PROJECT_ID: config.projectId, SANITY_STUDIO_URL: config.studioUrl };

async function request(path, { data, method = 'GET', fail = false } = {}) {
  const headers = {};
  const res = { statusCode: 200, setHeader: (key, value) => { headers[key] = value; }, end: body => { res.body = body; } };
  const handler = createBlogHandler({ render, template, env, loader: async (pathname, loadedConfig) => {
    if (fail) throw new Error('Test upstream timeout');
    return data || { kind: 'index', config: loadedConfig, posts: [post] };
  } });
  await handler({ url: path, method }, res);
  return { ...res, headers };
}

test('articles arrive as readable HTML with canonical and social metadata', async () => {
  const res = await request('/blog/testing-tools', { data: { kind: 'article', config, post, posts: [] } });
  assert.equal(res.statusCode, 200);
  assert.match(res.body, /A real article body for readers without JavaScript/);
  assert.match(res.body, /https:\/\/www.dshenoyh.in\/blog\/testing-tools/);
  assert.match(res.body, /application\/ld\+json/);
  assert.ok(res.body.includes('"@id":"https://www.dshenoyh.in/#person"'));
  assert.match(res.body, /id="section-heading"/);
  assert.doesNotMatch(res.body, /<!--blog-/);
  assert.doesNotMatch(res.body, /<script>alert\(1\)<\/script>/);
});

test('embedded data cannot close the script element', () => {
  const value = { title: '</script><img src=x onerror=alert(1)>' };
  const encoded = serialize(value);
  assert.ok(!encoded.includes('<'));
  assert.deepEqual(JSON.parse(encoded), value);
});

test('unknown articles return a real 404 and noindex', async () => {
  const res = await request('/blog/missing', { data: { kind: 'notFound', config, posts: [] } });
  assert.equal(res.statusCode, 404);
  assert.match(res.body, /noindex, nofollow/);
  assert.equal(res.headers['Cache-Control'], 'no-store');
});

test('upstream failure is retryable, not a false empty blog', async () => {
  const res = await request('/blog', { fail: true });
  assert.equal(res.statusCode, 503);
  assert.match(res.body, /temporarily unavailable/);
  assert.equal(res.headers['Cache-Control'], 'no-store');
});

test('preview starts without draft content and cannot be cached/indexed', async () => {
  const data = await loadBlog('/blog/preview', config, () => { throw new Error('Must not fetch drafts'); });
  const res = await request('/blog/preview', { data });
  assert.equal(res.headers['X-Robots-Tag'], 'noindex, nofollow');
  assert.equal(res.headers['Cache-Control'], 'no-store');
  assert.doesNotMatch(res.body, /A real article body/);
});

test('public queries select the published perspective and exclude drafts, versions and future dates', async () => {
  assert.match(PUBLISHED_FILTER, /drafts/);
  assert.match(PUBLISHED_FILTER, /versions/);
  assert.match(PUBLISHED_FILTER, /dateTime\(publishedAt\) <= dateTime\(now\(\)\)/);
  await querySanity('query', { slug: 'a"b' }, config, async url => {
    assert.equal(url.searchParams.get('perspective'), 'published');
    assert.equal(url.searchParams.get('$slug'), JSON.stringify('a"b'));
    assert.equal(url.protocol, 'https:');
    return { ok: true, json: async () => ({ result: [] }) };
  });
});

test('unconfigured blog is empty and does not query a placeholder project', async () => {
  const data = await loadBlog('/blog', getConfig({}), () => { throw new Error('Unexpected API request'); });
  assert.equal(data.kind, 'index');
  assert.deepEqual(data.posts, []);
  assert.equal((await loadBlog('/blog/not-here', getConfig({}))).kind, 'notFound');
});

test('RSS and sitemap escape content and include actual post URLs', async () => {
  const rss = await request('/blog/feed.xml');
  assert.match(rss.headers['Content-Type'], /application\/rss\+xml/);
  assert.match(rss.body, /&lt;script&gt;/);
  assert.match(rss.body, /\/blog\/testing-tools/);
  const sitemap = await request('/blog/sitemap.xml');
  assert.match(sitemap.body, /<lastmod>2026-10-29T01:00:00Z<\/lastmod>/);
});

test('Vercel rewrite requests and HEAD are supported; writes are rejected', async () => {
  const res = await request('/api/blog?path=/blog');
  assert.equal(res.statusCode, 200);
  assert.equal((await request('/blog', { method: 'HEAD' })).body, undefined);
  assert.equal((await request('/blog', { method: 'POST' })).statusCode, 405);
});

test('links reject executable schemes and malformed image assets fail safely', () => {
  assert.equal(safeUrl('javascript:alert(1)'), undefined);
  assert.equal(safeUrl('data:text/html,hello'), undefined);
  assert.equal(safeUrl('https://example.com'), 'https://example.com/');
  assert.equal(imageUrl({ asset: {} }, config), undefined);
  assert.equal(readingTime([]), 1);
});

test('hosted preview trusts only the configured Studio and dashboard origins', () => {
  assert.deepEqual(studioOrigins({ studioUrl: 'https://notebook.sanity.studio/', studioPreviewOrigin: 'https://www.sanity.io/@workspace/studio/example' }), ['https://notebook.sanity.studio', 'https://www.sanity.io']);
  assert.deepEqual(studioOrigins({ studioUrl: 'https://notebook.sanity.studio/', studioPreviewOrigin: 'javascript:alert(1)' }), ['https://notebook.sanity.studio']);
  assert.deepEqual(studioOrigins({ studioUrl: 'http://localhost:3333' }), ['http://localhost:3333']);
});
