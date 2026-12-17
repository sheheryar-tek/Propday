import fs from 'node:fs'
import path from 'node:path'

const sourceRoot = 'C:\\propday\\propday-site-new'
const outRoot = 'C:\\propday\\src'

const routes = new Map([
  ['index.html', '/'],
  ['../index.html', '/'],
  ['about.html', '/about'],
  ['../about.html', '/about'],
  ['contact.html', '/contact'],
  ['../contact.html', '/contact'],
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

const attrNames = new Map([
  ['class', 'className'],
  ['for', 'htmlFor'],
  ['tabindex', 'tabIndex'],
  ['readonly', 'readOnly'],
  ['maxlength', 'maxLength'],
  ['minlength', 'minLength'],
  ['autocomplete', 'autoComplete'],
  ['autofocus', 'autoFocus'],
  ['novalidate', 'noValidate'],
  ['referrerpolicy', 'referrerPolicy'],
  ['allowfullscreen', 'allowFullScreen'],
  ['stroke-width', 'strokeWidth'],
  ['stroke-linecap', 'strokeLinecap'],
  ['stroke-linejoin', 'strokeLinejoin'],
  ['stroke-miterlimit', 'strokeMiterlimit'],
  ['fill-rule', 'fillRule'],
  ['clip-rule', 'clipRule'],
  ['clip-path', 'clipPath'],
])

const booleanAttrs = new Set([
  'open', 'hidden', 'checked', 'disabled', 'required', 'allowFullScreen', 'noValidate',
  'readOnly', 'autoFocus', 'multiple', 'selected', 'muted', 'controls', 'loop', 'autoPlay', 'default',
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
  if (href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('http://') || href.startsWith('https://')) return null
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
    let key = part.slice(0, idx).trim()
    const val = part.slice(idx + 1).trim()
    if (key.startsWith('--')) decls.push(`'${key}': ${JSON.stringify(val)}`)
    else {
      key = key.replace(/-([a-z])/g, (_, c) => c.toUpperCase())
      decls.push(`${key}: ${JSON.stringify(val)}`)
    }
  }
  return `style={{ ${decls.join(', ')} }}`
}

function toJsxAttrs(attrs) {
  let next = attrs.replace(/\sstyle="([^"]*)"/g, (_, style) => ` ${styleToJsx(style)}`)
  next = next.replace(/(^|\s)([^\s="'{]+)(?==)/g, (full, space, name) => {
    const mapped = attrNames.get(name)
    return mapped ? `${space}${mapped}` : full
  })
  let out = ''
  let quote = ''
  let i = 0
  while (i < next.length) {
    const ch = next[i]
    if (quote) {
      out += ch
      if (ch === quote) quote = ''
      i++
      continue
    }
    if (ch === '"' || ch === "'") {
      quote = ch
      out += ch
      i++
      continue
    }
    const match = next.slice(i).match(/^(\s+)([A-Za-z_][\w.-]*)(?=\s|$)/)
    if (match) {
      const name = attrNames.get(match[2]) || match[2]
      out += booleanAttrs.has(name) ? `${match[1]}${name}` : `${match[1]}${name}=""`
      i += match[0].length
      continue
    }
    out += ch
    i++
  }
  return out
}

const voidTags = new Set(['img', 'input', 'br', 'use', 'path', 'meta', 'link', 'source', 'wbr', 'area', 'col', 'hr'])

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

function wrapFaq(jsx) {
  return jsx.replace(/<details(\s+open)?>([\s\S]*?)<\/details>/g, (_, open, inner) => {
    const wrapped = inner.replace(/<p>([\s\S]*?)<\/p>/, '<div className="ans"><p>$1</p></div>')
    return `<details${open || ''}>${wrapped}</details>`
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
  next = next.replace(/style=\{\{([\s\S]*?)\}\}/g, (full, body) => body.includes("'--") ? `style={{${body}} as React.CSSProperties}` : full)
  next = next.replace(/\s(tabIndex|rows)="(-?\d+)"/g, ' $1={$2}')
  if (page === 'home') next = wrapFaq(next)
  const after = visibleText(next)
  if (before !== after) {
    throw new Error(`Visible text changed for ${page}\n--- source ---\n${before.slice(0, 500)}\n--- jsx ---\n${after.slice(0, 500)}`)
  }
  return { jsx: next.trim(), usesLink: next.includes('<Link ') }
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

function metaBlock(html) {
  return {
    title: attr(html, /<title>([\s\S]*?)<\/title>/),
    description: attr(html, /<meta name="description" content="([\s\S]*?)">/),
    ogDescription: attr(html, /<meta property="og:description" content="([\s\S]*?)">/),
    canonical: attr(html, /<link rel="canonical" href="([^"]+)">/),
    claude: attr(html, /<meta name="claude:search" content="([\s\S]*?)">/),
    jsonLd: html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1].trim(),
  }
}

function pageFile({ component, mainName, metaName, cssImport, head }) {
  return `import { PageHead } from '${cssImport.includes('legal') ? '../../components/PageHead' : '../components/PageHead'}'
import { ${mainName} } from './${mainName.includes('Main') && component !== 'HomePage' ? component.toLowerCase() + '/' + mainName : ''}'
`
}

const homeHtml = fs.readFileSync(path.join(sourceRoot, 'index.html'), 'utf8')
const sprite = homeHtml.match(/<svg width="0"[\s\S]*?<\/svg>/)[0]
const main = homeHtml.match(/<main id="main">[\s\S]*?<\/main>/)[0]
const spriteJsx = convertFragment(sprite, 'sprite')
const mainJsx = convertFragment(main, 'home')

write(path.join(outRoot, 'components', 'SvgSprite.tsx'), `export function SvgSprite() {
  return (
    ${spriteJsx.jsx}
  )
}
`)

const homeImports = mainJsx.usesLink ? "import { Link } from 'react-router-dom'\n\n" : ''
write(path.join(outRoot, 'pages', 'home', 'HomeMain.tsx'), `${homeImports}export function HomeMain() {
  return (
    ${mainJsx.jsx}
  )
}
`)

const homeMeta = metaBlock(homeHtml)
write(path.join(outRoot, 'pages', 'home', 'meta.ts'), `export const homeMeta = ${JSON.stringify(homeMeta, null, 2)}
`)

write(path.join(outRoot, 'pages', 'HomePage.tsx'), `import { PageHead } from '../components/PageHead'
import { SvgSprite } from '../components/SvgSprite'
import { HomeMain } from './home/HomeMain'
import { homeMeta } from './home/meta'
import '../styles/home.css'

export function HomePage() {
  return (
    <>
      <PageHead scope="pd-home" bodyId="top" {...homeMeta} />
      <SvgSprite />
      <HomeMain />
    </>
  )
}
`)

function writeMarketing(file, component, mainName, folder, darkTop) {
  const html = fs.readFileSync(path.join(sourceRoot, file), 'utf8')
  const body = html.match(/<main id="main">[\s\S]*?<\/main>/)[0]
  const jsx = convertFragment(body, folder)
  const imports = jsx.usesLink ? "import { Link } from 'react-router-dom'\n\n" : ''
  write(path.join(outRoot, 'pages', folder, `${mainName}.tsx`), `${imports}export function ${mainName}() {
  return (
    ${jsx.jsx}
  )
}
`)
  const meta = metaBlock(html)
  write(path.join(outRoot, 'pages', `${component}.tsx`), `import { PageHead } from '../components/PageHead'
import { SvgSprite } from '../components/SvgSprite'
import { ${mainName} } from './${folder}/${mainName}'
import '../styles/home.css'

const meta = ${JSON.stringify(meta, null, 2)}

export function ${component}() {
  return (
    <>
      <PageHead scope="pd-home" darkTop bodyId="top" {...meta} />
      <SvgSprite />
      <${mainName} />
    </>
  )
}
`)
}

writeMarketing('about.html', 'AboutPage', 'AboutMain', 'about', true)
writeMarketing('contact.html', 'ContactPage', 'ContactMain', 'contact', true)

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
  const meta = metaBlock(html)
  write(path.join(outRoot, 'pages', 'legal', `${component}.tsx`), `${imports}import { LegalPage } from './LegalPage'

export function ${component}() {
  return (
    <LegalPage
      title={${JSON.stringify(meta.title)}}
      heading={${JSON.stringify(attr(html, /<h1>([\s\S]*?)<\/h1>/))}}
      description={${JSON.stringify(meta.description)}}
      ogDescription={${JSON.stringify(meta.ogDescription)}}
      canonical={${JSON.stringify(meta.canonical)}}
      claude={${JSON.stringify(meta.claude)}}
      jsonLd={${JSON.stringify(meta.jsonLd)}}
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
fs.copyFileSync(path.join(sourceRoot, 'robots.txt'), path.join('C:\\propday', 'public', 'robots.txt'))
fs.copyFileSync(path.join(sourceRoot, 'site-config', '_headers'), path.join('C:\\propday', 'public', '_headers'))

console.log('generated ok')
