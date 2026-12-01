'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import { mainNav } from '@/lib/site'

export function MobileNav() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((v) => !v)}
        className="btn-ink inline-flex h-10 items-center gap-2 px-3 text-sm font-semibold"
      >
        {open ? <X aria-hidden="true" className="size-4" /> : <Menu aria-hidden="true" className="size-4" />}
        Menu
      </button>
      {open && (
        <nav
          id="mobile-menu"
          aria-label="Main"
          className="absolute inset-x-0 top-full border-b-2 border-chocolate bg-paper px-4 pb-4 pt-2 shadow-[0_6px_0_rgb(58_42_31/0.15)]"
        >
          <ul className="mx-auto flex max-w-6xl flex-col">
            {mainNav.map((item) => (
              <li key={item.href} className="border-b border-chocolate/30">
                <Link href={item.href} className="block py-3 text-base font-semibold">
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="pt-4">
              <Link
                href="/quote"
                className="btn-quote inline-flex h-11 w-full items-center justify-center px-5 text-base font-semibold"
              >
                Get a quote
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </div>
  )
}
