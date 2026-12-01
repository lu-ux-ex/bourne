'use client'

import { useSyncExternalStore } from 'react'
import Link from 'next/link'

const COOKIE = 'bc_consent'

function readConsent() {
  return document.cookie.split('; ').find((c) => c.startsWith(`${COOKIE}=`))?.split('=')[1] ?? ''
}

const listeners = new Set<() => void>()
const subscribe = (cb: () => void) => {
  listeners.add(cb)
  return () => listeners.delete(cb)
}

function choose(value: 'all' | 'necessary') {
  document.cookie = `${COOKIE}=${value}; Max-Age=${60 * 60 * 24 * 180}; Path=/; SameSite=Lax`
  listeners.forEach((l) => l())
}

export function CookieBanner() {
  // Server snapshot is "decided" so the banner never flashes into SSR output.
  const consent = useSyncExternalStore(subscribe, readConsent, () => 'pending-server')
  if (consent !== '') return null

  return (
    <section
      aria-label="Cookie choices"
      className="fixed inset-x-0 bottom-0 z-50 border-t-2 border-chocolate bg-camel p-4 text-chocolate"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-2xl text-sm leading-relaxed">
          This site only uses a cookie to remember this choice. Advertising and tracking cookies, such as those from
          affiliate partners, stay blocked unless you accept them.{' '}
          <Link href="/legal/cookies" className="font-semibold underline underline-offset-4">
            Cookie details
          </Link>
        </p>
        <div className="flex shrink-0 gap-3">
          <button type="button" onClick={() => choose('necessary')} className="btn-ink h-10 px-4 text-sm font-semibold">
            Necessary only
          </button>
          <button type="button" onClick={() => choose('all')} className="btn-ink h-10 px-4 text-sm font-semibold">
            Accept all
          </button>
        </div>
      </div>
    </section>
  )
}
