import { Outlet } from 'react-router-dom'
import type { RouteRecord } from 'vite-react-ssg'
import { CookieBanner } from './components/CookieBanner'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { CookieProvider } from './cookie/CookieProvider'
import { HomePage } from './pages/HomePage'
import { CookiePolicy } from './pages/legal/CookiePolicy'
import { FairUsagePolicy } from './pages/legal/FairUsagePolicy'
import { PrivacyPolicy } from './pages/legal/PrivacyPolicy'
import { RefundPolicy } from './pages/legal/RefundPolicy'
import { TermsAndConditions } from './pages/legal/TermsAndConditions'

function Root() {
  return (
    <CookieProvider>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <Outlet />
      <Footer />
      <CookieBanner />
    </CookieProvider>
  )
}

export const routes: RouteRecord[] = [
  {
    path: '/',
    element: <Root />,
    children: [
      { index: true, Component: HomePage, entry: 'src/pages/HomePage.tsx' },
      { path: 'legal/privacy-policy', Component: PrivacyPolicy, entry: 'src/pages/legal/PrivacyPolicy.tsx' },
      { path: 'legal/terms-and-conditions', Component: TermsAndConditions, entry: 'src/pages/legal/TermsAndConditions.tsx' },
      { path: 'legal/refund-policy', Component: RefundPolicy, entry: 'src/pages/legal/RefundPolicy.tsx' },
      { path: 'legal/fair-usage-policy', Component: FairUsagePolicy, entry: 'src/pages/legal/FairUsagePolicy.tsx' },
      { path: 'legal/cookie-policy', Component: CookiePolicy, entry: 'src/pages/legal/CookiePolicy.tsx' },
    ],
  },
]
