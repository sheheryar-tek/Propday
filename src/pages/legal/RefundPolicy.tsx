import { LegalPage } from './LegalPage'

export function RefundPolicy() {
  return (
    <LegalPage
      title={"Refund Policy | PropDay"}
      heading={"Refund Policy"}
      description={"When Flowbridge Ltd (Propday) gives refunds on Propday monthly and annual subscriptions."}
      ogDescription={"When Flowbridge Ltd (Propday) gives refunds on Propday monthly and annual subscriptions."}
      canonical={"https://propday.com/legal/refund-policy"}
      claude={"PropDay legal page: Refund Policy. A purple-branded UK property management SaaS policy document with a sticky table of contents, numbered sections and tables. Also known as a legal notice or policy page."}
      jsonLd={"{\"@context\": \"https://schema.org\", \"@type\": \"WebPage\", \"name\": \"Refund Policy\", \"url\": \"https://propday.com/legal/refund-policy\", \"inLanguage\": \"en-GB\", \"dateModified\": \"2026-12-16\", \"publisher\": {\"@type\": \"Organization\", \"name\": \"Flowbridge Ltd\", \"alternateName\": \"Propday\"}}"}
      updated={"Last updated: 16 December 2026"}
      toc={<><li><a href="#free-trial">1. Free trial</a></li><li><a href="#monthly-subscriptions">2. Monthly subscriptions</a></li><li><a href="#annual-subscriptions">3. Annual subscriptions</a></li><li><a href="#changing-plans">4. Changing plans</a></li><li><a href="#onboarding-data-migration-and-add-ons">5. Onboarding, data migration and add-ons</a></li><li><a href="#when-we-always-refund">6. When we always refund</a></li><li><a href="#consumers">7. Consumers</a></li><li><a href="#how-to-ask-for-a-refund">8. How to ask for a refund</a></li><li><a href="#your-data-after-cancellation">9. Your data after cancellation</a></li></>}
    >
      <p>This policy explains when Flowbridge Ltd ("Propday") gives refunds on Propday subscriptions. It forms part of our Terms & Conditions.</p>
<section id="free-trial"><h2><span className="n">1.</span>Free trial</h2>
<p>New customers can try Propday free for 14 days. We do not take payment during the trial, so there is nothing to refund. If you do not subscribe by the end of the trial, your account is paused and your data is kept for 30 days before deletion.</p>
</section>
<section id="monthly-subscriptions"><h2><span className="n">2.</span>Monthly subscriptions</h2>
<p>Monthly plans are paid in advance and renew each month until cancelled. You can cancel at any time by emailing <a href="mailto:developers@propday.com">developers@propday.com</a>. We need 30 days' written notice. Your subscription then ends at the close of the billing month in which the notice period ends, and you keep access until then. We do not refund part-used months.</p>
</section>
<section id="annual-subscriptions"><h2><span className="n">3.</span>Annual subscriptions</h2>
<p>Annual plans are paid in advance for 12 months at a discounted rate.</p>
<ul>
<li><strong>First 14 days:</strong> if you cancel within 14 days of your first annual payment, we refund it in full.</li>
<li><strong>After that:</strong> annual fees are not refundable. Annual plans renew automatically for another 12 months unless you give at least 90 days' written notice before the renewal date. If you do, your plan stays active until the end of the paid year and then ends.</li>
</ul>
</section>
<section id="changing-plans"><h2><span className="n">4.</span>Changing plans</h2>
<ul>
<li><strong>Upgrades</strong> take effect straight away. We charge the difference for the rest of the billing period.</li>
<li><strong>Downgrades</strong> take effect at the next renewal. We do not refund the difference for the current period.</li>
</ul>
</section>
<section id="onboarding-data-migration-and-add-ons"><h2><span className="n">5.</span>Onboarding, data migration and add-ons</h2>
<p>One-off fees for onboarding, training or data migration are not refundable once the work has started. Usage-based add-ons, such as tenant screening credits and extra e-signature packs, are not refundable once used.</p>
</section>
<section id="when-we-always-refund"><h2><span className="n">6.</span>When we always refund</h2>
<p>We will refund you, in part or in full, if:</p>
<ul>
<li>we charged you twice or charged the wrong amount</li>
<li>you were charged after you cancelled correctly</li>
<li>Propday was unavailable for longer than our service level allows, as set out in section 7 of our Terms & Conditions</li>
<li>we end your subscription without cause, in which case we refund any prepaid fees for the unused period</li>
</ul>
</section>
<section id="consumers"><h2><span className="n">7.</span>Consumers</h2>
<p>Propday is sold to businesses. If you are an individual landlord buying as a consumer, you also have a legal right to cancel within 14 days of subscribing under the Consumer Contracts Regulations 2013. If you ask us to start the service in that time, we may deduct an amount for the days you used. Nothing in this policy affects your statutory rights.</p>
</section>
<section id="how-to-ask-for-a-refund"><h2><span className="n">8.</span>How to ask for a refund</h2>
<p>Email <a href="mailto:developers@propday.com">developers@propday.com</a> from the account owner's email address with your company name, invoice number and the reason for the request. We reply within 5 working days. Approved refunds go back to the original payment method within 10 working days.</p>
</section>
<section id="your-data-after-cancellation"><h2><span className="n">9.</span>Your data after cancellation</h2>
<p>After your subscription ends, you can export your data for 90 days. After that, we delete it as described in our Privacy Policy.</p>
</section>
    </LegalPage>
  )
}
