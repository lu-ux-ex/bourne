import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Check, X, AlertTriangle } from 'lucide-react'
import { getService, services } from '@/lib/services'
import { areas } from '@/lib/areas'
import { Container, CtaBand, JsonLd, PageHero } from '@/components/site/page-parts'
import { QuoteForm } from '@/components/site/quote-form'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const service = getService(slug)
  if (!service) return {}
  return {
    title: service.seoTitle,
    description: service.seoDescription,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: { title: service.seoTitle, description: service.seoDescription, url: `/services/${service.slug}` },
  }
}

const toc = [
  ['what', 'What it is'],
  ['how', 'How it works'],
  ['need', 'Do you need it?'],
  ['diy', 'Lite DIY guide'],
  ['terms', 'Fixings and terms'],
  ['price', 'What affects the price'],
  ['faqs', 'Common questions'],
  ['quote', 'Get a quote'],
] as const

export default async function ServicePage({ params }: Props) {
  const { slug } = await params
  const service = getService(slug)
  if (!service) notFound()

  const others = services.filter((s) => s.slug !== service.slug).slice(0, 4)

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: service.faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        }}
      />
      <PageHero
        crumbs={[{ label: 'Services', href: '/services' }, { label: service.name }]}
        title={service.name}
        lead={service.short}
      >
        <div className="relative hidden aspect-square w-52 overflow-hidden border-2 border-chocolate bg-paper md:block">
          <Image src={service.emblem} alt="" fill sizes="208px" className="ink-img scale-[1.2] object-cover" priority />
        </div>
      </PageHero>

      <Container className="grid gap-10 py-12 lg:grid-cols-[220px_1fr]">
        <aside className="hidden lg:block">
          <nav aria-label="On this page" className="sticky top-24 border-2 border-chocolate p-4">
            <p className="font-display text-sm uppercase">On this page</p>
            <ul className="mt-3 space-y-2 text-sm">
              {toc.map(([id, label]) => (
                <li key={id}>
                  <a href={`#${id}`} className="underline-offset-4 hover:underline">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <div className="max-w-3xl space-y-14">
          <Block id="what" title="What it is">
            <p className="text-lg leading-relaxed">{service.what}</p>
          </Block>

          <Block id="how" title="How it works">
            <ol className="space-y-4">
              {service.how.map((step, i) => (
                <li key={step} className="flex gap-4">
                  <span className="flex size-9 shrink-0 items-center justify-center border-2 border-chocolate bg-camel font-display">
                    {i + 1}
                  </span>
                  <p className="leading-relaxed">{step}</p>
                </li>
              ))}
            </ol>
          </Block>

          <Block id="need" title="Do you actually need it?">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="border-2 border-chocolate bg-paper p-5">
                <h3 className="text-lg">Worth doing when</h3>
                <ul className="mt-3 space-y-3">
                  {service.need.yes.map((t) => (
                    <li key={t} className="flex gap-2 leading-relaxed">
                      <Check aria-hidden="true" className="mt-1 size-4 shrink-0" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="border-2 border-chocolate bg-paper-deep p-5">
                <h3 className="text-lg">Maybe not when</h3>
                <ul className="mt-3 space-y-3">
                  {service.need.no.map((t) => (
                    <li key={t} className="flex gap-2 leading-relaxed">
                      <X aria-hidden="true" className="mt-1 size-4 shrink-0" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Block>

          <Block id="diy" title="Lite DIY guide">
            <p className="leading-relaxed">{service.diy.intro}</p>
            <ol className="mt-4 list-decimal space-y-2 pl-6 leading-relaxed marker:font-bold">
              {service.diy.steps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
            <div className="mt-5 flex gap-3 border-2 border-chocolate bg-camel p-4" role="note">
              <AlertTriangle aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
              <p className="leading-relaxed">
                <strong>Stop and call a professional if:</strong> {service.diy.stopIf}
              </p>
            </div>
            <p className="mt-4 text-sm">
              More plain-English help is in the{' '}
              <Link href="/bench-ledger" className="font-semibold underline underline-offset-4">
                Bench Ledger
              </Link>
              .
            </p>
          </Block>

          <Block id="terms" title="Fixings and terms used">
            <dl className="divide-y divide-chocolate/30 border-y-2 border-chocolate">
              {service.terms.map((t) => (
                <div key={t.term} className="grid gap-1 py-3 sm:grid-cols-[180px_1fr]">
                  <dt className="font-bold">{t.term}</dt>
                  <dd className="leading-relaxed">{t.meaning}</dd>
                </div>
              ))}
            </dl>
          </Block>

          <Block id="price" title="What affects the price">
            <ul className="list-disc space-y-2 pl-6 leading-relaxed">
              {service.price.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <p className="mt-4 leading-relaxed">
              Quotes are free. Measuring up for materials is at my cost. Surveys, investigation and design are charged,
              and the fee is shown upfront.
            </p>
          </Block>

          <Block id="faqs" title="Common questions">
            <div className="space-y-3">
              {service.faqs.map((f) => (
                <details key={f.q} className="group border-2 border-chocolate bg-paper p-4">
                  <summary className="cursor-pointer font-semibold">{f.q}</summary>
                  <p className="mt-3 leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </Block>

          <Block id="quote" title={`Get a free quote for ${service.name.toLowerCase()}`}>
            <div className="flash-border bg-camel/40 p-5 sm:p-7">
              <QuoteForm defaultJob={service.name} />
            </div>
          </Block>

          <section aria-labelledby="areas-for-service">
            <h2 id="areas-for-service" className="text-2xl">
              Where I do this work
            </h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {areas.map((a) => (
                <li key={a.slug}>
                  <Link href={`/areas/${a.slug}`} className="inline-block border-2 border-chocolate px-3 py-1.5 text-sm font-semibold hover:bg-camel">
                    {a.name}
                  </Link>
                </li>
              ))}
            </ul>
            <h2 className="mt-10 text-2xl">Other services</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {others.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="inline-block border-2 border-chocolate px-3 py-1.5 text-sm font-semibold hover:bg-camel">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </Container>
      <CtaBand />
    </>
  )
}

function Block({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`} className="mb-5 text-2xl md:text-3xl">
        {title}
      </h2>
      {children}
    </section>
  )
}
