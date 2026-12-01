import imageUrlBuilder from '@sanity/image-url';

export const BLOG_TITLE = 'Notes on building';
export const BLOG_DESCRIPTION = 'Field notes on developer tools, AI systems, and the things learned along the way.';
export const AUTHOR = 'Dhanush Shenoy H';

export function studioOrigins(config) {
  return [...new Set([config.studioUrl, config.studioPreviewOrigin].flatMap(value => {
    try {
      const url = new URL(value);
      return ['http:', 'https:'].includes(url.protocol) ? [url.origin] : [];
    } catch {
      return [];
    }
  }))];
}

export function safeUrl(value) {
  if (typeof value !== 'string') return undefined;
  try {
    const url = new URL(value);
    return ['https:', 'http:', 'mailto:'].includes(url.protocol) ? url.href : undefined;
  } catch {
    return undefined;
  }
}

export function imageUrl(image, config, width = 1400) {
  if (!image?.asset || !config?.projectId || !config?.dataset) return undefined;
  try {
    return imageUrlBuilder(config).image(image).width(width).fit('max').auto('format').quality(85).url();
  } catch {
    return undefined;
  }
}

export function plainText(body = []) {
  return body.filter(block => block._type === 'block').map(block =>
    (block.children || []).map(child => child.text || '').join('')
  ).join(' ');
}

export function readingTime(body) {
  return Math.max(1, Math.ceil(plainText(body).trim().split(/\s+/).filter(Boolean).length / 220));
}

export function formatDate(value) {
  if (!value || Number.isNaN(new Date(value).getTime())) return '';
  return new Intl.DateTimeFormat('en', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' }).format(new Date(value));
}

export function postPath(post) {
  return `/blog/${encodeURIComponent(post.slug?.current || post.slug || '')}`;
}

export function headingId(block) {
  return `section-${block._key}`;
}

export function headings(body = []) {
  return body.filter(block => block._type === 'block' && ['h2', 'h3'].includes(block.style))
    .map(block => ({ id: headingId(block), text: plainText([block]), level: block.style }));
}
