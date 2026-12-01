import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Alfa_Slab_One, Work_Sans, Caveat } from 'next/font/google'
import { site } from '@/lib/site'
import { areas, otherAreas } from '@/lib/areas'
import { Header } from '@/components/site/header'
import { Footer } from '@/components/site/footer'
import { CookieBanner } from '@/components/site/cookie-banner'
import { JsonLd } from '@/components/site/page-parts'
import './globals.css'

const alfa = Alfa_Slab_One({ subsets: ['latin'], weight: '400', variable: '--font-alfa', display: 'swap' })
const work = Work_Sans({ subsets: ['latin'], variable: '--font-work', display: 'swap' })
const caveat = Caveat({ subsets: ['latin'], variable: '--font-caveat', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'Bourne Carpentry | Carpenter in Wimborne, Poole & Bournemouth',
    template: '%s | Bourne Carpentry',
  },
  description:
    'Carpenter based in Wimborne with over 20 years’ experience. Joinery, doors, fire doors, timber windows, flooring and more across Wimborne, Poole, Bournemouth and Ringwood. Free quotes.',
  applicationName: 'Bourne Carpentry',
  openGraph: {
    type: 'website',
    siteName: 'Bourne Carpentry',
    locale: 'en_GB',
    images: [{ url: '/art/logo-moth.png', width: 1408, height: 768, alt: 'Bourne Carpentry moth logo' }],
  },
  twitter: { card: 'summary_large_image' },
  alternates: { canonical: '/' },
  icons: { icon: '/icon.svg', apple: '/apple-icon.png' },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#F3ECDF',
}

const localBusiness = {
  '@context': 'https://schema.org',
  '@type': 'HomeAndConstructionBusiness',
  name: 'Bourne Carpentry',
  url: site.url,
  image: `${site.url}/art/logo-moth.png`,
  description: 'Carpenter based in Wimborne, Dorset, serving Wimborne, Poole, Bournemouth, Ringwood and nearby.',
  address: { '@type': 'PostalAddress', addressLocality: 'Wimborne', addressCountry: 'GB' },
  areaServed: [...areas.map((a) => a.name), ...otherAreas].map((name) => ({ '@type': 'City', name })),
  knowsAbout: ['Carpentry', 'Joinery', 'Fire door installation', 'Timber windows', 'Flooring'],
  ...(site.phone ? { telephone: site.phone } : {}),
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB" className={`${alfa.variable} ${work.variable} ${caveat.variable}`}>
      <body>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <CookieBanner />
        <JsonLd data={localBusiness} />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
