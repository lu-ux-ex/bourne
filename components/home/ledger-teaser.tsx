import Image from 'next/image'
import Link from 'next/link'
import { Container } from '@/components/site/page-parts'
import { GhostButton } from '@/components/site/cta-links'

export function ScrapbookSpread({ compact = false }: { compact?: boolean }) {
  return (
    <div className="relative mx-auto grid max-w-3xl gap-8 sm:grid-cols-2 sm:gap-6">
      <figure className="relative -rotate-2 bg-white p-3 pb-10 shadow-[0_3px_0_rgb(58_42_31/0.25),0_8px_16px_rgb(58_42_31/0.15)]">
        <span aria-hidden="true" className="tape absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 rotate-2" />
        <div className="relative aspect-[4/3] overflow-hidden border border-chocolate/60 bg-paper-deep">
          <Image
            src="/art/emblem-repairs.png"
            alt="Flash-style illustration of a toolbox with a hammer and saw"
            fill
            sizes="(min-width: 640px) 320px, 90vw"
            className="ink-img scale-125 object-cover"
          />
        </div>
        <figcaption className="absolute inset-x-0 bottom-2 text-center font-hand text-2xl">Step 1: measure twice</figcaption>
      </figure>

      <div className="relative rotate-1 border border-chocolate/50 bg-paper-deep p-3 shadow-[0_3px_0_rgb(58_42_31/0.2)]">
        <span aria-hidden="true" className="tape absolute -top-3 right-6 h-6 w-16 rotate-[-4deg]" />
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src="/art/emblem-joinery.png"
            alt="Pencil-style sketch of a dovetail joint with a chisel and mallet"
            fill
            sizes="(min-width: 640px) 320px, 90vw"
            className="ink-img scale-125 object-cover opacity-80"
          />
        </div>
        <p className="mt-2 font-hand text-xl">Sketch it first. Then cut it.</p>
      </div>

      {!compact && (
        <>
          <div className="relative -rotate-1 bg-camel p-5 shadow-[0_3px_0_rgb(58_42_31/0.25)]">
            <p className="font-hand text-2xl leading-tight">
              Tip: check for pipes and cables before you drill. Every time.
            </p>
          </div>
          <p className="self-center border-l-4 border-chocolate pl-4 font-hand text-2xl leading-snug">
            Margin note: if you are not sure what is behind the wall, stop and ask.
          </p>
        </>
      )}
    </div>
  )
}

export function LedgerTeaser() {
  return (
    <section className="py-16" aria-labelledby="ledger-heading">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="mb-2 text-sm font-bold uppercase tracking-[0.18em]">Free guides</p>
            <h2 id="ledger-heading" className="text-3xl md:text-4xl">
              The Bench Ledger
            </h2>
            <p className="mt-4 text-lg leading-relaxed">
              A scrapbook of how jobs are done: guides, light DIY walk-throughs, an A to Z glossary and a key to
              fixings. Written plainly, so you know what you are looking at before you pick up a drill.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <GhostButton href="/bench-ledger">Open the ledger</GhostButton>
              <Link href="/bench-ledger#glossary" className="inline-flex h-11 items-center px-2 font-semibold underline underline-offset-4">
                Jump to the glossary
              </Link>
            </div>
          </div>
          <ScrapbookSpread />
        </div>
      </Container>
    </section>
  )
}
