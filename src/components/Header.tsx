import { memo, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useHeaderMenus } from '../hooks/useHeaderMenus'
import '../styles/chrome.css'

function LegalLinks() {
  return <><Link to="/legal/privacy-policy">Privacy Policy</Link><Link to="/legal/terms-and-conditions">Terms & Conditions</Link><Link to="/legal/refund-policy">Refund Policy</Link><Link to="/legal/fair-usage-policy">Fair Usage Policy</Link><Link to="/legal/cookie-policy">Cookie Policy</Link></>
}

export const Header = memo(function Header() {
  const ref = useRef<HTMLElement>(null)
  const { pathname } = useLocation()
  const onHome = pathname === '/'
  const onLegal = pathname.startsWith('/legal')
  useHeaderMenus(ref, true)
  return (
    <header className="top" ref={ref}><div className="wrap">
      <Link className="brand" to="/" aria-label="PropDay home"><img src="/assets/propday-mark.png" alt="" width={34} height={34} />PropDay</Link>
      <nav className="nav" aria-label="Main">
        <Link to="/" aria-current={onHome ? 'page' : undefined}>Home</Link><Link to="/#product">Product</Link><Link to="/#solutions">Solutions</Link><a href="#">Pricing</a><a href="#">Resources</a><a href="#">Company</a>
        <details className="dd"><summary aria-current={onLegal ? 'page' : undefined}>Legal</summary><div className="menu"><LegalLinks /></div></details>
      </nav>
      <div className="acts"><a className="signin" href="#">Sign in</a><Link className="btn p" to="/#demo">Book a demo</Link>
        <details className="mnav"><summary aria-label="Menu"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h16" /></svg></summary>
          <div className="menu"><Link to="/">Home</Link><Link to="/#product">Product</Link><Link to="/#solutions">Solutions</Link><a href="#">Pricing</a><a href="#">Resources</a><a href="#">Company</a><span>Legal</span><LegalLinks /></div></details></div>
    </div></header>
  )
})
