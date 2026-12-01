import Link from 'next/link'
import { mainNav } from '@/lib/site'
import { MothMark } from './logo'
import { MobileNav } from './mobile-nav'
import { QuoteButton } from './cta-links'

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b-2 border-chocolate bg-paper/95 backdrop-blur">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:bg-paper focus:px-3 focus:py-2"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
        <Link href="/" className="flex items-center gap-2" aria-label="Bourne Carpentry, home">
          <MothMark className="w-20" />
          <span className="font-display text-lg uppercase leading-none tracking-wide">
            Bourne
            <br />
            Carpentry
          </span>
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-5 lg:flex">
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-semibold underline-offset-4 hover:underline"
            >
              {item.label}
            </Link>
          ))}
          <QuoteButton className="h-10 px-4 text-sm">Get a quote</QuoteButton>
        </nav>
        <MobileNav />
      </div>
    </header>
  )
}
