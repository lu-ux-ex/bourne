export type LegalPage = {
  slug: string
  title: string
  summary: string
  sections: { heading: string; body: string[] }[]
}

export const legalPages: LegalPage[] = [
  {
    slug: 'privacy',
    title: 'Privacy',
    summary: 'What this site collects, why, and your rights.',
    sections: [
      {
        heading: 'What I collect',
        body: [
          'When you use the quote form I collect your name, email address, phone number (optional), area, the type of job and your message.',
          'I use it only to reply to your enquiry and prepare your quote.',
        ],
      },
      {
        heading: 'Marketing',
        body: [
          'I will only send you marketing if you tick the separate, unticked marketing box. You can withdraw that at any time.',
        ],
      },
      {
        heading: 'Your rights',
        body: [
          'You can ask to see, correct or delete the information I hold about you, and complain to the Information Commissioner’s Office if you are unhappy with how it is handled.',
        ],
      },
      {
        heading: 'Draft notice',
        body: [
          'This is a working draft. The registered business name, address and contact details will be added before launch.',
        ],
      },
    ],
  },
  {
    slug: 'cookies',
    title: 'Cookies',
    summary: 'The cookies this site uses and how to control them.',
    sections: [
      {
        heading: 'Necessary cookies',
        body: ['The site stores a small cookie to remember your cookie choice. It does not track you.'],
      },
      {
        heading: 'Advertising and tracking',
        body: [
          'Advertising or tracking cookies, such as those set by affiliate partners, are blocked until you accept them in the cookie banner.',
        ],
      },
    ],
  },
  {
    slug: 'terms',
    title: 'Terms',
    summary: 'The terms for using this site and for quotes.',
    sections: [
      {
        heading: 'Quotes',
        body: [
          'Quotes are free. Measuring up for materials is at my cost. Surveys, investigation and design work are charged, and the fee will be shown before you commit.',
        ],
      },
      {
        heading: 'Guides',
        body: [
          'Guides and DIY notes on this site are general information. Always check the conditions of your own home and, where unsure, get a professional to look first.',
        ],
      },
      {
        heading: 'Draft notice',
        body: ['Full contract terms, registered details and any insurance statements will be added before launch.'],
      },
    ],
  },
  {
    slug: 'cancellation',
    title: 'Cancellation rights',
    summary: 'Your right to cancel a contract made away from my premises.',
    sections: [
      {
        heading: 'Your right to cancel',
        body: [
          'If you agree a contract at your home or at a distance, you normally have 14 days to cancel without giving a reason. A full cancellation notice and form will be added before launch.',
        ],
      },
    ],
  },
  {
    slug: 'reviews-policy',
    title: 'Reviews policy',
    summary: 'How reviews and tool recommendations work on this site.',
    sections: [
      {
        heading: 'Customer reviews',
        body: ['Customer reviews will only be shown once real ones exist. They will not be edited or selectively removed.'],
      },
      {
        heading: 'Tool reviews and affiliate links',
        body: [
          'Some tool reviews on Blood, Sweat & Sawdust include Amazon links. As an Amazon Associate I earn from qualifying purchases. Any review with an affiliate link says so at the top, and the link is marked as sponsored.',
        ],
      },
    ],
  },
]

export const getLegalPage = (slug: string) => legalPages.find((p) => p.slug === slug)
