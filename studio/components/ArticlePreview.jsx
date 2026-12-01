import { useEffect, useRef, useState } from 'react';

export default function ArticlePreview({ document }) {
  const frame = useRef(null);
  const [width, setWidth] = useState('100%');
  const previewUrl = new URL('/blog/preview', import.meta.env.SANITY_STUDIO_PREVIEW_URL || 'http://localhost:5173');
  const origin = previewUrl.origin;
  const post = document.displayed;

  useEffect(() => {
    const send = () => frame.current?.contentWindow?.postMessage({ type: 'portfolio:preview', post }, origin);
    const ready = event => {
      if (event.origin === origin && event.source === frame.current?.contentWindow && event.data?.type === 'portfolio:preview-ready') send();
    };
    window.addEventListener('message', ready);
    send();
    return () => window.removeEventListener('message', ready);
  }, [post, origin]);

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: '#20221e' }}>
      <div style={{ padding: 12, display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap', color: '#f0f1e9', fontFamily: 'sans-serif', fontSize: 13 }}>
        <label>Preview size <select value={width} onChange={event => setWidth(event.target.value)} style={{ marginLeft: 8, padding: 6 }}><option value="100%">Desktop</option><option value="390px">Mobile</option></select></label>
        <span>Draft preview — changes appear as you write.</span>
      </div>
      <iframe ref={frame} title="Article preview" src={previewUrl.href} style={{ width, maxWidth: '100%', flex: 1, minHeight: 500, margin: '0 auto', border: 0 }} />
    </div>
  );
}
