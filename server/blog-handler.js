import { getConfig, loadBlog } from './content.js';

const xml = value => String(value ?? '').replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[character]));

export function createBlogHandler({ render, template, env, loader = loadBlog }) {
  return async (req, res) => {
    if (!['GET', 'HEAD'].includes(req.method)) {
      res.setHeader('Allow', 'GET, HEAD');
      res.statusCode = 405;
      return res.end('Method not allowed');
    }
    const requestUrl = new URL(req.url, 'http://localhost');
    const path = requestUrl.searchParams.get('path') || requestUrl.pathname;
    const feed = path === '/blog/feed.xml';
    const sitemap = path === '/blog/sitemap.xml';
    let config;
    let data;
    try {
      config = getConfig(env);
      data = await loader(feed || sitemap ? '/blog' : path, config);
    } catch (error) {
      console.error('Blog content unavailable:', error.message);
      config ||= { siteUrl: 'https://www.dshenoyh.in', projectId: '', dataset: 'production', studioUrl: '' };
      data = { kind: 'error', config, posts: [] };
    }
    res.statusCode = data.kind === 'notFound' ? 404 : data.kind === 'error' ? 503 : 200;
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Cache-Control', data.kind === 'preview' || res.statusCode !== 200 ? 'no-store' : 'public, max-age=0, s-maxage=60');
    if (data.kind === 'preview') res.setHeader('X-Robots-Tag', 'noindex, nofollow');
    let body;
    if ((feed || sitemap) && data.kind !== 'error') {
      res.setHeader('Content-Type', feed ? 'application/rss+xml; charset=utf-8' : 'application/xml; charset=utf-8');
      const posts = data.posts;
      const origin = config.siteUrl;
      body = sitemap
        ? `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${xml(origin)}/blog</loc></url>${posts.map(post => `<url><loc>${xml(origin)}/blog/${xml(post.slug.current)}</loc><lastmod>${xml(post._updatedAt || post.publishedAt)}</lastmod></url>`).join('')}</urlset>`
        : `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>Dhanush Shenoy H — Notes on building</title><link>${xml(origin)}/blog</link><description>Field notes on developer tools, AI systems, and lessons from building.</description><language>en</language><atom:link href="${xml(origin)}/blog/feed.xml" rel="self" type="application/rss+xml"/>${posts.map(post => `<item><title>${xml(post.title)}</title><link>${xml(origin)}/blog/${xml(post.slug.current)}</link><guid isPermaLink="true">${xml(origin)}/blog/${xml(post.slug.current)}</guid><description>${xml(post.excerpt)}</description><pubDate>${xml(new Date(post.publishedAt).toUTCString())}</pubDate></item>`).join('')}</channel></rss>`;
    } else {
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      const page = render(data);
      const source = typeof template === 'function' ? await template(path) : template;
      body = source.replace('<!--blog-head-->', () => page.head).replace('<!--blog-html-->', () => page.html).replace('<!--blog-data-->', () => page.data);
    }
    res.end(req.method === 'HEAD' ? undefined : body);
  };
}
