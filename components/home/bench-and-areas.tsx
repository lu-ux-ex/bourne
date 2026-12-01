import Link from 'next/link'
import { MapPin } from 'lucide-react'
import { Container } from '@/components/site/page-parts'
import { GhostButton } from '@/components/site/cta-links'
import { areas, otherAreas } from '@/lib/areas'

export function FromTheBench() {
  return (
    <section className="border-y-2 border-chocolate bg-paper-deep py-16" aria-labelledby="bench-heading">
      <Container className="grid gap-8 lg:grid-cols-[1fr_1fr]">
        <div>
          <p className="mb-2 text-sm font-bold uppercase tracking-[0.18em]">From the bench</p>
          <h2 id="bench-heading" className="text-3xl md:text-4xl">
            One carpenter, from first visit to final fix
          </h2>
        </div>
        <div className="space-y-4 text-lg leading-relaxed">
          <p>
            I am Luke. I grew up in Bournemouth, I am based in Wimborne, and I have been a carpenter for over 20
            years. You deal with me from the first message to the last screw.
          </p>
          <p>
            I hold an SMSTS certificate, I am an FPA member, and I hold a FireQual certificate in fire door
            installation. I will tell you straight if a job is not worth doing.
          </p>
          <GhostButton href="/about">More about me</GhostButton>
        </div>
      </Container>
    </section>
  )
}

export function WhereIWork() {
  return (
    <section className="py-16" aria-labelledby="areas-heading">
      <Container>
        <p className="mb-2 text-sm font-bold uppercase tracking-[0.18em]">Where I work</p>
        <h2 id="areas-heading" className="text-3xl md:text-4xl">
          Wimborne, Poole, Bournemouth and nearby
        </h2>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {areas.map((a) => (
            <li key={a.slug}>
              <Link href={`/areas/${a.slug}`} className="lift flex h-full gap-3 border-2 border-chocolate bg-paper p-4">
                <MapPin aria-hidden="true" className="mt-1 size-5 shrink-0" />
                <span>
                  <span className="block font-display text-xl uppercase">{a.name}</span>
                  <span className="mt-1 block text-sm leading-relaxed">{a.blurb}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm">
          Also covering {otherAreas.join(', ')}. Pages for these are added as real jobs come in.
        </p>
      </Container>
    </section>
  )
}
