import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import {
  PROFILE, SKILLS_CATEGORIZED, EXPERIENCES, PROJECTS, EDUCATION,
  CERTIFICATIONS, ACHIEVEMENTS, LEADERSHIP,
} from '../src/data/portfolioData.js';

const out = resolve('public', PROFILE.resumeUrl.replace(/^\//, ''));
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const bare = (url) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
const link = (url, text = bare(url)) => `<a href="${url}">${esc(text)}</a>`;
const list = (items) => `<ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;
const section = (title, body) => `<section><h2>${title}</h2>${body}</section>`;

const contact = [
  esc(PROFILE.location),
  link(`mailto:${PROFILE.email}`, PROFILE.email),
  esc(PROFILE.phone),
  link(PROFILE.website),
  link(PROFILE.github),
  link(PROFILE.linkedin),
].map((c) => `<span class="c">${c}</span>`).join('<span class="sep">|</span>');

const html = `<!doctype html><html><head><meta charset="utf-8"><title>${esc(PROFILE.name.first)} ${esc(PROFILE.name.last)} – Resume</title>
<style>
@page { size: A4; margin: 9mm 12mm; }
* { margin: 0; padding: 0; box-sizing: border-box; }
body { font-family: Inter, 'Liberation Sans', Arial, sans-serif; font-size: 9pt; line-height: 1.3; color: #1a1a1a; }
a { color: inherit; text-decoration: none; }
header { text-align: center; margin-bottom: 7pt; }
h1 { font-size: 19pt; letter-spacing: 0.06em; font-weight: 700; }
.title { font-size: 10.5pt; font-weight: 500; color: #1f3a68; margin-top: 1pt; }
.contact { font-size: 8.3pt; color: #333; margin-top: 3pt; }
.contact span.c { white-space: nowrap; }
.sep { color: #999; margin: 0 5pt; }
section { margin-top: 6pt; }
h2 { font-size: 9.6pt; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: #1f3a68;
     border-bottom: 0.8pt solid #1f3a68; padding-bottom: 1.5pt; margin-bottom: 3.5pt; }
p.summary { text-align: justify; }
.skills { display: grid; grid-template-columns: 1fr 1fr; column-gap: 14pt; row-gap: 1pt; }
.skills b { font-weight: 600; }
.row { display: flex; justify-content: space-between; align-items: baseline; gap: 8pt; }
.row .when { white-space: nowrap; color: #333; font-size: 8.6pt; }
.item { margin-bottom: 3.5pt; }
.item:last-child { margin-bottom: 0; }
.name { font-weight: 600; }
.sub { color: #444; }
.stack { color: #444; font-style: italic; }
ul { margin: 1.5pt 0 0 11pt; }
li { margin-bottom: 0.5pt; padding-left: 1pt; }
.links { font-size: 8.4pt; color: #1f3a68; margin-top: 1pt; }
.links a { text-decoration: underline; text-underline-offset: 1.5pt; }
</style></head><body>
<header>
  <h1>${esc(PROFILE.name.first.toUpperCase())} ${esc(PROFILE.name.last.toUpperCase())}</h1>
  <div class="title">${esc(PROFILE.resumeRole)}</div>
  <div class="contact">${contact}</div>
</header>
${section('Professional Summary', `<p class="summary">${esc(PROFILE.summary)}</p>`)}
${section('Technical Skills', `<div class="skills">${SKILLS_CATEGORIZED.map((c) => `<div><b>${esc(c.cat)}:</b> ${esc(c.items.join(', '))}</div>`).join('')}</div>`)}
${section('Experience', EXPERIENCES.map((e) => `<div class="item">
  <div class="row"><div><span class="name">${esc(e.role)}</span> <span class="sub">— ${esc(e.company)}${e.companyNote ? ` (${esc(e.companyNote)})` : ''}</span></div><span class="when">${esc(e.period)}</span></div>
  ${list((e.resumeBullets ?? e.bullets).map(esc))}</div>`).join(''))}
${section('Projects', PROJECTS.filter((p) => p.featured).map((p) => `<div class="item">
  <div class="row"><div><span class="name">${esc(p.title)}</span> <span class="sub">— ${esc(p.subtitle)}</span></div><span class="stack">${esc(p.tags.join(', '))}</span></div>
  ${list(p.bullets.map(esc))}
  <div class="links">Live Demo: ${link(p.live, p.liveLabel || bare(p.live))}<span class="sep">|</span>${p.github ? `GitHub: ${link(p.github)}` : 'Source: private repository'}</div></div>`).join(''))}
${section('Education', EDUCATION.map((e) => `<div class="item">
  <div class="row"><div><span class="name">${esc(e.degree)}</span> <span class="sub">— ${esc(e.institution)}</span></div><span class="when">${esc(e.period)}<span class="sep">|</span>${esc(e.note)}</span></div></div>`).join(''))}
${section('Certifications', list(CERTIFICATIONS.map((c) => `<span class="name">${esc(c.title)}</span> – ${esc(c.org)} (${esc(c.year)})`)))}
${section('Achievements & Activities', list([
  ...ACHIEVEMENTS.map((a) => `<span class="name">${esc(a.title)}</span> – ${esc(a.org)} (${esc(a.year)}). ${esc(a.desc)}`),
  ...LEADERSHIP.map((l) => `<span class="name">${esc(l.role)}</span> – ${esc(l.org)} (${esc(l.period)}). ${esc(l.desc)}`),
]))}
</body></html>`;

const dir = mkdtempSync(join(tmpdir(), 'resume-'));
const htmlPath = join(dir, 'resume.html');
writeFileSync(htmlPath, html);
if (process.argv.includes('--html')) writeFileSync(out.replace(/\.pdf$/, '.html'), html);
const browser = process.env.CHROME_BIN || 'chromium-browser';
execFileSync(browser, [
  '--headless=new', '--disable-gpu', '--no-pdf-header-footer',
  `--print-to-pdf=${out}`, `file://${htmlPath}`,
], { stdio: ['ignore', 'ignore', 'ignore'] });
rmSync(dir, { recursive: true, force: true });
const pages = execFileSync('pdfinfo', [out]).toString().match(/Pages:\s+(\d+)/)[1];
console.log(`Wrote ${out} (${pages} page${pages === '1' ? '' : 's'})`);
if (pages !== '1') process.exitCode = 1;
execFileSync('pdftoppm', ['-r', '72', '-png', '-singlefile', out, resolve('public', 'resume-preview')]);
