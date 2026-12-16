import { Link } from 'react-router-dom'
import { StartOpenDetails } from '../../components/StartOpenDetails'

export function HomeMain() {
  return (
    <main id="main">


<section className="hero" aria-labelledby="h1">
<div className="wrap">
<div>
<span className="pill"><i></i>Built for UK lettings and property management</span>
<h1 id="h1">Property management software for <span>UK letting agents</span> and landlords</h1>
<p className="lede">PropDay runs your whole lettings business in one place: properties, tenancies, rent and arrears, compliance certificates, keys and maintenance, with finance synced to Xero.</p>
<div className="ctas"><Link to="/#demo" className="btn p lg">Book a demo <svg width="18" height="18"><use href="#i-arrow" /></svg></Link><Link to="/#product" className="btn g lg">See how it works</Link></div>
<ul className="ticks">
<li><svg width="18" height="18"><use href="#i-check" /></svg>Xero sync</li>
<li><svg width="18" height="18"><use href="#i-check" /></svg>UK GDPR ready</li>
<li><svg width="18" height="18"><use href="#i-check" /></svg>Units, rooms and HMOs</li>
</ul>
</div>

<div className="app" role="img" aria-label="PropDay dashboard showing rent collected, arrears, certificates due and occupancy, with a list of recent tenancies">
<aside className="sb">
<div className="lg"><img src="/assets/propday-mark.png" alt="" width="24" height="24" />Propday</div>
<small>Overview</small>
<a className="on"><svg width="16" height="16"><use href="#i-grid" /></svg>Dashboard</a>
<a><svg width="16" height="16"><use href="#i-cal" /></svg>Calendar</a>
<a><svg width="16" height="16"><use href="#i-msg" /></svg>Messages<b>2</b></a>
<small>Management</small>
<a><svg width="16" height="16"><use href="#i-building" /></svg>Properties</a>
<a><svg width="16" height="16"><use href="#i-users" /></svg>Tenancies</a>
<a><svg width="16" height="16"><use href="#i-pound" /></svg>Finance</a>
<a><svg width="16" height="16"><use href="#i-key" /></svg>Keys</a>
<a><svg width="16" height="16"><use href="#i-doc" /></svg>Documents</a>
<div className="sys"><i></i><b>All systems normal</b><br />Xero synced 4 min ago</div>
</aside>
<div className="main">
<div className="bar"><div className="co"><span>PL</span>PropDay Lettings</div><div className="search">Search properties, tenancies…</div><div className="av">AA</div></div>
<h3>Good morning</h3>
<p className="sub">Here is your portfolio today.</p>
<div className="kpis">
<div className="kpi"><p>Rent collected</p><strong className="num">£84,250</strong><em className="up">▲ 6.2% vs last month</em></div>
<div className="kpi"><p>Arrears</p><strong className="num">£3,180</strong><em className="dn">7 tenancies</em></div>
<div className="kpi"><p>Certificates due</p><strong className="num">5</strong><em className="dn">next 30 days</em></div>
<div className="kpi"><p>Occupancy</p><strong className="num">96%</strong><em className="up">▲ 2 units let</em></div>
</div>
<div className="tbl"><table>
<thead><tr><th>Tenancy</th><th>Property</th><th className="hx">Rent</th><th>Status</th></tr></thead>
<tbody>
<tr><td>TN-1042</td><td>14 Albert Rd, Flat 2</td><td className="hx num">£1,250</td><td><span className="st ok">Paid</span></td></tr>
<tr><td>TN-1039</td><td>8 Mill Lane, Room 3</td><td className="hx num">£640</td><td><span className="st ba">Overdue</span></td></tr>
<tr><td>TN-1036</td><td>22 Station St</td><td className="hx num">£1,575</td><td><span className="st wa">Part paid</span></td></tr>
<tr><td>TN-1031</td><td>5 Kings Court, Flat 9</td><td className="hx num">£1,120</td><td><span className="st in">Renewal due</span></td></tr>
</tbody></table></div>
</div>
</div>
</div>
</section>


<div className="aud" id="solutions"><div className="wrap">
<p>Made for every kind of UK lettings business</p>
<ul>
<li><svg width="18" height="18"><use href="#i-building" /></svg>Letting agents</li>
<li><svg width="18" height="18"><use href="#i-home" /></svg>Landlords</li>
<li><svg width="18" height="18"><use href="#i-users" /></svg>Property managers</li>
<li><svg width="18" height="18"><use href="#i-grid" /></svg>HMO operators</li>
<li><svg width="18" height="18"><use href="#i-chart" /></svg>Portfolio owners</li>
</ul>
</div></div>


<section className="sec" id="product" aria-labelledby="f-h">
<div className="wrap">
<div className="head c">
<span className="label">Product</span>
<h2 id="f-h">Everything your lettings team runs on, in one system</h2>
<p>Stop switching between spreadsheets, inboxes and accounting tools. Every record links to the property, the tenancy and the people involved.</p>
</div>
<div className="grid">
<article className="feat"><span className="ic"><svg width="22" height="22"><use href="#i-building" /></svg></span><h3>Properties and units</h3><p>Every property, unit and room with its owner, history, photos and documents on one page.</p><ul><li>Units and rooms</li><li>Inventory</li><li>Owner records</li></ul></article>
<article className="feat"><span className="ic"><svg width="22" height="22"><use href="#i-users" /></svg></span><h3>Tenancies and tenants</h3><p>From offer to move-out: tenancy terms, rent schedules, deposits, renewals and notices in one timeline.</p><ul><li>Renewals</li><li>Rent reviews</li><li>Contacts</li></ul></article>
<article className="feat"><span className="ic"><svg width="22" height="22"><use href="#i-pound" /></svg></span><h3>Rent, arrears and finance</h3><p>Raise invoices, record payments and see who owes what today, with figures synced to Xero.</p><ul><li>Invoices</li><li>Payments</li><li>Arrears</li><li>Xero</li></ul></article>
<article className="feat"><span className="ic"><svg width="22" height="22"><use href="#i-shield" /></svg></span><h3>Compliance certificates</h3><p>Gas Safety, EICR, EPC and more, tracked by expiry date with reminders before anything lapses.</p><ul><li>Expiry alerts</li><li>Certificate store</li></ul></article>
<article className="feat"><span className="ic"><svg width="22" height="22"><use href="#i-key" /></svg></span><h3>Key management</h3><p>Check keys in and out, see who holds every set and flag anything overdue or lost.</p><ul><li>Physical, code and fob</li><li>Overdue flags</li></ul></article>
<article className="feat"><span className="ic"><svg width="22" height="22"><use href="#i-wrench" /></svg></span><h3>Maintenance and work orders</h3><p>Log repairs, raise work orders to contractors and follow every job through to completion.</p><ul><li>Work orders</li><li>Contractors</li></ul></article>
<article className="feat"><span className="ic"><svg width="22" height="22"><use href="#i-inbox" /></svg></span><h3>Enquiries and viewings</h3><p>Capture applicant enquiries, book viewings and move the right applicant into a tenancy.</p><ul><li>Applicants</li><li>Viewings</li></ul></article>
<article className="feat"><span className="ic"><svg width="22" height="22"><use href="#i-cal" /></svg></span><h3>Tasks, calendar and messages</h3><p>One calendar and task list for the whole team, with messages kept against the right record.</p><ul><li>Task overview</li><li>Team calendar</li></ul></article>
<article className="feat"><span className="ic"><svg width="22" height="22"><use href="#i-doc" /></svg></span><h3>Documents</h3><p>Tenancy agreements, certificates and letters stored against the property and tenancy they belong to.</p><ul><li>Secure storage</li><li>Linked records</li></ul></article>
</div>
</div>
</section>


<section className="sec tint" aria-labelledby="s-h">
<div className="wrap">
<div className="head">
<span className="label">Why teams switch</span>
<h2 id="s-h">See problems early, not after a tenant calls</h2>
<p>PropDay puts the numbers and dates that matter on screen, so your team acts before rent slips or a certificate runs out.</p>
</div>

<div className="spot">
<div className="txt">
<span className="label">Rent and arrears</span>
<h3>Know exactly who owes what, today</h3>
<p>Every payment is matched to its tenancy, so arrears show up the day they happen, not at month end.</p>
<ul className="chk">
<li><svg width="20" height="20"><use href="#i-check" /></svg><span><b>Live arrears by tenancy.</b> Sorted by amount and days overdue.</span></li>
<li><svg width="20" height="20"><use href="#i-check" /></svg><span><b>Invoices and payments in one ledger.</b> Part payments handled cleanly.</span></li>
<li><svg width="20" height="20"><use href="#i-check" /></svg><span><b>Synced with Xero.</b> No re-keying for your bookkeeper.</span></li>
</ul>
</div>
<div className="panel"><div className="card">
<h4>Arrears summary <span className="st ba">7 overdue</span></h4>
<p className="s">Sample data</p>
<div className="big num">£3,180</div>
<p className="s" style={{ margin: "6px 0 0" }}>Total outstanding across 7 tenancies</p>
<div className="rows">
<div className="row"><span className="t">8 Mill Lane, Room 3</span><span className="num">£1,280</span><span className="meter"><i style={{ width: "100%", background: "var(--bad)" }}></i></span><span className="m">42 days overdue</span></div>
<div className="row"><span className="t">22 Station St</span><span className="num">£975</span><span className="meter"><i style={{ width: "76%", background: "var(--warn)" }}></i></span><span className="m">18 days overdue</span></div>
<div className="row"><span className="t">3 Park View, Flat 1</span><span className="num">£560</span><span className="meter"><i style={{ width: "44%", background: "var(--warn)" }}></i></span><span className="m">9 days overdue</span></div>
<div className="row"><span className="t">4 others</span><span className="num">£365</span><span className="meter"><i style={{ width: "29%", background: "var(--cta)" }}></i></span><span className="m">under 7 days</span></div>
</div>
</div></div>
</div>

<div className="spot rev">
<div className="txt">
<span className="label">Compliance</span>
<h3>Never miss a Gas Safety or EICR renewal</h3>
<p>Store every certificate against its property and let PropDay warn you well before it expires.</p>
<ul className="chk">
<li><svg width="20" height="20"><use href="#i-check" /></svg><span><b>Expiry tracking.</b> Gas Safety, EICR, EPC, licences and more.</span></li>
<li><svg width="20" height="20"><use href="#i-check" /></svg><span><b>Early reminders.</b> Tasks created for your team ahead of time.</span></li>
<li><svg width="20" height="20"><use href="#i-check" /></svg><span><b>Proof on file.</b> Certificates stored with the property record.</span></li>
</ul>
</div>
<div className="panel"><div className="card">
<h4>Certificates due <span className="st wa">Next 30 days</span></h4>
<p className="s">Sample data</p>
<div className="list">
<div><span className="ic"><svg width="18" height="18"><use href="#i-flame" /></svg></span><span className="g"><b>Gas Safety</b><span>14 Albert Rd, Flat 2</span></span><span className="st ba">5 days</span></div>
<div><span className="ic"><svg width="18" height="18"><use href="#i-bolt" /></svg></span><span className="g"><b>EICR</b><span>22 Station St</span></span><span className="st wa">12 days</span></div>
<div><span className="ic"><svg width="18" height="18"><use href="#i-chart" /></svg></span><span className="g"><b>EPC</b><span>5 Kings Court, Flat 9</span></span><span className="st wa">19 days</span></div>
<div><span className="ic"><svg width="18" height="18"><use href="#i-doc" /></svg></span><span className="g"><b>HMO licence</b><span>8 Mill Lane</span></span><span className="st in">27 days</span></div>
</div>
</div></div>
</div>

<div className="spot">
<div className="txt">
<span className="label">Keys</span>
<h3>Every key, every holder, every return date</h3>
<p>Check keys in and out in seconds and see at a glance which sets are with contractors, tenants or still in the office.</p>
<ul className="chk">
<li><svg width="20" height="20"><use href="#i-check" /></svg><span><b>Physical keys, codes and fobs.</b> All in one register.</span></li>
<li><svg width="20" height="20"><use href="#i-check" /></svg><span><b>Expected return dates.</b> Overdue keys flagged in red.</span></li>
<li><svg width="20" height="20"><use href="#i-check" /></svg><span><b>Full history.</b> Who held which key, and when.</span></li>
</ul>
</div>
<div className="panel"><div className="card">
<h4>Key register <span className="st in">12 sets</span></h4>
<p className="s">Sample data</p>
<div className="mini"><div><span>In office</span><b className="num">7</b></div><div><span>Checked out</span><b className="num">4</b></div><div><span>Lost</span><b className="num">1</b></div></div>
<div className="tbl"><table>
<thead><tr><th>Key</th><th>Holder</th><th>Status</th></tr></thead>
<tbody>
<tr><td>KE19</td><td><span className="who"><i style={{ background: "#8E5BD0" }}>C</i>Contractor</span></td><td><span className="st wa">Checked out</span></td></tr>
<tr><td>KE17</td><td><span className="who"><i style={{ background: "#5E6577" }}>T</i>Tenant</span></td><td><span className="st ok">In office</span></td></tr>
<tr><td>KE13</td><td><span className="who"><i style={{ background: "#C2622D" }}>DH</i>Daniel Hughes</span></td><td><span className="st ba">Overdue</span></td></tr>
</tbody></table></div>
</div></div>
</div>
</div>
</section>


<section className="sec" aria-labelledby="b-h">
<div className="wrap">
<div className="head c">
<span className="label">One system</span>
<h2 id="b-h">Replace the spreadsheets, sticky notes and chasing</h2>
</div>
<div className="duo">
<div className="before">
<h3>Without PropDay</h3>
<ul>
<li><svg width="16" height="16"><use href="#i-x" /></svg>Rent checked line by line against bank statements</li>
<li><svg width="16" height="16"><use href="#i-x" /></svg>Certificate dates kept in a spreadsheet someone forgets to open</li>
<li><svg width="16" height="16"><use href="#i-x" /></svg>Keys signed out on paper, then lost track of</li>
<li><svg width="16" height="16"><use href="#i-x" /></svg>Repairs spread across email, WhatsApp and phone calls</li>
<li><svg width="16" height="16"><use href="#i-x" /></svg>Invoices typed twice, once for you and once for Xero</li>
</ul>
</div>
<div className="after">
<h3>With PropDay</h3>
<ul>
<li><svg width="16" height="16"><use href="#i-check" /></svg>Payments matched to tenancies, arrears visible the same day</li>
<li><svg width="16" height="16"><use href="#i-check" /></svg>Expiry reminders and tasks created automatically</li>
<li><svg width="16" height="16"><use href="#i-check" /></svg>A live key register with return dates and history</li>
<li><svg width="16" height="16"><use href="#i-check" /></svg>Every work order tracked against the property</li>
<li><svg width="16" height="16"><use href="#i-check" /></svg>Invoices and payments synced to Xero</li>
</ul>
</div>
</div>
</div>
</section>


<section className="sec tint" aria-labelledby="h-h">
<div className="wrap">
<div className="head c">
<span className="label">Getting started</span>
<h2 id="h-h">Up and running without the usual migration pain</h2>
<p>Our UK team sets you up and moves your data across with you.</p>
</div>
<div className="steps">
<div className="step"><span className="ic"><svg width="22" height="22"><use href="#i-upload" /></svg></span><h3>Bring your portfolio</h3><p>Import properties, units, tenancies and contacts from spreadsheets or your current system.</p><small>Step 1</small></div>
<div className="step"><span className="ic"><svg width="22" height="22"><use href="#i-sync" /></svg></span><h3>Connect Xero and your team</h3><p>Link your Xero account, invite your team and set who can see and do what.</p><small>Step 2</small></div>
<div className="step"><span className="ic"><svg width="22" height="22"><use href="#i-flow" /></svg></span><h3>Run the day from one screen</h3><p>Rent, arrears, certificates, keys and repairs on one dashboard, with reminders doing the chasing.</p><small>Step 3</small></div>
</div>
</div>
</section>


<section className="sec" aria-labelledby="t-h">
<div className="wrap">
<div className="head">
<span className="label">Trust</span>
<h2 id="t-h">Built for UK lettings, and for your data</h2>
</div>
<div className="trust">
<figure className="quote">
<blockquote><span className="ph">[Approved client testimonial: one or two sentences on the result PropDay delivered]</span></blockquote>
<figcaption className="by"><i></i><span><b className="ph">[Client name]</b><br /><span className="ph">[Role, company]</span></span></figcaption>
</figure>
<div className="sec-list">
<h3>Security and compliance</h3>
<ul>
<li><span className="ic"><svg width="18" height="18"><use href="#i-shield" /></svg></span><span><b>UK GDPR</b>We act as your processor under our <Link to="/legal/terms-and-conditions#customer-data">Data Processing Agreement</Link>.</span></li>
<li><span className="ic"><svg width="18" height="18"><use href="#i-lock" /></svg></span><span><b>Role-based access</b>Give each team member only the records they need.</span></li>
<li><span className="ic"><svg width="18" height="18"><use href="#i-list" /></svg></span><span><b>Clear policies</b>Read our <Link to="/legal/privacy-policy">Privacy Policy</Link> and <Link to="/legal/terms-and-conditions">Terms & Conditions</Link>.</span></li>
</ul>
</div>
</div>
</div>
</section>


<section className="sec tint" aria-labelledby="q-h">
<div className="wrap">
<div className="head c">
<span className="label">FAQ</span>
<h2 id="q-h">Questions letting agents ask us</h2>
</div>
<div className="faq">
<StartOpenDetails><summary>What is PropDay?</summary><p>PropDay is cloud property management software for UK letting agents, landlords and property managers. It keeps properties, tenancies, rent, arrears, compliance certificates, keys, maintenance and documents in one place.</p></StartOpenDetails>
<details><summary>Does PropDay work with Xero?</summary><p>Yes. PropDay syncs with Xero, so invoices and payments recorded in PropDay reach your accounts without re-keying.</p></details>
<details><summary>Is PropDay suitable for HMOs and small landlords?</summary><p>Yes. You can manage whole properties or individual units and rooms, so PropDay suits single lets, HMOs and growing portfolios as well as letting agencies.</p></details>
<details><summary>Can I move my data from spreadsheets or another system?</summary><p>Yes. Our team helps you import properties, units, tenancies and contacts during onboarding so you can start from your existing records.</p></details>
<details><summary>How does PropDay handle data protection?</summary><p>PropDay is built for UK GDPR. We act as your data processor under our <Link to="/legal/terms-and-conditions#customer-data">Data Processing Agreement</Link>, with role-based access for your team.</p></details>
</div>
</div>
</section>


<section id="demo" aria-labelledby="d-h" style={{ paddingTop: "clamp(56px,8vw,96px)" }}>
<div className="wrap">
<div className="band">
<div>
<h2 id="d-h">See PropDay with your own portfolio</h2>
<p>Book a 30-minute demo. We will walk through rent, arrears, compliance and keys using a setup like yours.</p>
</div>
<div className="ctas"><a className="btn w lg" href="#">Book a demo</a><a className="btn o lg" href="#">Talk to sales</a></div>
</div>
</div>
</section>

</main>
  )
}
