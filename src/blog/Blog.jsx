import { toggleTheme } from '../lib/theme';
import LogoMark from '../components/LogoMark';
import { useEffect, useState } from 'react';
import ArticleBody, { BlogImage } from './ArticleBody';
import { AUTHOR, BLOG_DESCRIPTION, BLOG_TITLE, formatDate, headings, imageUrl, postPath, readingTime, studioOrigins } from './content';
import './blog.css';

function PostCard({ post, config, featured = false }) {
  const cover = imageUrl(post.coverImage, config, featured ? 1200 : 640);
  return (
    <article className={`blog-post-card${featured ? ' blog-featured' : ''}`}>
      {cover && <a href={postPath(post)} tabIndex={-1} aria-hidden="true" className="blog-card-image"><img src={cover} alt="" loading={featured ? 'eager' : 'lazy'} /></a>}
      <div className="blog-card-copy">
        <div className="blog-meta"><time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time><span>{post.wordCount != null ? Math.max(1, Math.ceil(post.wordCount / 220)) : readingTime(post.body)} min read</span></div>
        <h2><a href={postPath(post)}>{post.title}</a></h2>
        <p>{post.excerpt}</p>
        <div className="blog-tags">{post.tags?.map(tag => <span key={tag}>{tag}</span>)}</div>
      </div>
    </article>
  );
}

function Index({ posts, config }) {
  const [search, setSearch] = useState('');
  const [topicsOpen, setTopicsOpen] = useState(false);
  const [tag, setTag] = useState('All');
  const tags = [...new Set(posts.flatMap(post => post.tags || []))].sort();
  const filtered = posts.filter(post =>
    (tag === 'All' || post.tags?.includes(tag)) &&
    `${post.title} ${post.excerpt} ${(post.tags || []).join(' ')}`.toLowerCase().includes(search.trim().toLowerCase())
  );
  const hasFilter = search.trim() || tag !== 'All';

  return (
    <>
      <header className="blog-intro">
        <p className="blog-byline">Notebook / {AUTHOR}</p>
        <h1>Notes on <em>building</em><span aria-hidden="true">.</span></h1>
        <p className="blog-deck">{BLOG_DESCRIPTION}</p>
      </header>
      {posts.length > 0 ? <>
        <div className="blog-tools">
          <div className="blog-topics">
            <button type="button" className="blog-topics-toggle" aria-controls="blog-filters" aria-expanded={topicsOpen} onClick={() => setTopicsOpen(!topicsOpen)}>
              Topics{tag !== 'All' && ` · ${tag}`} {topicsOpen ? '−' : '+'}
            </button>
            <div id="blog-filters" className="blog-filters" role="group" aria-label="Filter articles by topic">
              {['All', ...tags].map(item => <button key={item} type="button" aria-pressed={tag === item} onClick={() => setTag(item)}>{item}</button>)}
            </div>
          </div>
          <label className="blog-search"><span className="blog-sr-only">Search articles</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="10" cy="10" r="6" stroke="currentColor" strokeWidth="1.5" /><path d="m15 15 5 5" stroke="currentColor" strokeWidth="1.5" /></svg><input type="search" placeholder="Find a note…" value={search} onChange={event => setSearch(event.target.value)} /></label>
        </div>
        <p className="blog-result-count" role="status">{filtered.length} {filtered.length === 1 ? 'article' : 'articles'}{hasFilter ? ' found' : ''}</p>
        {filtered.length ? <div className="blog-posts">{filtered.map((post, index) => <PostCard key={post._id} post={post} config={config} featured={index === 0 && !hasFilter} />)}</div>
          : <div className="blog-empty"><h2>No notes match that search.</h2><p>Try another topic or a shorter search.</p><button type="button" onClick={() => { setSearch(''); setTag('All'); }}>Clear filters</button></div>}
      </> : <div className="blog-empty blog-first-note"><span className="blog-empty-mark" aria-hidden="true" /><h2>A blank page. A good place to start.</h2><p>The first notes are on their way. Until then, take a look at what I’ve been building.</p><a href="/#projects">Explore my projects <span aria-hidden="true">↗</span></a></div>}
    </>
  );
}

function Share({ post, config }) {
  const [status, setStatus] = useState('');
  async function share() {
    try {
      await navigator.clipboard.writeText(`${config.siteUrl}${postPath(post)}`);
      setStatus('Link copied');
    } catch {
      setStatus('Copy the address from your browser to share this post.');
    }
  }
  return <div className="blog-share"><button type="button" onClick={share}>Copy article link <span aria-hidden="true">↗</span></button><span role="status">{status}</span></div>;
}

