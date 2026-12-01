import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { resolve, extname } from 'node:path';
import { loadEnv } from 'vite';
import { render } from '../dist-server/entry-server.js';
import { createBlogHandler } from './blog-handler.js';

const root = resolve('dist');
const handler = createBlogHandler({ render, env: { ...process.env, ...loadEnv('production', process.cwd(), '') }, template: await readFile(resolve(root, 'blog.html'), 'utf8') });
const types = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.pdf': 'application/pdf', '.xml': 'application/xml', '.txt': 'text/plain' };
const port = Number(process.env.PORT || 4173);

createServer(async (req, res) => {
  const pathname = new URL(req.url, 'http://localhost').pathname;
  if (pathname === '/blog' || pathname.startsWith('/blog/')) return handler(req, res);
  const path = resolve(root, `.${pathname === '/' ? '/index.html' : pathname}`);
  if (!path.startsWith(`${root}/`)) { res.statusCode = 403; return res.end(); }
  try {
    const file = await readFile(path);
    res.setHeader('Content-Type', types[extname(path)] || 'application/octet-stream');
    res.end(file);
  } catch { res.statusCode = 404; res.end('Not found'); }
}).listen(port, '127.0.0.1', () => console.log(`Production preview: http://localhost:${port}`));
