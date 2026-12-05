import { readFileSync, rmSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { build, defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const pages = [
  'index.html',
  'tours/index.html',
  'fleet/index.html',
  'about/index.html',
  'contact/index.html',
  '404.html',
]

const prerenderRoutes = [
  { route: '/', file: 'index.html' },
  { route: '/tours/', file: 'tours/index.html' },
  { route: '/fleet/', file: 'fleet/index.html' },
  { route: '/about/', file: 'about/index.html' },
  { route: '/contact/', file: 'contact/index.html' },
  { route: '/404.html', file: '404.html' },
]

function seoAndPrerenderPlugin() {
  const siteUrl = (process.env.VITE_SITE_URL || '').trim().replace(/\/+$/, '')
  const googleVerification = (process.env.VITE_GOOGLE_VERIFICATION || '').trim()

  return {
    name: 'swara-seo-prerender',
    transformIndexHtml(html, ctx) {
      const rel = ctx.path.replace(/^\/?/, '/').replace(/index\.html$/, '')
      const routePath = rel.endsWith('/') ? rel : `${rel}/`
      let out = html

      if (googleVerification && !out.includes('name="google-site-verification"')) {
        out = out.replace(
          /<meta name="robots"/,
          `<meta name="google-site-verification" content="${googleVerification}" />\n    <meta name="robots"`,
        )
      }

      if (!siteUrl) {
        return out
          .replace(/\s*<link rel="canonical"[^>]*>/g, '')
          .replace(/\s*<meta property="og:url"[^>]*>/g, '')
          .replace(/__SITE_URL__/g, '')
      }
      return out
        .replace(/__SITE_URL__/g, siteUrl)
        .replace(
          /(<meta property="og:url" content=")[^"]*(")/,
          `$1${siteUrl}${routePath === '//' ? '/' : routePath}$2`,
        )
    },
    async closeBundle() {
      const rootDir = import.meta.dirname
      const distDir = resolve(rootDir, 'dist')

      if (siteUrl) {
        for (const file of ['robots.txt', 'sitemap.xml']) {
          const target = resolve(distDir, file)
          try {
            const text = readFileSync(target, 'utf8')
            const updated =
              file === 'robots.txt'
                ? text.replace(/Sitemap:\s*\//g, `Sitemap: ${siteUrl}/`)
                : text
                    .replace(/<loc>\//g, `<loc>${siteUrl}/`)
                    .replace(/<image:loc>\//g, `<image:loc>${siteUrl}/`)
            writeFileSync(target, updated, 'utf8')
          } catch {
            // Ignore missing optional file
          }
        }
      }

      const ssrOutDir = resolve(rootDir, '.ssr-tmp')
      try {
        await build({
          configFile: false,
          plugins: [react()],
          logLevel: 'silent',
          build: {
            ssr: resolve(rootDir, 'src/entry-server.jsx'),
            outDir: ssrOutDir,
            emptyOutDir: true,
          },
        })
        const ssrModule = await import(pathToFileURL(resolve(ssrOutDir, 'entry-server.js')).href)
        for (const { route, file } of prerenderRoutes) {
          const targetHtml = resolve(distDir, file)
          const html = readFileSync(targetHtml, 'utf8')
          const rendered = ssrModule.render(route)
          const updatedHtml = html.replace('<div id="root"></div>', `<div id="root">${rendered}</div>`)
          writeFileSync(targetHtml, updatedHtml, 'utf8')
        }
      } finally {
        rmSync(ssrOutDir, { recursive: true, force: true })
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), seoAndPrerenderPlugin()],
  preview: {
    host: true,
    port: Number(process.env.PORT) || 4173,
    allowedHosts: true,
  },
  build: {
    rollupOptions: {
      input: pages.map((page) => resolve(import.meta.dirname, page)),
    },
  },
})