export function Article({ post, config, preview = false }) {
  const outline = headings(post.body);
  return (
    <article className="blog-article">
      <header className="blog-article-header">
        <a className="blog-back" href="/blog">← All notes</a>
        <div className="blog-tags">{post.tags?.map(tag => <span key={tag}>{tag}</span>)}</div>
        <h1>{post.title || 'Untitled note'}</h1>
        {post.excerpt && <p className="blog-deck">{post.excerpt}</p>}
        <div className="blog-author-row"><span className="blog-avatar" aria-hidden="true">DS</span><div><span>{AUTHOR}</span><div className="blog-meta">{post.publishedAt && <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>}<span>{readingTime(post.body)} min read</span></div></div></div>
      </header>
      {post.coverImage && <div className="blog-cover"><BlogImage value={post.coverImage} config={config} eager /></div>}
      <div className="blog-article-layout">
        {outline.length > 1 && <aside className="blog-toc"><details open><summary>In this note</summary><nav aria-label="Table of contents">{outline.map(item => <a key={item.id} href={`#${item.id}`} className={item.level === 'h3' ? 'blog-toc-nested' : undefined}>{item.text}</a>)}</nav></details></aside>}
        <div className="blog-article-content">
          <ArticleBody body={post.body} config={config} />
          {!preview && <div className="blog-article-end"><p>Thanks for reading.</p><p>Have a different take, or working on something similar? <a href="mailto:dshenoyh@gmail.com">I’d love to hear about it.</a></p><Share post={post} config={config} /></div>}
        </div>
      </div>
    </article>
  );
}

function Preview({ config }) {
  const [post, setPost] = useState(null);
  useEffect(() => {
    if (!config.studioUrl || window.parent === window) return;
    const origins = studioOrigins(config);
    let parentOrigin;
    try { parentOrigin = new URL(document.referrer).origin; } catch {}
    const origin = origins.includes(parentOrigin) ? parentOrigin : origins[0];
    if (!origin) return;
    const receive = event => {
      if (!origins.includes(event.origin) || event.source !== window.parent || event.data?.type !== 'portfolio:preview') return;
      const next = event.data.post;
      if (next?._type !== 'post' || (next.body && !Array.isArray(next.body))) return;
      setPost(next);
    };
    window.addEventListener('message', receive);
    window.parent.postMessage({ type: 'portfolio:preview-ready' }, origin);
    return () => window.removeEventListener('message', receive);
  }, [config.studioUrl, config.studioPreviewOrigin]);

  return <><div className="blog-preview-banner">Draft preview · Only visible in your writing studio</div>{post ? <Article post={post} config={config} preview /> : <div className="blog-empty"><h1>Your draft preview</h1><p>Open an article’s Preview tab in the writing studio to see it here.</p></div>}</>;
}

function ThemeToggle() {
  return <button type="button" className="blog-theme" onClick={toggleTheme}><span className="blog-theme-dark">Daylight</span><span className="blog-theme-light">Night</span></button>;
}

export default function Blog({ data }) {
  const { kind, config, posts = [] } = data;
  return (
    <div className="blog-shell">
      <a className="blog-skip" href="#blog-main">Skip to content</a>
      <header className="blog-nav"><a className="blog-logo" href="/" aria-label="Dhanush Shenoy H — portfolio"><LogoMark className="blog-logo-mark" /><span className="blog-logo-name">Dhanush Shenoy H</span></a><nav aria-label="Main navigation"><a href="/">Portfolio</a><a href="/blog" aria-current="page">Blog</a><a href="/#services">Work with me <span aria-hidden="true">↗</span></a><ThemeToggle /></nav></header>
      <main id="blog-main" className="blog-main">
        {kind === 'index' && <Index posts={posts} config={config} />}
        {kind === 'article' && <><Article post={data.post} config={config} />{posts.length > 0 && <section className="blog-related" aria-labelledby="related-heading"><h2 id="related-heading">Keep reading</h2><div className="blog-posts">{posts.map(post => <PostCard key={post._id} post={post} config={config} />)}</div></section>}</>}
        {kind === 'preview' && <Preview config={config} />}
        {kind === 'notFound' && <div className="blog-empty"><p className="blog-byline">404</p><h1>This note isn’t here.</h1><p>It may have moved or hasn’t been published yet.</p><a href="/blog">Back to all notes</a></div>}
        {kind === 'error' && <div className="blog-empty"><h1>The notebook is temporarily unavailable.</h1><p>Please try again in a moment.</p><a href="/blog">Try again</a></div>}
      </main>
      <footer className="blog-footer"><a href="/">{AUTHOR}</a><p>Written while building.</p><a href="/blog/feed.xml">RSS feed ↗</a></footer>
    </div>
  );
}
