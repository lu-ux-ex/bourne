import type { Metadata } from 'next'
import Link from 'next/link'
import { glossary, fixings } from '@/lib/ledger'
import { services } from '@/lib/services'
import { Container, CtaBand, JsonLd, PageHero } from '@/components/site/page-parts'
import { ScrapbookSpread } from '@/components/home/ledger-teaser'

export const metadata: Metadata = {
  title: 'Bench Ledger: carpentry guides, glossary and fixings key',
  description:
    'Free plain-English carpentry guides, light DIY walk-throughs, an A to Z glossary and a fixings key from a Wimborne carpenter.',
  alternates: { canonical: '/bench-ledger' },
}

export default function BenchLedgerPage() {
  const letters = Array.from(new Set(glossary.map((g) => g.term[0].toUpperCase())))

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'DefinedTermSet',
          name: 'Bench Ledger carpentry glossary',
          hasDefinedTerm: glossary.map((g) => ({ '@type': 'DefinedTerm', name: g.term, description: g.meaning })),
        }}
      />
      <PageHero
        crumbs={[{ label: 'Bench Ledger' }]}
        title="The Bench Ledger"
        lead="Free guides, light DIY walk-throughs, a glossary and a fixings key. Written plainly, with the honest bit about when to stop and call someone."
      />
      <Container className="space-y-20 py-12">
        <section aria-labelledby="guides">
          <h2 id="guides" className="text-3xl">
            Guides and DIY guides
          </h2>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed">
            Full guides are being added. Each service page already has a lite DIY guide with a clear note on when to
            stop.
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}#diy`} className="lift block border-2 border-chocolate bg-paper p-4">
                  <span className="block font-display text-lg uppercase">{s.name}</span>
                  <span className="mt-1 block text-sm underline underline-offset-4">Lite DIY guide</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-12">
            <ScrapbookSpread />
          </div>
        </section>

        <section id="glossary" aria-labelledby="glossary-h">
          <h2 id="glossary-h" className="text-3xl">
            Glossary, A to Z
          </h2>
          <p className="mt-2 text-sm">Letters with entries: {letters.join(' ')}</p>
          <dl className="mt-6 grid gap-x-10 gap-y-0 md:grid-cols-2">
            {glossary.map((g) => (
              <div key={g.term} className="border-b border-chocolate/30 py-3">
                <dt className="font-display text-lg uppercase">{g.term}</dt>
                <dd className="mt-1 leading-relaxed">{g.meaning}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="fixings" aria-labelledby="fixings-h">
          <h2 id="fixings-h" className="text-3xl">
            Fixings key
          </h2>
          <div className="mt-6 overflow-x-auto border-2 border-chocolate">
            <table className="w-full min-w-[560px] text-left">
              <caption className="sr-only">Common fixings, what they are used for and a tip for each</caption>
              <thead className="bg-camel">
                <tr>
                  <th scope="col" className="p-3 font-display text-sm uppercase">Fixing</th>
                  <th scope="col" className="p-3 font-display text-sm uppercase">Used for</th>
                  <th scope="col" className="p-3 font-display text-sm uppercase">Note</th>
                </tr>
              </thead>
              <tbody>
                {fixings.map((f) => (
                  <tr key={f.name} className="border-t border-chocolate/40 align-top">
                    <th scope="row" className="p-3 font-bold">{f.name}</th>
                    <td className="p-3">{f.use}</td>
                    <td className="p-3">{f.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </Container>
      <CtaBand />
    </>
  )
}
