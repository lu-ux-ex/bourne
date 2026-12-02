import type { Metadata } from 'next'
import { services } from '@/lib/services'
import { Container, CtaBand, PageHero } from '@/components/site/page-parts'
import { EmblemCard } from '@/components/home/flash-sheet'

export const metadata: Metadata = {
  title: 'Carpentry services in Wimborne, Poole & Bournemouth',
  description:
    'Bespoke joinery, media walls, understairs storage, doors, fire doors, timber windows, flooring, outdoor and structural carpentry, and repairs.',
  alternates: { canonical: '/services' },
}

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Services' }]}
        title="Services"
        lead="Nine kinds of carpentry, each with a plain explanation of how it works and whether you really need it. Timber only: no uPVC."
      />
      <Container className="py-12">
        <ul className="grid grid-cols-2 gap-4 border-2 border-chocolate bg-camel/50 p-3 sm:p-5 md:grid-cols-3 md:gap-5">
          {services.map((s) => (
            <li key={s.slug} className="flex">
              <EmblemCard service={s} />
            </li>
          ))}
        </ul>
      </Container>
      <CtaBand />
    </>
  )
}
