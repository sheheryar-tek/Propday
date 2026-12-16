import fs from 'node:fs'
import path from 'node:path'

const sourceRoot = 'C:\\Users\\Super\\Downloads\\propday-site (1)\\propday-site'
const outRoot = 'C:\\propday\\src'

const routes = new Map([
  ['index.html', '/'],
  ['../index.html', '/'],
  ['privacy-policy.html', '/legal/privacy-policy'],
  ['terms-and-conditions.html', '/legal/terms-and-conditions'],
  ['refund-policy.html', '/legal/refund-policy'],
  ['fair-usage-policy.html', '/legal/fair-usage-policy'],
  ['cookie-policy.html', '/legal/cookie-policy'],
  ['legal/privacy-policy.html', '/legal/privacy-policy'],
  ['legal/terms-and-conditions.html', '/legal/terms-and-conditions'],
  ['legal/refund-policy.html', '/legal/refund-policy'],
  ['legal/fair-usage-policy.html', '/legal/fair-usage-policy'],
  ['legal/cookie-policy.html', '/legal/cookie-policy'],
])

function decodeEntities(value) {
  return value
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, '\u00a0')
}

function visibleText(html) {
  return decodeEntities(html.replace(/<!--[\s\S]*?-->/g, '').replace(/<[^>]+>/g, ''))
    .replace(/\s+/g, ' ')
    .trim()
}

function mapHref(href, page) {
  if (href.startsWith('mailto:') || href.startsWith('http://') || href.startsWith('https://')) return null
  if (href === '#') return null
  if (href.startsWith('#') && page !== 'home') return null
  if (href.startsWith('#')) return `/${href}`
  const hashIndex = href.indexOf('#')
  const pathPart = hashIndex === -1 ? href : href.slice(0, hashIndex)
  const hash = hashIndex === -1 ? '' : href.slice(hashIndex + 1)
  const route = routes.get(pathPart)
  if (!route) return null
  if (!hash) return route
  return route === '/' ? `/#${hash}` : `${route}#${hash}`
}

function styleToJsx(style) {
  const decls = []
  for (const part of style.split(';')) {
    if (!part.trim()) continue
    const idx = part.indexOf(':')
    const key = part.slice(0, idx).trim().replace(/-([a-z])/g, (_, c) => c.toUpperCase())
    const val = part.slice(idx + 1).trim()
    decls.push(`${key}: ${JSON.stringify(val)}`)
  }
  return `style={{ ${decls.join(', ')} }}`
}

function toJsxAttrs(attrs) {
  return attrs
    .replace(/\sclass=/g, ' className=')
    .replace(/\sfor=/g, ' htmlFor=')
    .replace(/\sstroke-width=/g, ' strokeWidth=')
    .replace(/\sstroke-linecap=/g, ' strokeLinecap=')
    .replace(/\sstroke-linejoin=/g, ' strokeLinejoin=')
    .replace(/\sstyle="([^"]*)"/g, (_, style) => ` ${styleToJsx(style)}`)
}

const voidTags = new Set(['img', 'input', 'br', 'use', 'path', 'meta', 'link', 'source', 'wbr', 'area', 'col'])

function convertTags(html) {
  return html.replace(/<([A-Za-z][\w:-]*)(\s[^>]*?)?\s*(\/?)>/g, (_, tag, attrs = '', close) => {
    const jsxAttrs = toJsxAttrs(attrs || '')
    if (voidTags.has(tag) || close === '/') return `<${tag}${jsxAttrs} />`
    return `<${tag}${jsxAttrs}>`
  })
}

function replaceAnchors(html, page) {
  return html.replace(/<a\b([^>]*)>([\s\S]*?)<\/a>/g, (full, attrs, inner) => {
    const hrefMatch = attrs.match(/href="([^"]*)"/)
    if (!hrefMatch) return full
    const to = mapHref(hrefMatch[1], page)
    if (to == null) return full
    const rest = attrs.replace(/\s*href="[^"]*"/, '')
    return `<Link to="${to}"${rest}>${inner}</Link>`
  })
}

