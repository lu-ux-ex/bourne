'use client'

import { useActionState, useId } from 'react'
import Link from 'next/link'
import { submitQuote, type QuoteState } from '@/app/quote/actions'
import { services } from '@/lib/services'
import { areas } from '@/lib/areas'
import { cn } from '@/lib/utils'

const initial: QuoteState = { status: 'idle' }

const fieldClass =
  'mt-1 block w-full border-2 border-chocolate bg-paper px-3 py-2.5 text-base text-chocolate placeholder:text-chocolate/60'

export function QuoteForm({
  defaultJob,
  defaultArea,
  className,
}: {
  defaultJob?: string
  defaultArea?: string
  className?: string
}) {
  const [state, action, pending] = useActionState(submitQuote, initial)
  const uid = useId()
  const id = (n: string) => `${uid}-${n}`
  const err = state.fieldErrors ?? {}
  const kept = state.values ?? { name: '', email: '', phone: '', area: '', job: '', message: '' }

  if (state.status === 'success') {
    return (
      <div role="status" className={cn('flash-border bg-paper p-6', className)}>
        <h3 className="text-2xl">Request received</h3>
        <p className="mt-2">{state.message}</p>
      </div>
    )
  }

  return (
    <form action={action} noValidate className={cn('space-y-4', className)} aria-describedby={id('purpose')}>
      {state.status === 'error' && state.message && (
        <p role="alert" className="border-2 border-morello bg-paper p-3 text-sm font-semibold text-morello">
          {state.message}
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <Field id={id('name')} label="Your name" error={err.name}>
          <input id={id('name')} name="name" autoComplete="name" required defaultValue={kept.name} className={fieldClass} aria-invalid={!!err.name} />
        </Field>
        <Field id={id('email')} label="Email" error={err.email}>
          <input id={id('email')} name="email" type="email" autoComplete="email" required defaultValue={kept.email} className={fieldClass} aria-invalid={!!err.email} />
        </Field>
        <Field id={id('phone')} label="Phone (optional)" error={err.phone}>
          <input id={id('phone')} name="phone" type="tel" autoComplete="tel" defaultValue={kept.phone} className={fieldClass} aria-invalid={!!err.phone} />
        </Field>
        <Field id={id('area')} label="Where is the job?" error={err.area}>
          <select id={id('area')} name="area" defaultValue={kept.area || defaultArea || ''} required className={fieldClass} aria-invalid={!!err.area}>
            <option value="" disabled>
              Choose an area
            </option>
            {areas.map((a) => (
              <option key={a.slug}>{a.name}</option>
            ))}
            <option>Somewhere nearby</option>
          </select>
        </Field>
      </div>

      <Field id={id('job')} label="What do you need?" error={err.job}>
        <select id={id('job')} name="job" defaultValue={kept.job || defaultJob || ''} required className={fieldClass} aria-invalid={!!err.job}>
          <option value="" disabled>
            Choose a type of job
          </option>
          {services.map((s) => (
            <option key={s.slug}>{s.name}</option>
          ))}
          <option>Something else</option>
        </select>
      </Field>

      <Field id={id('message')} label="Tell me about the job" error={err.message}>
        <textarea id={id('message')} name="message" rows={5} required defaultValue={kept.message} className={fieldClass} aria-invalid={!!err.message} />
      </Field>

      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>
          Leave this field empty
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <p id={id('purpose')} className="text-sm leading-relaxed">
        I will use your details only to reply about this job and prepare your free quote. See the{' '}
        <Link href="/legal/privacy" className="font-semibold underline underline-offset-4">
          privacy notice
        </Link>
        .
      </p>

      <div>
        <label className="flex items-start gap-3 text-sm">
          <input type="checkbox" name="privacy" className="mt-1 size-5 accent-[#3a2a1f]" aria-invalid={!!err.privacy} />
          <span>I am happy for you to use my details to reply to this enquiry.</span>
        </label>
        {err.privacy && <p className="mt-1 text-sm font-semibold text-morello">{err.privacy}</p>}
      </div>

      <label className="flex items-start gap-3 text-sm">
        <input type="checkbox" name="marketing" className="mt-1 size-5 accent-[#3a2a1f]" />
        <span>Optional: send me occasional news and offers. I can unsubscribe at any time.</span>
      </label>

      <button
        type="submit"
        disabled={pending}
        className="btn-quote inline-flex h-12 items-center justify-center px-6 text-base font-semibold disabled:opacity-60"
      >
        {pending ? 'Sending...' : 'Send my request'}
      </button>
    </form>
  )
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string
  label: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
      </label>
      {children}
      {error && (
        <p className="mt-1 text-sm font-semibold text-morello" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
