import React from 'react';
import { renderToString } from 'react-dom/server';
import Blog from './Blog';
import { AUTHOR, BLOG_DESCRIPTION, BLOG_TITLE, imageUrl, postPath } from './content';

export const escapeHtml = value => String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]));
export const serialize = value => JSON.stringify(value).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');

export function render(data) {
  const { post, config, kind } = data;
  const title = post ? `${post.seoTitle || post.title} — ${AUTHOR}` : `${BLOG_TITLE} — ${AUTHOR}`;
  const description = post?.seoDescription || post?.excerpt || BLOG_DESCRIPTION;
  const url = `${config.siteUrl}${post ? postPath(post) : '/blog'}`;
  const image = post && imageUrl(post.coverImage, config, 1200);
  const noindex = ['preview', 'notFound', 'error'].includes(kind);
  const schema = post ? { '@context': 'https://schema.org', '@type': 'BlogPosting', headline: post.title, description, datePublished: post.publishedAt, dateModified: post._updatedAt || post.publishedAt, author: { '@type': 'Person', '@id': config.siteUrl + '/#person', name: AUTHOR, url: config.siteUrl + '/' }, mainEntityOfPage: url, ...(image ? { image } : {}) } : null;
  const head = `<title>${escapeHtml(title)}</title>
    <meta name="description" content="${escapeHtml(description)}" />
    ${noindex ? '<meta name="robots" content="noindex, nofollow" />' : `<link rel="canonical" href="${escapeHtml(url)}" />`}
    <meta property="og:site_name" content="${escapeHtml(AUTHOR)}" />
    <meta property="og:title" content="${escapeHtml(title)}" />
    <meta property="og:description" content="${escapeHtml(description)}" />
    <meta property="og:type" content="${post ? 'article' : 'website'}" />
    <meta property="og:url" content="${escapeHtml(url)}" />
    <meta name="twitter:card" content="${image ? 'summary_large_image' : 'summary'}" />
    ${image ? `<meta property="og:image" content="${escapeHtml(image)}" /><meta name="twitter:image" content="${escapeHtml(image)}" /><meta property="og:image:alt" content="${escapeHtml(post.coverImage.alt || post.title)}" />` : ''}
    ${post ? `<meta property="article:published_time" content="${escapeHtml(post.publishedAt)}" />` : ''}
    ${schema ? `<script type="application/ld+json">${serialize(schema)}</script>` : ''}`;
  return { head, html: renderToString(<Blog data={data} />), data: `<script id="blog-data" type="application/json">${serialize(data)}</script>` };
}