function convertFragment(html, page) {
  let next = html.replace(/<!--[\s\S]*?-->/g, '')
  next = decodeEntities(next)
  next = next.replace(/src="assets\//g, 'src="/assets/')
  next = next.replace(/href="assets\//g, 'href="/assets/')
  const before = visibleText(html)
  next = replaceAnchors(next, page)
  next = convertTags(next)
  if (page === 'home') {
    next = next.replace(/<details open>([\s\S]*?)<\/details>/, (_, inner) => `<StartOpenDetails>${inner}</StartOpenDetails>`)
  }
  const after = visibleText(next)
  if (before !== after) {
    throw new Error(`Visible text changed for ${page}\n--- source ---\n${before.slice(0, 400)}\n--- jsx ---\n${after.slice(0, 400)}`)
  }
  return { jsx: next.trim(), usesLink: next.includes('<Link '), usesStartOpen: next.includes('<StartOpenDetails') }
}

function attr(html, pattern) {
  const match = html.match(pattern)
  if (!match) throw new Error(`Missing ${pattern}`)
  return decodeEntities(match[1])
}

function write(file, contents) {
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, contents)
}

const homeHtml = fs.readFileSync(path.join(sourceRoot, 'index.html'), 'utf8')
const sprite = homeHtml.match(/<svg width="0"[\s\S]*?<\/svg>/)[0]
const main = homeHtml.match(/<main id="main">[\s\S]*?<\/main>/)[0]
const spriteJsx = convertFragment(sprite, 'home')
const mainJsx = convertFragment(main, 'home')

write(path.join(outRoot, 'components', 'SvgSprite.tsx'), `export function SvgSprite() {
  return (
    ${spriteJsx.jsx}
  )
}
`)

const mainImports = [
  mainJsx.usesLink ? "import { Link } from 'react-router-dom'" : '',
  mainJsx.usesStartOpen ? "import { StartOpenDetails } from '../../components/StartOpenDetails'" : '',
].filter(Boolean).join('\n')

write(path.join(outRoot, 'pages', 'home', 'HomeMain.tsx'), `${mainImports}

export function HomeMain() {
  return (
    ${mainJsx.jsx}
  )
}
`)

write(path.join(outRoot, 'pages', 'home', 'meta.ts'), `export const homeMeta = {
  title: ${JSON.stringify(attr(homeHtml, /<title>([\s\S]*?)<\/title>/))},
  description: ${JSON.stringify(attr(homeHtml, /<meta name="description" content="([\s\S]*?)">/))},
  ogDescription: ${JSON.stringify(attr(homeHtml, /<meta property="og:description" content="([\s\S]*?)">/))},
  canonical: ${JSON.stringify(attr(homeHtml, /<link rel="canonical" href="([^"]+)">/))},
  claude: ${JSON.stringify(attr(homeHtml, /<meta name="claude:search" content="([\s\S]*?)">/))},
  jsonLd: ${JSON.stringify(homeHtml.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1].trim())},
}
`)

const legalPages = [
  ['privacy-policy.html', 'PrivacyPolicy'],
  ['terms-and-conditions.html', 'TermsAndConditions'],
  ['refund-policy.html', 'RefundPolicy'],
  ['fair-usage-policy.html', 'FairUsagePolicy'],
  ['cookie-policy.html', 'CookiePolicy'],
]

for (const [file, component] of legalPages) {
  const html = fs.readFileSync(path.join(sourceRoot, 'legal', file), 'utf8')
  const article = html.match(/<article class="body">([\s\S]*?)<\/article>/)[1]
  const toc = html.match(/<nav class="toc"[\s\S]*?<ol>([\s\S]*?)<\/ol><\/nav>/)[1]
  const articleJsx = convertFragment(article, 'legal')
  const tocJsx = convertFragment(toc, 'legal')
  const imports = articleJsx.usesLink || tocJsx.usesLink ? "import { Link } from 'react-router-dom'\n" : ''
  write(path.join(outRoot, 'pages', 'legal', `${component}.tsx`), `${imports}import { LegalPage } from './LegalPage'

export function ${component}() {
  return (
    <LegalPage
      title={${JSON.stringify(attr(html, /<title>([\s\S]*?)<\/title>/))}}
      heading={${JSON.stringify(attr(html, /<h1>([\s\S]*?)<\/h1>/))}}
      description={${JSON.stringify(attr(html, /<meta name="description" content="([\s\S]*?)">/))}}
      ogDescription={${JSON.stringify(attr(html, /<meta property="og:description" content="([\s\S]*?)">/))}}
      canonical={${JSON.stringify(attr(html, /<link rel="canonical" href="([^"]+)">/))}}
      claude={${JSON.stringify(attr(html, /<meta name="claude:search" content="([\s\S]*?)">/))}}
      jsonLd={${JSON.stringify(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1].trim())}}
      updated={${JSON.stringify(attr(html, /<span class="chip">([\s\S]*?)<\/span>/))}}
      toc={<>${tocJsx.jsx}</>}
    >
      ${articleJsx.jsx}
    </LegalPage>
  )
}
`)
}

fs.mkdirSync(path.join(outRoot, 'styles'), { recursive: true })
fs.mkdirSync(path.join('C:\\propday', 'public', 'assets'), { recursive: true })
fs.copyFileSync(path.join(sourceRoot, 'assets', 'home.css'), path.join(outRoot, 'styles', 'home.css'))
fs.copyFileSync(path.join(sourceRoot, 'legal', 'assets', 'legal.css'), path.join(outRoot, 'styles', 'legal.css'))
fs.copyFileSync(path.join(sourceRoot, 'assets', 'propday-mark.png'), path.join('C:\\propday', 'public', 'assets', 'propday-mark.png'))
fs.copyFileSync(path.join(sourceRoot, 'assets', 'propday-logo.png'), path.join('C:\\propday', 'public', 'assets', 'propday-logo.png'))

const cookieLine = homeHtml.split('\n').find((line) => line.includes('Cookies on PropDay') || line.includes('analytics cookies'))
console.log('generated ok')
console.log(cookieLine)
