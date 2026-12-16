import { LegalPage } from './LegalPage'

export function PrivacyPolicy() {
  return (
    <LegalPage
      title={"Privacy Policy | PropDay"}
      heading={"Privacy Policy"}
      description={"How Propday, operated by Flowbridge Ltd, collects, uses, shares and protects personal data under UK GDPR."}
      ogDescription={"How Propday, operated by Flowbridge Ltd, collects, uses, shares and protects personal data under UK GDPR."}
      canonical={"https://propday.com/legal/privacy-policy"}
      claude={"PropDay legal page: Privacy Policy. A purple-branded UK property management SaaS policy document with a sticky table of contents, numbered sections and tables. Also known as a legal notice or policy page."}
      jsonLd={"{\"@context\": \"https://schema.org\", \"@type\": \"WebPage\", \"name\": \"Privacy Policy\", \"url\": \"https://propday.com/legal/privacy-policy\", \"inLanguage\": \"en-GB\", \"dateModified\": \"2026-12-16\", \"publisher\": {\"@type\": \"Organization\", \"name\": \"Flowbridge Ltd\", \"alternateName\": \"Propday\"}}"}
      updated={"Last updated: 16 December 2026"}
      toc={<><li><a href="#who-we-are">1. Who we are</a></li><li><a href="#our-role-controller-and-processor">2. Our role: controller and processor</a></li><li><a href="#the-data-we-collect">3. The data we collect</a></li><li><a href="#how-we-use-it-and-our-lawful-basis">4. How we use it and our lawful basis</a></li><li><a href="#ai-features">5. AI features</a></li><li><a href="#who-we-share-data-with">6. Who we share data with</a></li><li><a href="#international-transfers">7. International transfers</a></li><li><a href="#how-long-we-keep-data">8. How long we keep data</a></li><li><a href="#security">9. Security</a></li><li><a href="#your-rights">10. Your rights</a></li><li><a href="#changes-to-this-policy">11. Changes to this policy</a></li></>}
    >
      <section id="who-we-are"><h2><span className="n">1.</span>Who we are</h2>
<p>Propday is a cloud property management platform for letting agents, property managers and landlords. It is operated by Flowbridge Ltd, a company registered in England and Wales under company number 17527458, with its registered office at 6 Cheriton Avenue, London, IG5 0QN, United Kingdom ("Propday", "we", "us").</p>
<p>We are registered with the Information Commissioner's Office (ICO) under registration number <span className="ph">[ICO REGISTRATION NUMBER]</span>. For any privacy question, contact us at <a href="mailto:developers@propday.com">developers@propday.com</a> or write to the address above.</p>
</section>
<section id="our-role-controller-and-processor"><h2><span className="n">2.</span>Our role: controller and processor</h2>
<ul>
<li><strong>Controller.</strong> We decide how and why we use personal data about our website visitors, people who contact us, and the people who sign up for and use a Propday account. This policy explains that use.</li>
<li><strong>Processor.</strong> Our customers use Propday to store data about their own landlords, tenants, applicants, guarantors and contractors. For that data, the customer is the controller and we process it only on their instructions, under our Data Processing Agreement. If you are a tenant, applicant or landlord of a Propday customer, please contact that agent or landlord about your data first.</li>
</ul>
</section>
<section id="the-data-we-collect"><h2><span className="n">3.</span>The data we collect</h2>
<div className="tbl"><table className="stack"><thead><tr><th>Who</th><th>Data</th><th>How we get it</th></tr></thead><tbody><tr><td data-l="Who">Website visitors</td><td data-l="Data">IP address, device and browser details, pages viewed, referring site, cookie identifiers</td><td data-l="How we get it">Automatically, through cookies and similar tools (see our Cookie Policy)</td></tr><tr><td data-l="Who">Enquiries and demo requests</td><td data-l="Data">Name, company, job title, email, phone number, message</td><td data-l="How we get it">Forms on our website, email and calls</td></tr><tr><td data-l="Who">Account users</td><td data-l="Data">Name, work email, phone, role, company, login details, profile settings</td><td data-l="How we get it">When you or your employer create your account</td></tr><tr><td data-l="Who">Usage and support</td><td data-l="Data">Log-ins, features used, actions in the activity log, support tickets and call notes</td><td data-l="How we get it">Automatically as you use Propday, and when you contact support</td></tr><tr><td data-l="Who">Billing contacts</td><td data-l="Data">Name, billing address, payment details (held by our payment provider, not by us)</td><td data-l="How we get it">At sign-up and renewal</td></tr></tbody></table></div>
<p>We do not knowingly collect data from children under 18.</p>
</section>
<section id="how-we-use-it-and-our-lawful-basis"><h2><span className="n">4.</span>How we use it and our lawful basis</h2>
<div className="tbl"><table className="stack"><thead><tr><th>Purpose</th><th>Lawful basis under UK GDPR</th></tr></thead><tbody><tr><td data-l="Purpose">Provide, secure and support your Propday account</td><td data-l="Lawful basis under UK GDPR">Contract</td></tr><tr><td data-l="Purpose">Take payment and manage subscriptions</td><td data-l="Lawful basis under UK GDPR">Contract; legal obligation for tax records</td></tr><tr><td data-l="Purpose">Answer enquiries and arrange demos</td><td data-l="Lawful basis under UK GDPR">Legitimate interests (responding to people who contact us)</td></tr><tr><td data-l="Purpose">Send service messages, such as security alerts and changes to terms</td><td data-l="Lawful basis under UK GDPR">Contract; legitimate interests</td></tr><tr><td data-l="Purpose">Send marketing emails about Propday</td><td data-l="Lawful basis under UK GDPR">Consent, or legitimate interests for existing business customers, with an opt-out in every email</td></tr><tr><td data-l="Purpose">Improve the website and product, including analytics</td><td data-l="Lawful basis under UK GDPR">Legitimate interests; consent where cookies require it</td></tr><tr><td data-l="Purpose">Prevent fraud and misuse, and enforce our terms</td><td data-l="Lawful basis under UK GDPR">Legitimate interests</td></tr><tr><td data-l="Purpose">Meet legal, regulatory and accounting duties</td><td data-l="Lawful basis under UK GDPR">Legal obligation</td></tr></tbody></table></div>
</section>
<section id="ai-features"><h2><span className="n">5.</span>AI features</h2>
<p>Propday includes optional AI features, such as an email agent that drafts replies to tenant emails and a connector that lets an AI assistant answer questions about a portfolio. Both are optional and only work once a user turns them on. The email agent reads tenant emails in the user's own connected Gmail inbox and sends them, with the relevant Propday data, to our AI provider, Anthropic, to draft a reply. Anthropic does not use this data to train its models. Only the user who connected the inbox sees its drafts, and nothing is sent without that user's approval. The AI assistant connector lets a user connect their own AI assistant, such as Claude or ChatGPT. That assistant can then read Propday data, limited to the user's own permissions and read-only. The assistant provider handles that data under its own terms with the user, and the user can disconnect it at any time.</p>
</section>
<section id="who-we-share-data-with"><h2><span className="n">6.</span>Who we share data with</h2>
<p>We do not sell personal data. We share it only with:</p>
<ul>
<li><strong>Service providers</strong> who help us run Propday, such as cloud hosting (Amazon Web Services, London region), email delivery (Amazon Simple Email Service), payments (Stripe for cards and GoCardless for Direct Debit), customer support tools and analytics. A current list of sub-processors is available on request from <a href="mailto:developers@propday.com">developers@propday.com</a>.</li>
<li><strong>Integrations a customer turns on</strong>, such as Xero, Google (Gmail, for the email agent), AI assistants and tenant screening providers. Data flows to them only when the customer connects them.</li>
<li><strong>Professional advisers</strong>, such as lawyers, accountants and insurers.</li>
<li><strong>Authorities</strong>, where the law requires it.</li>
<li><strong>A buyer or successor</strong> if Propday is sold or restructured, under the same protections.</li>
</ul>
</section>
<section id="international-transfers"><h2><span className="n">7.</span>International transfers</h2>
<p>Our main data is hosted in the UK, in Amazon Web Services' London region. Where a provider processes data outside the UK, we use a UK adequacy decision or the ICO's International Data Transfer Agreement or Addendum to protect it.</p>
</section>
<section id="how-long-we-keep-data"><h2><span className="n">8.</span>How long we keep data</h2>
<ul>
<li>Account data: for as long as the account is active, then 90 days to allow export, then deleted.</li>
<li>Billing and tax records: 6 years, as UK law requires.</li>
<li>Enquiries with no account: up to 24 months after our last contact.</li>
<li>Backups: overwritten within 35 days.</li>
</ul>
</section>
<section id="security"><h2><span className="n">9.</span>Security</h2>
<p>We protect data with encryption in transit and at rest, role-based access controls, audit logs and regular backups. Only staff who need access to do their jobs have it. If a breach affects your data, we will tell you and the ICO where the law requires it.</p>
</section>
<section id="your-rights"><h2><span className="n">10.</span>Your rights</h2>
<p>Under UK data protection law you can ask to:</p>
<ul>
<li>see a copy of your data</li>
<li>correct inaccurate data</li>
<li>delete your data</li>
<li>restrict or object to how we use it, including for direct marketing</li>
<li>receive your data in a portable format</li>
<li>withdraw consent at any time, where we rely on consent</li>
</ul>
<p>Email <a href="mailto:developers@propday.com">developers@propday.com</a>. We reply within one month. If you are unhappy with our answer, you can complain to the ICO at <a href="https://ico.org.uk/make-a-complaint">ico.org.uk/make-a-complaint</a> or on 0303 123 1113.</p>
</section>
<section id="changes-to-this-policy"><h2><span className="n">11.</span>Changes to this policy</h2>
<p>We will post any changes on this page and update the date at the top. If a change is significant, we will also email account owners before it takes effect.</p>
</section>
    </LegalPage>
  )
}
