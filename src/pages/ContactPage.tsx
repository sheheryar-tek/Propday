import { PageHead } from '../components/PageHead'
import { SvgSprite } from '../components/SvgSprite'
import { ContactMain } from './contact/ContactMain'
import '../styles/home.css'

const meta = {
  "title": "Contact us | PropDay",
  "description": "Contact Propday by email at developers@propday.com, by phone on 020 3921 0323, or at 6 Cheriton Avenue, London, IG5 0QN.",
  "ogDescription": "Contact Propday by email, phone or post. We would love to hear from you.",
  "canonical": "https://propday.com/contact",
  "claude": "PropDay Contact us page for a UK property management software company. A light, purple-branded page with contact details, a message form and a location map card. Also known as a contact page or get in touch page.",
  "jsonLd": "{\"@context\":\"https://schema.org\",\"@type\":\"ContactPage\",\"name\":\"Contact Propday\",\"url\":\"https://propday.com/contact\",\"inLanguage\":\"en-GB\",\"mainEntity\":{\"@type\":\"Organization\",\"name\":\"Flowbridge Ltd\",\"alternateName\":\"Propday\",\"email\":\"developers@propday.com\",\"telephone\":\"+442039210323\",\"address\":{\"@type\":\"PostalAddress\",\"streetAddress\":\"6 Cheriton Avenue\",\"addressLocality\":\"London\",\"postalCode\":\"IG5 0QN\",\"addressCountry\":\"GB\"}}}"
}

export function ContactPage() {
  return (
    <>
      <PageHead scope="pd-home" darkTop bodyId="home" {...meta} />
      <SvgSprite />
      <ContactMain />
    </>
  )
}
