import type { Metadata } from 'next'
import Link from 'next/link'
import { MapPin } from 'lucide-react'
import { areas, otherAreas } from '@/lib/areas'
import { Container, CtaBand, PageHero } from '@/components/site/page-parts'

export const metadata: Metadata = {
  title: 'Areas covered: Wimborne, Poole, Bournemouth, Ringwood and nearby',
  description:
    'Carpentry across Wimborne, Bournemouth, Poole, Ringwood, Ferndown and Christchurch, with more areas added as real jobs come in.',
  alternates: { canonical: '/areas' },
}

export default function AreasPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Areas' }]}
        title="Areas"
        lead="Based in Wimborne and working across east Dorset. Each area page has its own local notes."
      />
      <Container className="py-12">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {areas.map((a) => (
            <li key={a.slug}>
              <Link href={`/areas/${a.slug}`} className="lift flex h-full gap-3 border-2 border-chocolate bg-paper p-5">
                <MapPin aria-hidden="true" className="mt-1 size-5 shrink-0" />
                <span>
                  <span className="block font-display text-2xl uppercase">{a.name}</span>
                  <span className="mt-2 block leading-relaxed">{a.blurb}</span>
                  {a.neighbourhoods && (
                    <span className="mt-2 block text-sm font-semibold">
                      Includes {a.neighbourhoods.map((n) => n.name).join(', ')}
                    </span>
                  )}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <section className="mt-10 border-2 border-chocolate bg-paper-deep p-5">
          <h2 className="text-xl">Also covering</h2>
          <p className="mt-2 leading-relaxed">
            {otherAreas.join(', ')}. These get their own pages as real jobs come in. In the meantime, send a quote
            request and I&apos;ll tell you if I can get to you.
          </p>
        </section>
      </Container>
      <CtaBand />
    </>
  )
}
