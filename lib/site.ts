export const site = {
  name: 'Bourne Carpentry',
  group: 'Bourne Moth',
  owner: 'Luke',
  base: 'Wimborne',
  // Fill these in before launch; UI hides anything left null.
  phone: '07778 664317' as string | null,
  email: 'site.office@bournecarpentry.co.uk' as string | null,
  registeredName: null as string | null,
  companyNumber: null as string | null,
  registeredOffice: null as string | null,
  fpaNumber: null as string | null,
  fireQualNumber: null as string | null,
  publicLiability: false,
  // Phase 2: switch on when Blood, Sweat & Sawdust and Amazon Associates go live.
  showToolReviews: false,
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : 'http://localhost:3000'),
}

export const siteDescription =
  'Carpenter based in Wimborne with over 20 years’ experience. Joinery, doors, fire doors, timber windows, flooring and more across Wimborne, Poole, Bournemouth and Ringwood. Free quotes.'

const allNav = [
  { label: 'Services', href: '/services' },
  { label: 'Bench Ledger', href: '/bench-ledger' },
  { label: 'Blood, Sweat & Sawdust', href: '/blood-sweat-sawdust' },
  { label: 'Areas', href: '/areas' },
  { label: 'About', href: '/about' },
] as const

export const mainNav = allNav.filter((n) => site.showToolReviews || n.href !== '/blood-sweat-sawdust')

export const credentials = [
  'Over 20 years at the bench',
  'SMSTS certificate',
  'FPA member',
  'FireQual certificate: fire door installation',
  'Free quotes',
  'No uPVC work',
] as const

export const quoteSteps = [
  {
    title: 'Tell me about the job',
    body: 'Send the form below with a few lines on what you have in mind.',
  },
  {
    title: 'Fill in a quick self-survey',
    body: 'I reply with a link to a short survey where you can add photos.',
  },
  {
    title: 'You get a free written quote',
    body: 'Clear, itemised and free. No pressure to say yes.',
  },
] as const

export const legalLinks = [
  { label: 'Privacy', href: '/legal/privacy' },
  { label: 'Cookies', href: '/legal/cookies' },
  { label: 'Terms', href: '/legal/terms' },
  { label: 'Cancellation rights', href: '/legal/cancellation' },
  { label: 'Reviews policy', href: '/legal/reviews-policy' },
] as const
