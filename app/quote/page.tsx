import type { Metadata } from 'next'
import { Container, PageHero } from '@/components/site/page-parts'
import { QuoteForm } from '@/components/site/quote-form'
import { QuoteSteps } from '@/components/home/quote-section'
import { CallButton } from '@/components/site/cta-links'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Get a free carpentry quote',
  description:
    'Request a free written carpentry quote in Wimborne, Poole, Bournemouth, Ringwood and nearby. Tell me about the job, fill in a short self-survey, get your quote.',
  alternates: { canonical: '/quote' },
}

export default function QuotePage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Get a quote' }]}
        title="Get a free quote"
        lead="Tell me about the job. I&apos;ll send a short self-survey link by reply, then a free written quote."
      />
      <Container className="grid gap-10 py-12 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <QuoteSteps className="space-y-6" />
          <div className="mt-8 border-2 border-chocolate bg-camel p-5">
            <h2 className="text-xl">What costs what</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
              <li>Quotes are free.</li>
              <li>Measuring up for materials is at my cost.</li>
              <li>Surveys, investigation and design are charged, and the fee is shown upfront.</li>
            </ul>
          </div>
          <div id="contact" className="mt-8">
            <h2 className="text-xl">Contact</h2>
            <p className="mt-2 leading-relaxed">
              Based in {site.base}. {site.email ? <>Email: {site.email}.</> : 'Use the form to get in touch.'}
            </p>
            <div className="mt-4">
              <CallButton />
            </div>
          </div>
        </div>
        <div className="flash-border h-fit bg-paper p-5 sm:p-7">
          <QuoteForm />
        </div>
      </Container>
    </>
  )
}
