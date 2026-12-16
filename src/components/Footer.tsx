import { Link } from 'react-router-dom'
import { useCookie } from '../cookie/CookieProvider'

export function Footer() {
  const { openSettings } = useCookie()
  return (
    <footer className="foot"><div className="wrap">
      <div className="cols">
        <div><img src="/assets/propday-logo.png" alt="PropDay" width={170} height={66} /><p>Property management software for UK letting agents, landlords and property managers.</p></div>
        <div><h3>Product</h3><ul><li><Link to="/#product">Features</Link></li><li><a href="#">Integrations</a></li><li><a href="#">Pricing</a></li></ul></div>
        <div><h3>Solutions</h3><ul><li><a href="#">Letting agents</a></li><li><a href="#">Landlords</a></li><li><a href="#">Property managers</a></li><li><a href="#">HMOs</a></li></ul></div>
        <div><h3>Company</h3><ul><li><a href="#">About</a></li><li><a href="#">Blog</a></li><li><a href="mailto:developers@propday.com">Contact</a></li><li><Link to="/#demo">Book a demo</Link></li></ul></div>
        <div><h3>Legal</h3><ul><li><Link to="/legal/privacy-policy">Privacy Policy</Link></li><li><Link to="/legal/terms-and-conditions">Terms & Conditions</Link></li><li><Link to="/legal/refund-policy">Refund Policy</Link></li><li><Link to="/legal/fair-usage-policy">Fair Usage Policy</Link></li><li><Link to="/legal/cookie-policy">Cookie Policy</Link></li><li><button type="button" className="link" data-cookie-settings onClick={openSettings}>Cookie settings</button></li></ul></div>
      </div>
      <div className="base"><span>© 2026 Flowbridge Ltd. Registered in England and Wales, company number 17527458.</span><span>Registered office: 6 Cheriton Avenue, London, IG5 0QN, United Kingdom</span></div>
    </div></footer>
  )
}
