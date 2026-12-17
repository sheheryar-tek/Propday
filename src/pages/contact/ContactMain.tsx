import { Link } from 'react-router-dom'

export function ContactMain() {
  return (
    <main id="main">

<section className="chero" aria-labelledby="h1">
<div className="wrap">
<ol className="crumbs"><li><Link to="/">Home</Link></li><li>Contact us</li></ol>
<h1 id="h1">Contact us</h1>
<p className="lede">We would love to hear from you. Ask about Propday, book a demo or get help with your account.</p>
</div>
</section>

<section className="csec" aria-label="Contact details and message form">
<div className="wrap cgrid">
<div className="cinfo">
<h2>Get in touch</h2>
<p className="sub">Our team is based in London and replies to every message.</p>
<ul className="clist">
<li><span className="ic"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg></span><div><h3>Location</h3><p>6 Cheriton Avenue, London, United Kingdom, IG5 0QN</p><a href="https://www.google.com/maps/search/?api=1&query=6+Cheriton+Avenue+London+IG5+0QN">Open in Google Maps</a></div></li>
<li><span className="ic"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="M3.5 6.5l8.5 6.5 8.5-6.5" /></svg></span><div><h3>Email</h3><p><a href="mailto:developers@propday.com">developers@propday.com</a></p></div></li>
<li><span className="ic"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z" /></svg></span><div><h3>Call us</h3><p><a href="tel:+442039210323">020 3921 0323</a></p></div></li>
</ul>
<div className="chours"><svg width="18" height="18"><use href="#i-cal" /></svg><span>Support: 9am to 5:30pm UK time, Monday to Friday, excluding UK bank holidays.</span></div>
</div>

<form className="cform" id="cform" noValidate>
<h2>Send a message</h2>
<p className="sub">Fill in the form and your email app will open with the message ready to send to developers@propday.com.</p>
<div className="frow">
<label>Name<input name="name" id="f-name" autoComplete="name" required placeholder="Your name" /></label>
<label>Company<input name="company" id="f-company" autoComplete="organization" placeholder="Company name" /></label>
</div>
<div className="frow">
<label>Phone<input name="phone" id="f-phone" type="tel" autoComplete="tel" placeholder="Phone number" /></label>
<label>Email<input name="email" id="f-email" type="email" autoComplete="email" required placeholder="you@company.com" /></label>
</div>
<label>Subject<input name="subject" id="f-subject" required placeholder="How can we help?" /></label>
<label>Message<textarea name="message" id="f-message" rows={5} required placeholder="Write your message"></textarea></label>
<p className="ferr" id="ferr" role="alert" hidden></p>
<button className="btn p lg" type="submit">Send message <svg width="18" height="18"><use href="#i-arrow" /></svg></button>
<p className="fok" id="fok" role="status" hidden>Your email app should now be open with the message. If it did not open, email us at <a href="mailto:developers@propday.com">developers@propday.com</a>.</p>
</form>
</div>
</section>

<section className="sec tint mapsec" aria-labelledby="map-h">
<div className="wrap">
<div className="head c"><span className="label">Find us</span><h2 id="map-h">Visit our London office</h2><p>6 Cheriton Avenue, London, United Kingdom, IG5 0QN</p></div>
<div className="mapframe">
<iframe title="Map showing Propday at 6 Cheriton Avenue, London IG5 0QN" src="https://maps.google.com/maps?q=6%20Cheriton%20Avenue%2C%20London%20IG5%200QN&z=16&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen></iframe>
<div className="mapinfo2"><span className="ic"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg></span><span><b>Propday</b><span>6 Cheriton Avenue, London, United Kingdom, IG5 0QN</span></span><a className="btn p" href="https://www.google.com/maps/dir/?api=1&destination=6+Cheriton+Avenue+London+IG5+0QN" target="_blank" rel="noopener">Get directions <svg width="16" height="16"><use href="#i-arrow" /></svg></a></div>
</div>
</div>
</section>

</main>
  )
}
