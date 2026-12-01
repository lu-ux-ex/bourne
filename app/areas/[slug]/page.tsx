import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { areas, getArea } from '@/lib/areas'
import { services } from '@/lib/services'
import { Container, CtaBand, PageHero } from '@/components/site/page-parts'
import { QuoteForm } from '@/components/site/quote-form'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return areas.map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const area = getArea(slug)
  if (!area) return {}
  const title = `Carpenter in ${area.name}`
  const description = `${area.blurb} Free quotes from a carpenter with over 20 years’ experience.`
  return { title, description, alternates: { canonical: `/areas/${area.slug}` }, openGraph: { title, description } }
}

export default async function AreaPage({ params }: Props) {
  const { slug } = await params
  const area = getArea(slug)
  if (!area) notFound()

  return (
    <>
      <PageHero
        crumbs={[{ label: 'Areas', href: '/areas' }, { label: area.name }]}
        title={`Carpenter in ${area.name}`}
        lead={area.blurb}
      />
      <Container className="grid gap-12 py-12 lg:grid-cols-[1.2fr_1fr]">
        <div className="space-y-10">
          <section className="space-y-4 text-lg leading-relaxed">
            {area.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </section>

          <section aria-labelledby="typical">
            <h2 id="typical" className="text-2xl md:text-3xl">
              Typical jobs in {area.name}
            </h2>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {area.typicalJobs.map((j) => (
                <li key={j} className="border-2 border-chocolate bg-paper px-4 py-3 font-semibold">
                  {j}
                </li>
              ))}
            </ul>
          </section>

          <section className="border-2 border-chocolate bg-camel p-5" aria-labelledby="worth">
            <h2 id="worth" className="text-xl">
              Worth knowing
            </h2>
            <p className="mt-2 leading-relaxed">{area.worthKnowing}</p>
          </section>

          {area.neighbourhoods && (
            <section aria-labelledby="hoods">
              <h2 id="hoods" className="text-2xl md:text-3xl">
                Neighbourhoods in {area.name}
              </h2>
              <div className="mt-4 space-y-4">
                {area.neighbourhoods.map((n) => (
                  <article key={n.name} id={n.name.toLowerCase()} className="border-l-4 border-chocolate pl-4">
                    <h3 className="text-xl">{n.name}</h3>
                    <p className="mt-1 leading-relaxed">{n.note}</p>
                  </article>
                ))}
              </div>
            </section>
          )}

          <section aria-labelledby="svc">
            <h2 id="svc" className="text-2xl md:text-3xl">
              Services in {area.name}
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="inline-block border-2 border-chocolate px-3 py-1.5 text-sm font-semibold hover:bg-camel">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside id="quote" className="h-fit border-2 border-chocolate bg-camel/40 p-5 sm:p-7 lg:sticky lg:top-24">
          <h2 className="text-2xl">Free quote in {area.name}</h2>
          <div className="mt-5">
            <QuoteForm defaultArea={area.name} />
          </div>
        </aside>
      </Container>
      <CtaBand />
    </>
  )
}
