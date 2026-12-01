import type { Metadata } from 'next'
import { Star } from 'lucide-react'
import { Container, PageHero } from '@/components/site/page-parts'
import { CtaBand } from '@/components/site/page-parts'

export const metadata: Metadata = {
  title: 'Blood, Sweat & Sawdust: honest tool reviews',
  description:
    'Tool reviews scored as fight cards across four rounds: build, power, comfort and value. Verdicts from a working carpenter.',
  alternates: { canonical: '/blood-sweat-sawdust' },
}

const rounds = [
  { name: 'Build', question: 'Does it feel made to last?' },
  { name: 'Power', question: 'Does it do the job without a fight?' },
  { name: 'Comfort', question: 'Can you use it all day?' },
  { name: 'Value', question: 'Is it worth the money?' },
]

export default function BloodSweatSawdustPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Blood, Sweat & Sawdust' }]}
        title="Blood, Sweat & Sawdust"
        lead="Tool reviews, fought over four rounds. No sponsored scores: just what the tool is used for, how it held up and a verdict."
      />
      <Container className="space-y-14 py-12">
        <section
          aria-labelledby="card"
          className="relative border-4 border-chocolate bg-paper-deep p-6 text-center shadow-[8px_8px_0_#3a2a1f] sm:p-10"
        >
          <p className="text-sm font-bold uppercase tracking-[0.3em]">Live from the workshop</p>
          <h2 id="card" className="mt-3 text-4xl sm:text-6xl">
            Tonight&apos;s card
          </h2>
          <div className="mx-auto mt-6 flex max-w-xl items-center gap-4" aria-hidden="true">
            <span className="h-1 flex-1 bg-chocolate" />
            <span className="flex gap-2">
              <Star className="size-4 fill-chocolate" />
              <Star className="size-4 fill-chocolate" />
              <Star className="size-4 fill-chocolate" />
            </span>
            <span className="h-1 flex-1 bg-chocolate" />
          </div>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed">
            The first bouts are being lined up. Reviews appear here as they are published, each as a fight card with a
            verdict, what the tool is used for and a video you can click to load.
          </p>
        </section>

        <section aria-labelledby="rounds">
          <h2 id="rounds" className="text-3xl">
            The four rounds
          </h2>
          <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {rounds.map((r, i) => (
              <li key={r.name} className="border-4 border-chocolate bg-paper p-5 shadow-[4px_4px_0_#3a2a1f]">
                <p className="font-display text-5xl text-camel [-webkit-text-stroke:2px_#3a2a1f]">{i + 1}</p>
                <h3 className="mt-2 text-xl">{r.name}</h3>
                <p className="mt-1 leading-relaxed">{r.question}</p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="fair" className="border-2 border-chocolate bg-camel p-6">
          <h2 id="fair" className="text-2xl">
            How it works
          </h2>
          <p className="mt-3 max-w-3xl leading-relaxed">
            Some reviews link to Amazon. As an Amazon Associate I earn from qualifying purchases. Any review with an
            affiliate link says so at the top, and the link is marked as sponsored. Read the{' '}
            <a href="/legal/reviews-policy" className="font-semibold underline underline-offset-4">
              reviews policy
            </a>
            .
          </p>
        </section>
      </Container>
      <CtaBand />
    </>
  )
}
