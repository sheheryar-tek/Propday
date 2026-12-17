import { useLocation } from 'react-router-dom'
import { useSiteEffects } from '../hooks/useSiteEffects'

export function SiteChrome() {
  const { pathname } = useLocation()
  const marketing = pathname === '/' || pathname === '/about' || pathname === '/contact'
  useSiteEffects()
  if (!marketing) return null
  return (
    <>
      <div className="prog" aria-hidden="true"><i /></div>
      <a className="totop" href="#home" aria-label="Back to top"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19V5M6 11l6-6 6 6" /></svg></a>
    </>
  )
}
