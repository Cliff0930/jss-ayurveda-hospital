import type { Metadata, Viewport } from 'next';
import { Fraunces, Plus_Jakarta_Sans } from 'next/font/google';

import { FloatingActions } from '@/components/layout/FloatingActions';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { media } from '@/lib/media';
import { contact, isIndexable, site } from '@/lib/site';

import './globals.css';

const fraunces = Fraunces({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-fraunces',
  axes: ['SOFT', 'WONK', 'opsz'],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jakarta',
});

/** Refreshes static pages daily, so the footer year never freezes at build time. */
export const revalidate = 86400;

const shareImage = '/photos/og-hospital-front.jpg';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name}, ${site.city} — Ayurvedic Care Since ${site.established}`,
    template: `%s | ${site.name}, ${site.city}`,
  },
  description: site.description,
  // './' resolves against each page's own path, giving every page a self-canonical.
  alternates: { canonical: './' },
  applicationName: site.name,
  keywords: [
    'Ayurveda hospital Mysuru',
    'Panchakarma treatment Mysuru',
    'JSS Ayurveda Hospital',
    'Ayurvedic treatment Karnataka',
    'NABH accredited Ayurveda hospital',
    'Ayurvedic doctors Mysuru',
  ],
  authors: [{ name: site.legalName }],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: './',
    siteName: site.name,
    images: [{ url: shareImage, width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: 'summary_large_image',
    images: [shareImage],
  },
  robots: isIndexable ? { index: true, follow: true } : { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: '#123529',
  colorScheme: 'light',
};

/** Schema.org record so search engines can surface hours, address and phone. */
const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'Hospital',
  name: site.legalName,
  alternateName: site.name,
  url: site.url,
  logo: new URL(media.logo, site.url).href,
  image: new URL(shareImage, site.url).href,
  description: site.description,
  telephone: contact.phones[0].href.replace('tel:', ''),
  email: contact.email,
  foundingDate: String(site.established),
  medicalSpecialty: 'Ayurvedic Medicine',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'No. 41/E, Lalithadripura Road, Alanahalli',
    addressLocality: 'Mysuru',
    addressRegion: 'Karnataka',
    postalCode: '570028',
    addressCountry: 'IN',
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '08:00',
      closes: '16:30',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: 'Sunday',
      opens: '09:00',
      closes: '13:00',
    },
  ],
  parentOrganization: {
    '@type': 'Organization',
    name: 'JSS Mahavidyapeetha',
    url: 'https://jssonline.org',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // Next scrolls through each section on navigation; without data-scroll-behavior the CSS smooth
    // scroll interrupts it and pages open at their second section.
    <html lang="en-IN" data-scroll-behavior="smooth" className={`${fraunces.variable} ${jakarta.variable}`}>
      <body className="min-h-dvh antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-100 focus:rounded-full focus:bg-jade-900 focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-sand-50"
        >
          Skip to content
        </a>

        <noscript>
          <style>{'.reveal{opacity:1!important;transform:none!important}'}</style>
        </noscript>

        <Header />
        <main id="main">{children}</main>
        <Footer />
        <FloatingActions />

        <script
          type="application/ld+json"
          // Static, developer-authored JSON — no user input reaches this string.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </body>
    </html>
  );
}
