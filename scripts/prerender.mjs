import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { paths, render } from '../dist-server/entry-static.js';

const template = await readFile('dist/index.html', 'utf8');
for (const path of paths) {
  const file = path === '/' ? 'dist/index.html' : `dist${path}.html`;
  const { head, html } = render(path);
  const page = template
    .replace('</head>', () => `  ${head}\n  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${html}</div>`);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, page);
}
