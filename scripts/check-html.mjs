import fs from 'node:fs'
import path from 'node:path'

const dist = 'dist'
const files = [
  'index.html',
  'about.html',
  'contact.html',
  'legal/privacy-policy.html',
  'legal/terms-and-conditions.html',
  'legal/refund-policy.html',
  'legal/fair-usage-policy.html',
  'legal/cookie-policy.html',
]

for (const file of files) {
  const html = fs.readFileSync(path.join(dist, file), 'utf8')
  const robots = (html.match(/name="robots" content="([^"]+)"/g) || []).length
  const ld = html.match(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/)
  const headEnd = html.indexOf('</head>')
  const ldAt = html.indexOf('application/ld+json')
  let jsonOk = false
  if (ld) {
    try {
      JSON.parse(ld[1])
      jsonOk = true
    } catch (error) {
      console.log(file, 'JSON parse failed', error.message, ld[1].slice(0, 180))
    }
  }
  console.log(file, {
    robots,
    jsonOk,
    jsonInHead: ldAt > -1 && ldAt < headEnd,
    preloadInHead: html.indexOf('rel="preload"') < headEnd,
    scope: /class="pd-(home|legal)"/.exec(html)?.[1],
    ico: file.includes('privacy') ? html.includes('[ICO REGISTRATION NUMBER]') : true,
  })
}

console.log('robots.txt', fs.readFileSync('dist/robots.txt', 'utf8').includes('Disallow') ? 'HAS DISALLOW' : 'open')
console.log('sitemap', fs.existsSync('dist/sitemap.xml'))
