import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { SITE_NAME, SITE_DESCRIPTION, siteUrl } from '@/lib/site'

export const metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: `${SITE_NAME} — Strategic PR for Kenyan Brands`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    'public relations kenya', 'PR agency nairobi', 'press release kenya',
    'media relations kenya', 'shiko pr', 'kenya pr firm', 'brand communications kenya',
  ],
  applicationName: SITE_NAME,
  robots: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
    'max-snippet': -1,
  },
  openGraph: {
    siteName: SITE_NAME,
    type: 'website',
    locale: 'en_KE',
    url: '/',
  },
  twitter: { card: 'summary_large_image' },
}

export const viewport = {
  themeColor: '#0f172a',
}

const schemaJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      name: SITE_NAME,
      url: siteUrl(),
      logo: { '@type': 'ImageObject', url: `${siteUrl()}/logo.svg` },
      description: SITE_DESCRIPTION,
    },
    {
      '@type': 'WebSite',
      name: SITE_NAME,
      url: siteUrl(),
      description: SITE_DESCRIPTION,
      inLanguage: 'en-KE',
      publisher: { '@type': 'Organization', name: SITE_NAME, url: siteUrl() },
      potentialAction: {
        '@type': 'SearchAction',
        target: {
          '@type': 'EntryPoint',
          urlTemplate: `${siteUrl()}/search?q={search_term_string}`,
        },
        'query-input': 'required name=search_term_string',
      },
    },
  ],
}

const themeInit = `(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark')t='light';document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme='light'}})()`

export default function RootLayout({ children }) {
  return (
    <html lang="en-KE">
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaJsonLd) }}
        />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
