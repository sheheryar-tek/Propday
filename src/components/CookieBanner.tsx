import { Link } from 'react-router-dom'
import { useCookie } from '../cookie/CookieProvider'

export function CookieBanner() {
  const {
    hidden,
    prefsOpen,
    analytics,
    marketing,
    setAnalytics,
    setMarketing,
    accept,
    reject,
    manage,
    saveChoices,
  } = useCookie()

  return (
    <div className="cc" id="cc" role="dialog" aria-modal="false" aria-labelledby="cc-t" hidden={hidden}>
      <h2 id="cc-t">Cookies on PropDay</h2>
      <p>We use essential cookies to make our site work. With your consent, we’d also like to use analytics cookies to understand how the site is used. Read our <Link to="/legal/cookie-policy">Cookie Policy</Link>.</p>
      <fieldset hidden={!prefsOpen}><legend className="skip">Cookie categories</legend>
        <label><input type="checkbox" defaultChecked disabled /><span><b>Strictly necessary</b>Always on. Needed for security, sign-in and remembering your choices.</span></label>
        <label><input type="checkbox" id="cc-a" checked={analytics} onChange={(event) => setAnalytics(event.target.checked)} /><span><b>Analytics</b>Google Analytics 4, to see which pages help visitors.</span></label>
        <label><input type="checkbox" id="cc-m" checked={marketing} onChange={(event) => setMarketing(event.target.checked)} /><span><b>Marketing</b>Measure our ads on other sites.</span></label>
      </fieldset>
      <div className="row"><button className="btn p" id="cc-accept" type="button" onClick={accept}>Accept all</button><button className="btn g" id="cc-reject" type="button" onClick={reject}>Reject all</button><button className="btn g" id="cc-manage" type="button" onClick={manage} hidden={prefsOpen}>Manage</button><button className="btn p" id="cc-save" type="button" onClick={saveChoices} hidden={!prefsOpen}>Save choices</button></div>
    </div>
  )
}
