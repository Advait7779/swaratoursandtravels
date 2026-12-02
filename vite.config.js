import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const pages = [
  'index.html',
  'tours/index.html',
  'fleet/index.html',
  'about/index.html',
  'contact/index.html',
  '404.html',
]

function seoBuildPlugin() {
  const siteUrl = (process.env.VITE_SITE_URL || '').trim().replace(/\/+$/, '')

  return {
    name: 'swara-seo-build',
    transformIndexHtml(html, ctx) {
      const rel = ctx.path.replace(/^\/?/, '/').replace(/index\.html$/, '')
      const routePath = rel.endsWith('/') ? rel : `${rel}/`
      if (!siteUrl) {
        return html
          .replace(/\s*<link rel="canonical"[^>]*>/g, '')
          .replace(/\s*<meta property="og:url"[^>]*>/g, '')
          .replace(/__SITE_URL__/g, '')
      }
      return html
        .replace(/__SITE_URL__/g, siteUrl)
        .replace(
          /(<meta property="og:url" content=")[^"]*(")/,
          `$1${siteUrl}${routePath === '//' ? '/' : routePath}$2`,
        )
    },
    closeBundle() {
      if (!siteUrl) return
      const distDir = resolve(import.meta.dirname, 'dist')
      for (const file of ['robots.txt', 'sitemap.xml']) {
        const target = resolve(distDir, file)
        try {
          const text = readFileSync(target, 'utf8')
          const updated =
            file === 'robots.txt'
              ? text.replace(/Sitemap:\s*\//g, `Sitemap: ${siteUrl}/`)
              : text.replace(/<loc>\//g, `<loc>${siteUrl}/`)
          writeFileSync(target, updated, 'utf8')
        } catch {
          // Ignore missing optional file
        }
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), seoBuildPlugin()],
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
