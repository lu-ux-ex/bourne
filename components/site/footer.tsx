import Link from 'next/link'
import { legalLinks, site, mainNav } from '@/lib/site'
import { services } from '@/lib/services'
import { areas } from '@/lib/areas'
import { MothMark } from './logo'

export function Footer() {
  return (
    <footer className="on-dark mt-20 bg-chocolate text-paper">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-4">
        <div className="md:col-span-1">
          <div className="inline-block bg-paper p-2">
            <MothMark className="w-28" />
          </div>
          <p className="mt-4 font-display text-xl uppercase">Bourne Carpentry</p>
          <p className="mt-2 text-sm leading-relaxed text-paper/85">
            Carpentry from {site.base}, for homes across Wimborne, Poole, Bournemouth, Ringwood and nearby.
          </p>
          <p className="mt-3 text-sm text-paper/85">Part of the {site.group} group.</p>
        </div>
        <FooterList title="Services">
          {services.map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}`}>
              {s.name}
            </Link>
          ))}
        </FooterList>
        <FooterList title="Areas">
          {areas.map((a) => (
            <Link key={a.slug} href={`/areas/${a.slug}`}>
              {a.name}
            </Link>
          ))}
        </FooterList>
        <FooterList title="The site">
          {mainNav.map((n) => (
            <Link key={n.href} href={n.href}>
              {n.label}
            </Link>
          ))}
          <Link href="/quote">Get a quote</Link>
        </FooterList>
      </div>
      <div className="border-t border-paper/30">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-sm text-paper/90">
          <p>As an Amazon Associate I earn from qualifying purchases.</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            {legalLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="underline underline-offset-4">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <p>
            &copy; {new Date().getFullYear()} {site.registeredName ?? site.name}
            {site.companyNumber ? `. Company number ${site.companyNumber}.` : '.'}
            {site.registeredOffice ? ` Registered office: ${site.registeredOffice}.` : ''}
          </p>
        </div>
      </div>
    </footer>
  )
}

function FooterList({ title, children }: { title: string; children: React.ReactNode }) {
  const items = Array.isArray(children) ? children.flat() : [children]
  return (
    <div>
      <h2 className="font-display text-base uppercase tracking-wide text-camel">{title}</h2>
      <ul className="mt-3 space-y-2 text-sm">
        {items.map((child, i) => (
          <li key={i} className="[&_a]:underline-offset-4 [&_a]:hover:underline">
            {child}
          </li>
        ))}
      </ul>
    </div>
  )
}
