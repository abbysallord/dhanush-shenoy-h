import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { render } from '../dist-server/entry-server.js';
import { createBlogHandler } from '../server/blog-handler.js';

export default createBlogHandler({
  render,
  template: readFileSync(join(process.cwd(), 'dist/blog.html'), 'utf8'),
});
