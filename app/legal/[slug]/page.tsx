import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getLegalPage, legalPages } from '@/lib/legal'
import { Container, PageHero } from '@/components/site/page-parts'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return legalPages.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const page = getLegalPage(slug)
  if (!page) return {}
  return { title: page.title, description: page.summary, alternates: { canonical: `/legal/${page.slug}` } }
}

export default async function LegalPage({ params }: Props) {
  const { slug } = await params
  const page = getLegalPage(slug)
  if (!page) notFound()

  return (
    <>
      <PageHero crumbs={[{ label: page.title }]} title={page.title} lead={page.summary} />
      <Container className="max-w-3xl space-y-8 py-12">
        {page.sections.map((s) => (
          <section key={s.heading}>
            <h2 className="text-2xl">{s.heading}</h2>
            <div className="mt-3 space-y-3 leading-relaxed">
              {s.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </section>
        ))}
      </Container>
    </>
  )
}
