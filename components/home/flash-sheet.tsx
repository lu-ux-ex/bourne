import Image from 'next/image'
import Link from 'next/link'
import { services, type Service } from '@/lib/services'
import { Container, SectionHeading } from '@/components/site/page-parts'

export function EmblemCard({ service }: { service: Service }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="lift group flex w-full flex-col border-2 border-chocolate bg-paper"
    >
      <div className="relative aspect-square overflow-hidden border-b-2 border-chocolate">
        <Image
          src={service.emblem}
          alt=""
          fill
          sizes="(min-width: 1024px) 300px, (min-width: 640px) 33vw, 50vw"
          className="ink-img scale-[1.35] object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="text-lg">{service.name}</h3>
        <p className="text-sm leading-relaxed">{service.short}</p>
        <span className="mt-auto pt-2 text-sm font-bold underline underline-offset-4 group-hover:no-underline">
          How it works
        </span>
      </div>
    </Link>
  )
}

export function FlashSheet() {
  return (
    <section className="py-16" aria-labelledby="services-heading">
      <Container>
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-2 text-sm font-bold uppercase tracking-[0.18em]">The flash sheet</p>
            <h2 id="services-heading" className="text-3xl md:text-4xl">
              What I build, fix and fit
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed">
            Every service page explains how the job works, whether you really need it, and what a lite DIY version looks
            like.
          </p>
        </div>
        <ul className="mt-8 grid grid-cols-2 gap-4 border-2 border-chocolate bg-camel/50 p-3 sm:p-5 md:grid-cols-3 md:gap-5">
          {services.map((s) => (
            <li key={s.slug} className="flex">
              <EmblemCard service={s} />
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm">Timber only. I don&apos;t do uPVC work.</p>
      </Container>
    </section>
  )
}
