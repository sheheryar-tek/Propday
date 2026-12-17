import { Head } from 'vite-react-ssg'
import { usePageScope } from '../hooks/usePageScope'

type PageHeadProps = {
  scope: 'pd-home' | 'pd-legal'
  title: string
  description: string
  ogDescription: string
  canonical: string
  claude: string
  jsonLd: string
  darkTop?: boolean
  bodyId?: string
}

export function PageHead({
  scope,
  title,
  description,
  ogDescription,
  canonical,
  claude,
  jsonLd,
  darkTop = false,
  bodyId,
}: PageHeadProps) {
  usePageScope(scope, darkTop, bodyId)
  const bodyClass = darkTop ? `${scope} dark-top` : scope
  return (
    <Head>
      <html lang="en-GB" className={scope} />
      <body id={bodyId} className={bodyClass} />
      <title>{title}</title>
      <meta name="claude:search" content={claude} />
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="PropDay" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={ogDescription} />
      <meta property="og:url" content={canonical} />
      <script type="application/ld+json">{jsonLd}</script>
    </Head>
  )
}
