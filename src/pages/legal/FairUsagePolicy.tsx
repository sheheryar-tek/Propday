import { LegalPage } from './LegalPage'

export function FairUsagePolicy() {
  return (
    <LegalPage
      title={"Fair Usage Policy | PropDay"}
      heading={"Fair Usage Policy"}
      description={"Fair usage limits that keep the Propday service fast and reliable for every customer."}
      ogDescription={"Fair usage limits that keep the Propday service fast and reliable for every customer."}
      canonical={"https://propday.com/legal/fair-usage-policy"}
      claude={"PropDay legal page: Fair Usage Policy. A purple-branded UK property management SaaS policy document with a sticky table of contents, numbered sections and tables. Also known as a legal notice or policy page."}
      jsonLd={"{\"@context\": \"https://schema.org\", \"@type\": \"WebPage\", \"name\": \"Fair Usage Policy\", \"url\": \"https://propday.com/legal/fair-usage-policy\", \"inLanguage\": \"en-GB\", \"dateModified\": \"2026-12-16\", \"publisher\": {\"@type\": \"Organization\", \"name\": \"Flowbridge Ltd\", \"alternateName\": \"Propday\"}}"}
      updated={"Last updated: 16 December 2026"}
      toc={<><li><a href="#what-fair-use-means">1. What fair use means</a></li><li><a href="#usage-limits">2. Usage limits</a></li><li><a href="#what-is-not-allowed">3. What is not allowed</a></li><li><a href="#how-we-handle-excessive-use">4. How we handle excessive use</a></li><li><a href="#changes">5. Changes</a></li><li><a href="#questions">6. Questions</a></li></>}
    >
      <p>Propday is built for everyday property management by letting agents, property managers and landlords. This policy keeps the Service fast and reliable for every customer. It forms part of our Terms & Conditions.</p>
<section id="what-fair-use-means"><h2><span className="n">1.</span>What fair use means</h2>
<p>Fair use is the normal use of Propday by your own business to manage the properties, tenancies and contacts in your portfolio. Most customers will never come near these limits. If your use grows beyond them, we will talk to you about the right plan before we take any action.</p>
</section>
<section id="usage-limits"><h2><span className="n">2.</span>Usage limits</h2>
<div className="tbl"><table className="stack"><thead><tr><th>Resource</th><th>Fair use limit</th><th>Notes</th></tr></thead><tbody><tr><td data-l="Resource">Properties and units</td><td data-l="Fair use limit">As set by your Plan</td><td data-l="Notes">Extra units can be added to your Plan at any time</td></tr><tr><td data-l="Resource">User seats</td><td data-l="Fair use limit">As set by your Plan</td><td data-l="Notes">Each seat is for one named person and may not be shared</td></tr><tr><td data-l="Resource">Document storage</td><td data-l="Fair use limit">50 GB per company</td><td data-l="Notes">Files up to 25 MB each</td></tr><tr><td data-l="Resource">Emails sent from Propday</td><td data-l="Fair use limit">10,000 per month</td><td data-l="Notes">Includes automation emails, notices and statements</td></tr><tr><td data-l="Resource">E-signature requests</td><td data-l="Fair use limit">200 per month</td><td data-l="Notes">Unused requests do not roll over</td></tr><tr><td data-l="Resource">Automation runs</td><td data-l="Fair use limit">10,000 per day</td><td data-l="Notes">Applies across all automation triggers</td></tr><tr><td data-l="Resource">AI email agent drafts</td><td data-l="Fair use limit">2,000 per month</td><td data-l="Notes">Drafts must be approved by a person before sending</td></tr><tr><td data-l="Resource">AI assistant connector queries</td><td data-l="Fair use limit">300 per hour per user</td><td data-l="Notes">Read-only, within the user's own permissions</td></tr><tr><td data-l="Resource">API and integration requests</td><td data-l="Fair use limit">120 per minute</td><td data-l="Notes">Includes Xero sync and connected AI assistants</td></tr></tbody></table></div>
</section>
<section id="what-is-not-allowed"><h2><span className="n">3.</span>What is not allowed</h2>
<p>You must not use Propday to:</p>
<ul>
<li>send bulk marketing or unsolicited emails, or emails to people who have not agreed to hear from you</li>
<li>store files unrelated to property management, such as personal media libraries or backups of other systems</li>
<li>share one user log-in between several people</li>
<li>scrape, mirror or bulk-download the Service, or run automated scripts against it outside our published integrations</li>
<li>resell access to Propday or run it as a service for businesses outside your account</li>
<li>deliberately place excessive load on the Service, or test its security without our written permission</li>
<li>store or send content that is unlawful, harassing, discriminatory or that breaks anyone's rights</li>
</ul>
</section>
<section id="how-we-handle-excessive-use"><h2><span className="n">4.</span>How we handle excessive use</h2>
<p>If your account goes over a limit or affects other customers, we will:</p>
<ol>
<li>Contact the account owner, explain what we found and suggest a fix or a suitable plan.</li>
<li>Give you at least 14 days to reduce usage or change plan.</li>
<li>Only then apply temporary limits, such as pausing automations or bulk email.</li>
</ol>
<p>If your use is causing an immediate risk to the security or stability of the Service, we may limit it straight away and will tell you as soon as we can. We will not delete your data because of a fair use issue.</p>
</section>
<section id="changes"><h2><span className="n">5.</span>Changes</h2>
<p>We may update these limits as the Service develops. We will give account owners at least 30 days' notice before reducing any limit.</p>
</section>
<section id="questions"><h2><span className="n">6.</span>Questions</h2>
<p>If you expect to need more than these limits, email <a href="mailto:developers@propday.com">developers@propday.com</a> and we will find the right plan for you.</p>
</section>
    </LegalPage>
  )
}
