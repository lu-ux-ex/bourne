import { quoteSteps } from '@/lib/site'
import { Container } from '@/components/site/page-parts'
import { QuoteForm } from '@/components/site/quote-form'

export function QuoteSteps({ className }: { className?: string }) {
  return (
    <ol className={className}>
      {quoteSteps.map((s, i) => (
        <li key={s.title} className="flex gap-4">
          <span
            aria-hidden="true"
            className="flex size-11 shrink-0 items-center justify-center border-2 border-chocolate bg-paper font-display text-xl"
          >
            {i + 1}
          </span>
          <div>
            <h3 className="text-xl">{s.title}</h3>
            <p className="mt-1 leading-relaxed">{s.body}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}

export function QuoteSection() {
  return (
    <section id="quote" className="border-y-2 border-chocolate bg-camel py-16" aria-labelledby="quote-heading">
      <Container className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <p className="mb-2 text-sm font-bold uppercase tracking-[0.18em]">Free quote</p>
          <h2 id="quote-heading" className="text-3xl md:text-4xl">
            Three steps to a free written quote
          </h2>
          <QuoteSteps className="mt-8 space-y-6" />
          <p className="mt-8 text-sm leading-relaxed">
            Quotes are free. Measuring up for materials is at my cost. Surveys, investigation and design are charged, and
            I show the fee before you commit to anything.
          </p>
        </div>
        <div className="flash-border bg-paper p-5 sm:p-7">
          <QuoteForm />
        </div>
      </Container>
    </section>
  )
}
