import type { MetadataRoute } from 'next'
import { site } from '@/lib/site'
import { services } from '@/lib/services'
import { areas } from '@/lib/areas'
import { legalPages } from '@/lib/legal'

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '',
    '/services',
    '/areas',
    '/bench-ledger',
    ...(site.showToolReviews ? ['/blood-sweat-sawdust'] : []),
    '/about',
    '/quote',
    ...services.map((s) => `/services/${s.slug}`),
    ...areas.map((a) => `/areas/${a.slug}`),
    ...legalPages.map((p) => `/legal/${p.slug}`),
  ]
  return paths.map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency: 'monthly',
    priority: path === '' ? 1 : path.startsWith('/legal') ? 0.2 : 0.7,
  }))
}
