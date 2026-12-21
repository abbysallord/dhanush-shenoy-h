import { renderToString } from 'react-dom/server';
import { HelmetProvider } from 'react-helmet-async';
import App, { pages } from './App';

export const paths = Object.keys(pages);

export function render(path) {
  const context = {};
  const html = renderToString(<HelmetProvider context={context}><App path={path} /></HelmetProvider>);
  const head = ['title', 'meta', 'link', 'script'].map(key => context.helmet[key].toString()).join('\n    ');
  return { head, html };
}
