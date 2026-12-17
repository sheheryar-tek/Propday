import { Link } from 'react-router-dom'
import { useCookie } from '../cookie/CookieProvider'

export function Footer() {
  const { openSettings } = useCookie()
  return (
    <footer className="foot"><div className="wrap">
      <div className="cols">
        <div className="fbrand"><img src="/assets/propday-logo.png" alt="PropDay" width={170} height={66} /><p>Property management software for UK letting agents, landlords and property managers.</p></div>
        <div><h3>Product</h3><ul><li><Link to="/#product">Features</Link></li><li><Link to="/#why">Why PropDay</Link></li><li><Link to="/#how">How it works</Link></li><li><Link to="/#faq">FAQ</Link></li></ul></div>
        <div><h3>Company</h3><ul><li><Link to="/about">About us</Link></li><li><Link to="/contact">Contact us</Link></li><li><Link to="/contact">Book a demo</Link></li></ul></div>
        <div><h3>Legal</h3><ul><li><Link to="/legal/privacy-policy">Privacy Policy</Link></li><li><Link to="/legal/terms-and-conditions">Terms & Conditions</Link></li><li><Link to="/legal/refund-policy">Refund Policy</Link></li><li><Link to="/legal/fair-usage-policy">Fair Usage Policy</Link></li><li><Link to="/legal/cookie-policy">Cookie Policy</Link></li><li><button type="button" className="link" data-cookie-settings onClick={openSettings}>Cookie settings</button></li></ul></div>
        <div className="fcol-contact"><h3>Contact us</h3><ul className="fcontact">
          <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="M3.5 6.5l8.5 6.5 8.5-6.5" /></svg><a href="mailto:developers@propday.com">developers@propday.com</a></li>
          <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z" /></svg><a href="tel:+442039210323">020 3921 0323</a></li>
          <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg><span>6 Cheriton Avenue, London, United Kingdom, IG5 0QN</span></li>
        </ul></div>
      </div>
      <div className="base"><span>© 2026 Flowbridge Ltd. Registered in England and Wales, company number 17527458.</span><span>Registered office: 6 Cheriton Avenue, London, United Kingdom, IG5 0QN</span></div>
    </div></footer>
  )
}
