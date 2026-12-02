import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { QuoteButton, CallButton } from './cta-links'

export function Container({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn('mx-auto max-w-6xl px-4', className)}>{children}</div>
}

export function Crumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm">
      <ol className="flex flex-wrap items-center gap-1">
        <li>
          <Link href="/" className="underline underline-offset-4">
            Home
          </Link>
        </li>
        {items.map((item) => (
          <li key={item.label} className="flex items-center gap-1">
            <ChevronRight aria-hidden="true" className="size-3.5" />
            {item.href ? (
              <Link href={item.href} className="underline underline-offset-4">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}

export function PageHero({
  crumbs,
  title,
  lead,
  children,
}: {
  crumbs: { label: string; href?: string }[]
  title: string
  lead?: string
  children?: React.ReactNode
}) {
  return (
    <section className="border-b-2 border-chocolate bg-camel/40">
      <Container className="grid items-center gap-8 py-10 md:grid-cols-[1fr_auto] md:py-14">
        <div className="hero-enter">
          <Crumbs items={crumbs} />
          <h1 className="mt-4 text-4xl md:text-5xl">{title}</h1>
          {lead && <p className="mt-4 max-w-2xl text-lg leading-relaxed">{lead}</p>}
        </div>
        {children}
      </Container>
    </section>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  className,
  as: Tag = 'h2',
}: {
  eyebrow?: string
  title: string
  className?: string
  as?: 'h1' | 'h2' | 'h3'
}) {
  return (
    <div className={className}>
      {eyebrow && <p className="mb-2 text-sm font-bold uppercase tracking-[0.18em]">{eyebrow}</p>}
      <Tag className="text-3xl md:text-4xl">{title}</Tag>
    </div>
  )
}

export function CtaBand({
  title = 'Ready for a free quote?',
  body = 'Tell me about the job. I&apos;ll send a short self-survey link by reply, then a free written quote.',
}: {
  title?: string
  body?: string
}) {
  return (
    <section className="border-y-2 border-chocolate bg-camel">
      <Container className="flex flex-col items-start gap-6 py-12 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <h2 className="text-3xl md:text-4xl">{title}</h2>
          <p className="mt-3 text-lg">{body}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <QuoteButton />
          <CallButton />
        </div>
      </Container>
    </section>
  )
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  )
}
