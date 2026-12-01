import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { resolve, extname } from 'node:path';
import { render } from '../dist-server/entry-server.js';
import { createBlogHandler } from '../server/blog-handler.js';
import { fixturePosts } from './blog-fixtures.js';

const root = resolve('dist');
const config = { projectId: '', dataset: 'production', siteUrl: 'http://127.0.0.1:4174', studioUrl: 'http://127.0.0.1:4174' };
const handler = createBlogHandler({
  render, template: await readFile(resolve(root, 'blog.html'), 'utf8'),
  loader: async path => path === '/blog/preview' ? { kind: 'preview', config, posts: [] }
    : path === '/blog' ? { kind: 'index', config, posts: fixturePosts }
    : fixturePosts.some(post => path === `/blog/${post.slug.current}`)
      ? { kind: 'article', config, post: fixturePosts.find(post => path === `/blog/${post.slug.current}`), posts: fixturePosts.filter(post => path !== `/blog/${post.slug.current}`) }
      : { kind: 'notFound', config, posts: [] },
});
const types = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.svg': 'image/svg+xml' };
createServer(async (req, res) => {
  const path = new URL(req.url, config.siteUrl).pathname;
  if (path.startsWith('/blog')) return handler(req, res);
  if (['/mobile', '/preview-test'].includes(path)) {
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    const mobile = path === '/mobile';
    return res.end(`<!doctype html><html><head><title>Blog layout test</title></head><body style="margin:0;background:#292b26;color:white;font:14px sans-serif"><p style="padding:12px">Local test fixture · ${mobile ? '390px viewport' : 'Draft preview handshake'}</p><iframe id="preview" title="${mobile ? 'Mobile article' : 'Draft preview'}" src="${mobile ? '/blog/testing-a-developer-tool' : '/blog/preview'}" style="width:${mobile ? '390px' : '100%'};max-width:100%;height:calc(100vh - 60px);border:0;display:block;margin:auto"></iframe>${mobile ? '' : `<script>window.addEventListener('message',e=>{if(e.origin===location.origin&&e.data.type==='portfolio:preview-ready')document.querySelector('iframe').contentWindow.postMessage({type:'portfolio:preview',post:${JSON.stringify(fixturePosts[0])}},location.origin)})</script>`}</body></html>`);
  }
  const file = resolve(root, `.${path}`);
  if (!file.startsWith(`${root}/`)) { res.statusCode = 403; return res.end(); }
  try { const data = await readFile(file); res.setHeader('Content-Type', types[extname(file)] || 'application/octet-stream'); res.end(data); }
  catch { res.statusCode = 404; res.end('Not found'); }
}).listen(4174, '127.0.0.1', () => console.log('UI test fixtures: http://127.0.0.1:4174/blog'));
