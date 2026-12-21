import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { resolve, extname } from 'node:path';
import { loadEnv } from 'vite';
import { paths } from '../dist-server/entry-static.js';
import { render } from '../dist-server/entry-server.js';
import { createBlogHandler } from './blog-handler.js';

const root = resolve('dist');
const handler = createBlogHandler({ render, env: { ...process.env, ...loadEnv('production', process.cwd(), '') }, template: () => readFile(resolve(root, 'blog.html'), 'utf8') });
const types = { '.woff2': 'font/woff2', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.html': 'text/html; charset=utf-8', '.js': 'application/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.pdf': 'application/pdf', '.xml': 'application/xml', '.txt': 'text/plain' };
const port = Number(process.env.PORT || 4173);

createServer(async (req, res) => {
  const pathname = new URL(req.url, 'http://localhost').pathname;
  if (pathname === '/blog' || pathname.startsWith('/blog/')) return handler(req, res);
  const route = pathname.replace(/\/$/, '') || '/';
  const filePath = paths.includes(route) ? (route === '/' ? '/index.html' : route + '.html') : pathname;
  const path = resolve(root, `.${filePath}`);
  if (!path.startsWith(`${root}/`)) { res.statusCode = 403; return res.end(); }
  try {
    const file = await readFile(path);
    res.setHeader('Content-Type', types[extname(path)] || 'application/octet-stream');
    res.end(file);
  } catch { res.statusCode = 404; res.end('Not found'); }
}).listen(port, '127.0.0.1', () => console.log(`Production preview: http://localhost:${port}`));
