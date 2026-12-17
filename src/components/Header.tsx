import { memo, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useHeaderMenus } from '../hooks/useHeaderMenus'

export const Header = memo(function Header() {
  const ref = useRef<HTMLElement>(null)
  const { pathname } = useLocation()
  const home = pathname === '/'
  const legal = ['/privacy-policy', '/terms-and-conditions', '/refund-policy', '/fair-usage-policy', '/cookie-policy'].includes(pathname)
  useHeaderMenus(ref, true)
  const homeTo = home ? '/#home' : '/'
  return (
    <header className="top" ref={ref}><div className="wrap">
      <Link className="brand" to={homeTo} aria-label="PropDay home"><img src="/assets/propday-mark.png" alt="" width={34} height={34} />PropDay</Link>
      <nav className="nav" aria-label="Main">
        <Link to={homeTo} {...(home ? { 'data-spy': 'home' } : {})}>Home</Link>
        <Link to="/about" aria-current={pathname === '/about' ? 'page' : undefined}>About us</Link>
        <Link to="/#product" {...(home ? { 'data-spy': 'product' } : {})}>Product</Link>
        <Link to="/#why" {...(home ? { 'data-spy': 'why' } : {})}>Why PropDay</Link>
        <Link to="/#how" {...(home ? { 'data-spy': 'how' } : {})}>How it works</Link>
        <Link to="/contact" aria-current={pathname === '/contact' ? 'page' : undefined}>Contact</Link>
      </nav>
      <div className="acts"><Link className={legal ? 'btn p cta' : 'btn p'} to="/contact">Book a demo</Link>
        <details className="mnav"><summary aria-label="Menu"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h16" /></svg></summary>
          <div className="menu"><Link to={homeTo}>Home</Link><Link to="/about">About us</Link><Link to="/#product">Product</Link><Link to="/#why">Why PropDay</Link><Link to="/#how">How it works</Link><Link to="/contact">Contact</Link><Link to="/contact">Book a demo</Link></div></details></div>
    </div></header>
  )
})
