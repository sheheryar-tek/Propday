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
}

export function PageHead({
  scope,
  title,
  description,
  ogDescription,
  canonical,
  claude,
  jsonLd,
}: PageHeadProps) {
  usePageScope(scope)
  return (
    <Head>
      <html lang="en-GB" className={scope} />
      <body className={scope} />
      <title>{title}</title>
      <meta name="claude:search" content={claude} />
      <meta name="description" content={description} />
      <meta name="robots" content="noindex, nofollow, noarchive" />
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
