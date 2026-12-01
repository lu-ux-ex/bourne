import { Star } from 'lucide-react'
import { LogoLockup } from '@/components/site/logo'
import { QuoteButton, GhostButton, CallButton } from '@/components/site/cta-links'
import { Container } from '@/components/site/page-parts'
import { credentials } from '@/lib/site'

export function Hero() {
  return (
    <section className="border-b-2 border-chocolate">
      <Container className="grid items-center gap-10 py-12 lg:grid-cols-[1.1fr_1fr] lg:py-16">
        <div className="hero-enter">
          <p className="text-sm font-bold uppercase tracking-[0.18em]">Carpenter in Wimborne, Dorset</p>
          <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl">
            Carpentry for homes in Wimborne, Poole &amp; Bournemouth
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed">
            Over 20 years at the bench. Free quotes, straight advice on whether you actually need the job, and free
            guides so you can judge for yourself.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <QuoteButton />
            <GhostButton href="/services">See services</GhostButton>
            <CallButton />
          </div>
        </div>
        <div className="hero-enter-delay relative">
          <div className="flash-border bg-paper p-3 sm:p-5">
            <LogoLockup priority />
          </div>
          <div
            className="stamp-in absolute -bottom-6 -left-2 flex size-28 items-center justify-center rounded-full border-4 border-double border-paper bg-morello text-center font-display text-sm uppercase leading-tight text-paper shadow-[0_3px_0_#3a2a1f] sm:-left-6 sm:size-32 sm:text-base"
            style={{ transform: 'rotate(-8deg)' }}
          >
            <span>
              Free
              <br />
              quotes
            </span>
          </div>
        </div>
      </Container>
      <div className="border-t-2 border-chocolate bg-camel">
        <Container>
          <ul className="flex flex-wrap justify-center gap-x-8 gap-y-2 py-3 text-sm font-semibold">
            {credentials.map((c) => (
              <li key={c} className="flex items-center gap-2">
                <Star aria-hidden="true" className="size-3.5 fill-chocolate" />
                {c}
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </section>
  )
}
