import '@nigerian-design-system/styles';
import { type ReactNode, useState } from 'react';
import {
  Banner,
  CookieBanner,
  Footer,
  Header,
} from '@nigerian-design-system/react';

export function GovernmentAppShell({ children }: { children: ReactNode }) {
  const [showCookies, setShowCookies] = useState(true);

  return (
    <>
      <a className="nds-skip-link" href="#main">
        Skip to main content
      </a>

      <Banner
        type="official"
        knowHref="/how-you-know"
        knowText="How you know"
      />

      <Header
        device="desktop"
        organisation={{
          type: 'ministry',
          name: 'Communications, Innovation and Digital Economy',
          href: '/',
        }}
        navigationItems={[
          { label: 'Home', href: '/', current: true },
          {
            label: 'Services',
            subMenu: {
              type: 'list',
              links: [
                { label: 'Passports', href: '/services/passports' },
                { label: 'Business registration', href: '/services/business' },
              ],
            },
          },
          { label: 'Contact', href: '/contact' },
        ]}
        showSearch
        showReportGov
      />

      <main id="main" className="nds-container">
        {children}
      </main>

      <Footer
        layout="columns"
        size="xl"
        data={{
          organisation: {
            namePrefix: 'Federal Ministry of',
            name: 'Communications, Innovation and Digital Economy',
            href: '/',
            logoSrc: '/images/coat-of-arms.png',
          },
          groups: [
            {
              heading: 'Services',
              links: [
                { label: 'Passports', href: '/services/passports' },
                { label: 'Business registration', href: '/services/business' },
              ],
            },
          ],
          contact: {
            email: 'info@fmcide.gov.ng',
            phone: { href: 'tel:+2348001234567', label: '0800 123 4567' },
            address: {
              region: 'Federal Capital Territory',
              lines: (
                <>
                  Federal Secretariat, Phase 1
                  <br />
                  Shehu Shagari Way, Abuja
                </>
              ),
            },
          },
          legal: [
            { type: 'link', label: 'Privacy policy', href: '/privacy' },
            { type: 'cookie-settings', label: 'Cookie settings' },
            { type: 'link', label: 'Accessibility statement', href: '/accessibility' },
            { type: 'link', label: 'Terms of use', href: '/terms' },
          ],
          copyright: '© 2026 Federal Ministry of Communications, Innovation and Digital Economy',
        }}
      />

      {showCookies && (
        <CookieBanner
          title="We use cookies to improve this website"
          messageLead="We’d like to use analytics cookies to count visits and see which pages are useful. Read our "
          privacyHref="/privacy"
          privacyLinkText="Privacy policy"
          messageTail="."
          acceptLabel="Accept"
          rejectLabel="Reject"
          placement="bottom-right"
          onAccept={() => setShowCookies(false)}
          onReject={() => setShowCookies(false)}
        />
      )}
    </>
  );
}
