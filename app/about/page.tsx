import type { Metadata } from 'next'
import { Star } from 'lucide-react'
import { Container, CtaBand, PageHero } from '@/components/site/page-parts'
import { credentials, site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'About Luke: carpenter in Wimborne',
  description:
    'Luke is a carpenter with over 20 years’ experience, based in Wimborne, with SMSTS, FPA membership and a FireQual certificate in fire door installation.',
  alternates: { canonical: '/about' },
}

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'About' }]}
        title="From the bench"
        lead="One carpenter, from the first message to the last screw."
      />
      <Container className="grid gap-10 py-12 lg:grid-cols-[1.3fr_1fr]">
        <div className="max-w-2xl space-y-5 text-lg leading-relaxed">
          <p>
            I&apos;m Luke. I grew up in Bournemouth and I&apos;m based in Wimborne. I&apos;ve been a carpenter for over 20 years.
          </p>
          <p>
            I started this site because most people do not know what a carpentry job actually involves, or whether they
            need it at all. So the guides are free, the quotes are free, and I&apos;ll say so if a job is not worth doing.
          </p>
          <h2 className="pt-4 text-2xl">How I charge</h2>
          <p>
            Quotes are free. Measuring up for materials is at my cost. Surveys, investigation and design work are
            charged, and I show the fee upfront before you commit.
          </p>
          <h2 className="pt-4 text-2xl">What I don&apos;t do</h2>
          <p>I don&apos;t do uPVC work. Timber only.</p>
          <p className="text-base">
            Bourne Carpentry is part of the {site.group} group.
          </p>
        </div>
        <aside className="h-fit border-2 border-chocolate bg-camel p-6">
          <h2 className="text-xl">Qualifications</h2>
          <ul className="mt-4 space-y-3">
            {credentials.slice(0, 4).map((c) => (
              <li key={c} className="flex gap-2 leading-relaxed">
                <Star aria-hidden="true" className="mt-1.5 size-3.5 shrink-0 fill-chocolate" />
                {c}
              </li>
            ))}
          </ul>
          {!site.publicLiability && (
            <p className="mt-4 text-sm leading-relaxed">Please ask about insurance when you request a quote.</p>
          )}
        </aside>
      </Container>
      <CtaBand />
    </>
  )
}
