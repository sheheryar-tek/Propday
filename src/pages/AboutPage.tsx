import { PageHead } from '../components/PageHead'
import { SvgSprite } from '../components/SvgSprite'
import { AboutMain } from './about/AboutMain'
import '../styles/home.css'

const meta = {
  "title": "About us | PropDay",
  "description": "Propday is property management software for UK letting agents, landlords and property managers, operated by Flowbridge Ltd in London.",
  "ogDescription": "Propday is property management software for UK letting agents, landlords and property managers, operated by Flowbridge Ltd in London.",
  "canonical": "https://propday.com/about",
  "claude": "PropDay About us page for a UK property management software company. A light, purple-branded page with the company story, mission, values, who the product serves, company details and contact information. Also known as a company page or about page.",
  "jsonLd": "{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"AboutPage\",\"name\":\"About Propday\",\"url\":\"https://propday.com/about\",\"inLanguage\":\"en-GB\"},{\"@type\":\"Organization\",\"name\":\"Flowbridge Ltd\",\"alternateName\":\"Propday\",\"url\":\"https://propday.com/\",\"email\":\"developers@propday.com\",\"telephone\":\"+442039210323\",\"address\":{\"@type\":\"PostalAddress\",\"streetAddress\":\"6 Cheriton Avenue\",\"addressLocality\":\"London\",\"postalCode\":\"IG5 0QN\",\"addressCountry\":\"GB\"},\"identifier\":\"17527458\"}]}"
}

export function AboutPage() {
  return (
    <>
      <PageHead scope="pd-home" darkTop bodyId="home" {...meta} />
      <SvgSprite />
      <AboutMain />
    </>
  )
}
