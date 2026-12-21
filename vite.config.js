import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { createBlogHandler } from './server/blog-handler.js'

export default defineConfig(({ mode, isSsrBuild }) => ({
  ssr: { noExternal: ['react-helmet-async'] },
  build: isSsrBuild ? {
    copyPublicDir: false,
    rollupOptions: {
      input: { 'entry-server': resolve('src/blog/entry-server.jsx'), 'entry-static': resolve('src/entry-static.jsx') },
    },
  } : {
    rollupOptions: {
      input: { main: resolve('index.html'), blog: resolve('blog.html') },
    },
  },
  plugins: [react(), {
    name: 'portfolio-blog',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const path = new URL(req.url, 'http://localhost').pathname
        if (path !== '/blog' && !path.startsWith('/blog/')) return next()
        try {
          const { render } = await server.ssrLoadModule('/src/blog/entry-server.jsx')
          const handler = createBlogHandler({
            render,
            env: { ...process.env, ...loadEnv(mode, process.cwd(), '') },
            template: async () => server.transformIndexHtml(path, await readFile('blog.html', 'utf8')),
          })
          await handler(req, res)
        } catch (error) { next(error) }
      })
    },
  }],
}))
