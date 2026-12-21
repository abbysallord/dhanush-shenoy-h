import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { paths } from '../dist-server/entry-static.js';
import { SECTIONS } from '../src/lib/sections.js';

const read = file => readFile(new URL('../' + file, import.meta.url), 'utf8');
const sitemap = await read('dist/sitemap.xml');
const { rewrites } = JSON.parse(await read('vercel.json'));

for (const path of paths) {
  test(`prerendered HTML and metadata at ${path}`, async () => {
    const file = path === '/' ? '/index.html' : rewrites.find(rule => rule.source === path)?.destination;
    assert.ok(file);
    const page = await read('dist' + file);
    const url = 'https://www.dshenoyh.in' + path;
    assert.ok(sitemap.includes(`<loc>${url}</loc>`));
    assert.equal(page.match(/<h1\b/g)?.length, 1);
    assert.equal(page.match(/property="og:title"/g)?.length, 1);
    assert.equal(page.match(/name="description"/g)?.length, 1);
    assert.ok(page.includes(`rel="canonical" href="${url}"`));
    assert.ok(page.includes(`property="og:url" content="${url}"`));
    assert.ok(page.includes('href="#main-content"'));
    assert.ok(page.includes('id="main-content"'));
  });
}

test('section shortcuts and the enquiry path are present in reading order', async () => {
  const page = await read('dist/index.html');
  let last = -1;
  for (const { id } of SECTIONS) {
    const position = page.indexOf(`id="${id}"`);
    assert.ok(position > last, id);
    last = position;
  }
  const projects = page.indexOf('id="projects"');
  const services = page.indexOf('id="services"');
  const hero = page.slice(0, projects);
  assert.ok(hero.includes('href="#projects"'));
  assert.ok(hero.includes('href="https://shenoy.anvaya.agency/"'));
  assert.doesNotMatch(hero, /Bill Reminder|Supabase/i);
  assert.ok(page.slice(projects, services).includes('href="/case-studies/bill-reminder"'));
  const pilot = page.slice(services, page.indexOf('id="homelab"'));
  assert.ok(pilot.includes('WhatsApp example'));
  assert.ok(pilot.includes('href="#contact"'));
  assert.ok(!hero.includes('href="/resume"'));
  assert.ok(!sitemap.includes('#'));
});

test('the public profile connects the site and founder', async () => {
  const html = await read('dist/index.html');
  const script = html.match(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/);
  const graph = JSON.parse(script[1])['@graph'];
  const site = graph.find(node => node['@type'] === 'WebSite');
  const profile = graph.find(node => node['@type'] === 'ProfilePage');
  const person = profile.mainEntity;
  assert.equal(person['@type'], 'Person');
  assert.equal(person.name, 'Dhanush Shenoy H');
  assert.equal(person.worksFor.name, 'Anvaya');
  assert.equal(person['@id'], 'https://www.dshenoyh.in/#person');
  assert.equal(profile.isPartOf['@id'], site['@id']);
  assert.equal(site.publisher['@id'], person['@id']);
  assert.equal(site.name, person.name);
  assert.ok(person.sameAs.every(url => html.includes('href="' + url + '"')));
  assert.ok((await read('dist' + new URL(person.image).pathname)).length);
});

test('the portfolio and blog default to daylight before JavaScript loads', async () => {
  for (const file of ['dist/index.html', 'dist/blog.html']) {
    const html = await read(file);
    assert.match(html, /<html[^>]+data-theme="light"/);
    assert.match(html, /name="theme-color" content="#F7F4ED"/);
  }
});
