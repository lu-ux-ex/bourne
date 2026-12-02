import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Alfa_Slab_One, Work_Sans, Caveat } from 'next/font/google'
import { site, siteDescription } from '@/lib/site'
import { Header } from '@/components/site/header'
import { Footer } from '@/components/site/footer'
import { CookieBanner } from '@/components/site/cookie-banner'
import { LocalBusinessSchema } from '@/components/local-business-schema'
import './globals.css'

const alfa = Alfa_Slab_One({ subsets: ['latin'], weight: '400', variable: '--font-alfa', display: 'swap' })
const work = Work_Sans({ subsets: ['latin'], variable: '--font-work', display: 'swap' })
const caveat = Caveat({ subsets: ['latin'], variable: '--font-caveat', display: 'swap' })

const allowIndexing = process.env.NEXT_PUBLIC_ALLOW_INDEXING === 'true'

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'Bourne Carpentry | Carpenter in Wimborne, Poole & Bournemouth',
    template: '%s | Bourne Carpentry',
  },
  description: siteDescription,
  robots: allowIndexing ? { index: true, follow: true } : { index: false, follow: false },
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

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB" className={`${alfa.variable} ${work.variable} ${caveat.variable}`}>
      <body>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <CookieBanner />
        <LocalBusinessSchema />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
