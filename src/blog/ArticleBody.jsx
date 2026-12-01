import { useState } from 'react';
import { PortableText } from '@portabletext/react';
import Prism from 'prismjs';
import 'prismjs/components/prism-typescript';
import 'prismjs/components/prism-jsx';
import 'prismjs/components/prism-tsx';
import 'prismjs/components/prism-python';
import 'prismjs/components/prism-bash';
import 'prismjs/components/prism-json';
import 'prismjs/components/prism-sql';
import { headingId, imageUrl, safeUrl } from './content';

function CodeBlock({ value }) {
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);
  const language = value.language || 'text';
  const code = value.code || '';
  const grammar = Prism.languages[language];

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setFailed(false);
    } catch {
      setFailed(true);
    }
  }

  return (
    <figure className="blog-code">
      <figcaption>
        <span>{value.filename || language}</span>
        <button type="button" onClick={copy}>{copied ? 'Copied' : 'Copy code'}</button>
      </figcaption>
      <pre tabIndex={0} aria-label={`${language} code`}>
        {grammar
          ? <code dangerouslySetInnerHTML={{ __html: Prism.highlight(code, grammar, language) }} />
          : <code>{code}</code>}
      </pre>
      <span className="blog-sr-only" role="status">{failed ? 'Copy unavailable. Select the code to copy it.' : copied ? 'Code copied.' : ''}</span>
    </figure>
  );
}

export function BlogImage({ value, config, eager = false }) {
  const src = imageUrl(value, config);
  if (!src) return null;
  const dimensions = value.asset._ref?.match(/-(\d+)x(\d+)-/);
  const crop = value.crop || {};
  const width = dimensions ? Number(dimensions[1]) * (1 - (crop.left || 0) - (crop.right || 0)) : undefined;
  const height = dimensions ? Number(dimensions[2]) * (1 - (crop.top || 0) - (crop.bottom || 0)) : undefined;
  return (
    <figure className="blog-image">
      <img src={src} alt={value.alt || ''} width={width} height={height} loading={eager ? 'eager' : 'lazy'} decoding="async"
        srcSet={[480, 800, 1400, 2000].map(width => `${imageUrl(value, config, width)} ${width}w`).join(', ')}
        sizes="(max-width: 800px) calc(100vw - 40px), 780px" />
      {value.caption && <figcaption>{value.caption}</figcaption>}
    </figure>
  );
}

export default function ArticleBody({ body = [], config }) {
  const components = {
    block: {
      h2: ({ value, children }) => <h2 id={headingId(value)}>{children}</h2>,
      h3: ({ value, children }) => <h3 id={headingId(value)}>{children}</h3>,
      blockquote: ({ children }) => <blockquote>{children}</blockquote>,
    },
    types: {
      image: ({ value }) => <BlogImage value={value} config={config} />,
      code: CodeBlock,
      callout: ({ value }) => <aside className="blog-callout"><strong>{value.title || 'Note'}</strong><p>{value.text}</p></aside>,
    },
    marks: {
      link: ({ value, children }) => {
        const href = safeUrl(value.href);
        return href ? <a href={href} rel="noreferrer">{children}</a> : <span>{children}</span>;
      },
    },
  };
  return <div className="blog-prose"><PortableText value={body} components={components} /></div>;
}
