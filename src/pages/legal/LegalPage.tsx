import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { PageHead } from '../../components/PageHead'
import { useHashScroll } from '../../hooks/useHashScroll'
import { useLegalToc } from '../../hooks/useLegalToc'
import '../../styles/legal.css'

type LegalPageProps = {
  title: string
  heading: string
  description: string
  ogDescription: string
  canonical: string
  claude: string
  jsonLd: string
  updated: string
  toc: ReactNode
  children: ReactNode
}

export function LegalPage({
  title,
  heading,
  description,
  ogDescription,
  canonical,
  claude,
  jsonLd,
  updated,
  toc,
  children,
}: LegalPageProps) {
  useHashScroll()
  useLegalToc()
  return (
    <>
      <PageHead scope="pd-legal" title={title} description={description} ogDescription={ogDescription} canonical={canonical} claude={claude} jsonLd={jsonLd} />
      <main id="main">
        <div className="hero"><div className="wrap">
          <ol className="crumbs"><li><Link to="/">Home</Link></li><li>Legal</li><li>{heading}</li></ol>
          <h1>{heading}</h1>
          <div className="meta"><span className="chip">{updated}</span></div>
        </div></div>
        <div className="wrap doc">
          <nav className="toc" aria-label="On this page"><h2>On this page</h2><ol>{toc}</ol></nav>
          <article className="body">{children}</article>
        </div>
      </main>
    </>
  )
}
