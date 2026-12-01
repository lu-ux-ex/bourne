import Link from 'next/link'
import { ArrowRight, Phone } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { site } from '@/lib/site'

const base = 'h-11 px-5 text-base font-semibold tracking-wide'

export function QuoteButton({
  className,
  children = 'Get a free quote',
  href = '/quote',
}: {
  className?: string
  children?: React.ReactNode
  href?: string
}) {
  return (
    <Link
      href={href}
      className={cn(buttonVariants({ size: 'lg' }), base, 'btn-quote border-0', className)}
    >
      {children}
      <ArrowRight aria-hidden="true" className="size-4" />
    </Link>
  )
}

export function GhostButton({
  href,
  children,
  className,
}: {
  href: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <Link href={href} className={cn(buttonVariants({ size: 'lg' }), base, 'btn-ink', className)}>
      {children}
    </Link>
  )
}

export function CallButton({ className }: { className?: string }) {
  if (!site.phone) return null
  return (
    <a
      href={`tel:${site.phone.replace(/\s+/g, '')}`}
      className={cn(buttonVariants({ size: 'lg' }), base, 'btn-ink', className)}
    >
      <Phone aria-hidden="true" className="size-4" />
      Call {site.phone}
    </a>
  )
}
