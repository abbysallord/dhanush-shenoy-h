export const POST_FIELDS = `_id, _updatedAt, title, slug, excerpt, publishedAt, tags, coverImage, body, seoTitle, seoDescription`;
export const LIST_FIELDS = `_id, _updatedAt, title, slug, excerpt, publishedAt, tags, coverImage, "wordCount": count(string::split(pt::text(body), " "))`;
export const PUBLISHED_FILTER = `_type == "post" && !(_id in path("drafts.**")) && !(_id in path("versions.**")) && defined(slug.current) && defined(publishedAt) && dateTime(publishedAt) <= dateTime(now())`;

export function getConfig(env = process.env) {
  const projectId = env.SANITY_PROJECT_ID || '';
  const dataset = env.SANITY_DATASET || 'production';
  const siteUrl = (env.SITE_URL || 'https://www.dshenoyh.in').replace(/\/$/, '');
  const studioUrl = env.SANITY_STUDIO_URL || '';
  const studioPreviewOrigin = env.SANITY_STUDIO_PREVIEW_ORIGIN || '';
  if (projectId && !/^[a-z0-9-]+$/.test(projectId)) throw new Error('Invalid Sanity project ID');
  if (!/^[a-z0-9_-]+$/.test(dataset)) throw new Error('Invalid Sanity dataset');
  return { projectId, dataset, siteUrl, studioUrl, studioPreviewOrigin };
}

export async function querySanity(query, params, config, fetcher = fetch) {
  const url = new URL(`https://${config.projectId}.api.sanity.io/v2025-02-19/data/query/${config.dataset}`);
  url.searchParams.set('query', query);
  url.searchParams.set('perspective', 'published');
  for (const [key, value] of Object.entries(params)) url.searchParams.set(`$${key}`, JSON.stringify(value));
  const response = await fetcher(url, { signal: AbortSignal.timeout(8000) });
  if (!response.ok) throw new Error(`Sanity request failed (${response.status})`);
  const data = await response.json();
  if (data.error) throw new Error('Sanity returned a query error');
  return data.result;
}

export async function loadBlog(pathname, config, fetcher = fetch) {
  const path = pathname.replace(/\/$/, '') || '/blog';
  if (path === '/blog/preview') return { kind: 'preview', config, posts: [] };
  if (path === '/blog') {
    const posts = config.projectId
      ? await querySanity(`*[${PUBLISHED_FILTER}] | order(publishedAt desc) {${LIST_FIELDS}}`, {}, config, fetcher)
      : [];
    return { kind: 'index', config, posts };
  }
  const match = path.match(/^\/blog\/([a-z0-9]+(?:-[a-z0-9]+)*)$/);
  if (!match || !config.projectId) return { kind: 'notFound', config, posts: [] };
  const post = await querySanity(`*[${PUBLISHED_FILTER} && slug.current == $slug][0] {${POST_FIELDS}}`, { slug: match[1] }, config, fetcher);
  if (!post) return { kind: 'notFound', config, posts: [] };
  const posts = await querySanity(`*[${PUBLISHED_FILTER} && _id != $id] | order(count(tags[@ in $tags]) desc, publishedAt desc)[0...2] {${LIST_FIELDS}}`, { id: post._id, tags: post.tags || [] }, config, fetcher);
  return { kind: 'article', config, post, posts };
}
