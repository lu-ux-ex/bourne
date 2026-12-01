import { Hero } from '@/components/home/hero'
import { FlashSheet } from '@/components/home/flash-sheet'
import { QuoteSection } from '@/components/home/quote-section'
import { LedgerTeaser } from '@/components/home/ledger-teaser'
import { FromTheBench, WhereIWork } from '@/components/home/bench-and-areas'
import { CtaBand } from '@/components/site/page-parts'

export default function HomePage() {
  return (
    <>
      <Hero />
      <FlashSheet />
      <QuoteSection />
      <LedgerTeaser />
      <FromTheBench />
      <WhereIWork />
      <CtaBand />
    </>
  )
}
