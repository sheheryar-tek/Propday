import react from '@vitejs/plugin-react'
import postcss, { type Rule } from 'postcss'
import { defineConfig, type Plugin } from 'vite'

function scopeName(id: string) {
  const file = id.split('?')[0].replace(/\\/g, '/')
  if (file.endsWith('/styles/home.css')) return 'pd-home'
  if (file.endsWith('/styles/legal.css')) return 'pd-legal'
  return null
}

function prefixSelector(selector: string, scope: string) {
  return selector.split(',').map((part) => {
    const item = part.trim()
    if (item.startsWith(':root')) return item.replace(/:root/g, `html.${scope}`)
    if (/^html\b/.test(item)) return item.replace(/^html\b/, `html.${scope}`)
    if (/^body\b/.test(item)) return item.replace(/^body\b/, `body.${scope}`)
    return `html.${scope} ${item}`
  }).join(',')
}

function scopePropdayCss(): Plugin {
  return {
    name: 'scope-propday-css',
    enforce: 'pre',
    async transform(code, id) {
      const scope = scopeName(id)
      if (!scope) return null
      const result = await postcss([
        {
          postcssPlugin: 'scope-propday',
          Rule(rule: Rule) {
            const parent = rule.parent
            if (parent && parent.type === 'atrule' && parent.name.toLowerCase().includes('keyframes')) return
            rule.selector = prefixSelector(rule.selector, scope)
          },
        },
      ]).process(code, { from: id })
      return { code: result.css, map: null }
    },
  }
}

function robotsAndCleanUrls(): Plugin {
  return {
    name: 'propday-robots',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const path = (req.url || '').split('?')[0]
        if (/^\/sitemap.*\.xml$/.test(path)) {
          res.statusCode = 404
          res.setHeader('Content-Type', 'text/plain; charset=utf-8')
          res.end('Not Found')
          return
        }
        next()
      })
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, res, next) => {
        const raw = req.url || '/'
        const path = raw.split('?')[0]
        const query = raw.includes('?') ? `?${raw.split('?')[1]}` : ''
        if (/^\/sitemap.*\.xml$/.test(path)) {
          res.statusCode = 404
          res.setHeader('Content-Type', 'text/plain; charset=utf-8')
          res.setHeader('X-Robots-Tag', 'noindex, nofollow, noarchive')
          res.end('Not Found')
          return
        }
        const leaf = path.split('/').pop() || ''
        if (path !== '/' && !leaf.includes('.')) {
          req.url = `${path.replace(/\/$/, '')}.html${query}`
        }
        next()
      })
    },
  }
}

const robotsHeader = { 'X-Robots-Tag': 'noindex, nofollow, noarchive' }

export default defineConfig({
  plugins: [react(), scopePropdayCss(), robotsAndCleanUrls()],
  server: { headers: robotsHeader },
  preview: { headers: robotsHeader },
  build: { cssMinify: false },
  ssgOptions: {
    dirStyle: 'flat' as const,
    rootContainerId: 'root',
    onPageRendered(_route: string, html: string) {
      const preloads: string[] = []
      const withoutPreloads = html.replace(/<link rel="preload" as="image" href="[^"]*">/g, (tag) => {
        preloads.push(tag)
        return ''
      })
      if (!preloads.length) return withoutPreloads
      return withoutPreloads.replace('</head>', `${preloads.join('')}</head>`)
    },
  },
})
