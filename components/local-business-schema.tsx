import { services } from '@/lib/services'
import { siteDescription } from '@/lib/site'

const FALLBACK_URL = 'https://bourne-tau.vercel.app'

const areaServed = [
  'Wimborne',
  'Bournemouth',
  'Poole',
  'Ringwood',
  'Ferndown',
  'Christchurch',
  'Verwood',
  'Broadstone',
  'Corfe Mullen',
  'West Moors',
]

export function LocalBusinessSchema() {
  const url = (process.env.NEXT_PUBLIC_SITE_URL || FALLBACK_URL).replace(/\/+$/, '')

  const data = {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    '@id': `${url}/#business`,
    name: 'Bourne Carpentry',
    description: siteDescription,
    url,
    logo: `${url}/art/logo-moth.png`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Wimborne',
      addressRegion: 'Dorset',
      addressCountry: 'GB',
    },
    areaServed: areaServed.map((name) => ({ '@type': 'City', name })),
    parentOrganization: { '@type': 'Organization', name: 'Bourne Moth' },
    knowsAbout: services.map((s) => s.name),
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  )
}
