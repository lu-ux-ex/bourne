'use server'

import { headers } from 'next/headers'
import { services } from '@/lib/services'
import { areas } from '@/lib/areas'
import { deliverEnquiry, type Enquiry } from '@/lib/deliver-enquiry'

export type QuoteState = {
  status: 'idle' | 'success' | 'error'
  message?: string
  fieldErrors?: Partial<Record<'name' | 'email' | 'phone' | 'area' | 'job' | 'message' | 'privacy', string>>
  values?: Record<'name' | 'email' | 'phone' | 'area' | 'job' | 'message', string>
}

const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 5
const hits = new Map<string, number[]>()

function tooManyRequests(ip: string) {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  recent.push(now)
  hits.set(ip, recent)
  if (hits.size > 5000) {
    for (const [key, times] of hits) {
      if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(key)
    }
  }
  return recent.length > MAX_PER_WINDOW
}

const clean = (value: FormDataEntryValue | null, max: number) =>
  typeof value === 'string' ? value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, max) : ''

export async function submitQuote(_prev: QuoteState, formData: FormData): Promise<QuoteState> {
  // Honeypot: real visitors never see or fill this field.
  if (clean(formData.get('website'), 200)) {
    return { status: 'success', message: 'Thanks. Your request is on its way.' }
  }

  const h = await headers()
  const ip = h.get('x-forwarded-for')?.split(',')[0]?.trim() || h.get('x-real-ip') || 'unknown'
  if (tooManyRequests(ip)) {
    return { status: 'error', message: 'Too many requests from your connection. Please try again in a few minutes.' }
  }

  const enquiry: Enquiry = {
    name: clean(formData.get('name'), 100),
    email: clean(formData.get('email'), 200),
    phone: clean(formData.get('phone'), 30),
    area: clean(formData.get('area'), 60),
    job: clean(formData.get('job'), 60),
    message: clean(formData.get('message'), 2000),
    marketingOptIn: formData.get('marketing') === 'on',
  }
  const privacyOk = formData.get('privacy') === 'on'

  const values = {
    name: enquiry.name,
    email: enquiry.email,
    phone: enquiry.phone,
    area: enquiry.area,
    job: enquiry.job,
    message: enquiry.message,
  }
  const fieldErrors: NonNullable<QuoteState['fieldErrors']> = {}
  if (enquiry.name.length < 2) fieldErrors.name = 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(enquiry.email)) fieldErrors.email = 'Please enter a valid email address.'
  if (enquiry.phone && !/^[+\d][\d\s()-]{6,24}$/.test(enquiry.phone)) fieldErrors.phone = 'Please enter a valid phone number, or leave it blank.'
  const areaNames = [...areas.map((a) => a.name), 'Somewhere nearby']
  if (!areaNames.includes(enquiry.area)) fieldErrors.area = 'Please choose your area.'
  const jobNames = [...services.map((s) => s.name), 'Something else']
  if (!jobNames.includes(enquiry.job)) fieldErrors.job = 'Please choose the type of job.'
  if (enquiry.message.length < 10) fieldErrors.message = 'Please tell me a little about the job (at least 10 characters).'
  if (!privacyOk) fieldErrors.privacy = 'Please confirm you are happy for me to use your details to reply.'

  if (Object.keys(fieldErrors).length > 0) {
    return { status: 'error', message: 'Please check the highlighted fields.', fieldErrors, values }
  }

  const result = await deliverEnquiry(enquiry)
  if (!result.ok) {
    return {
      status: 'error',
      message:
        'The quote form is not switched on yet, so your message has not been sent. Please try again soon or use the contact details on this page.',
      values,
    }
  }

  return { status: 'success', message: 'Thanks. Your request is in. Look out for the self-survey link by reply.' }
}
