export type Area = {
  slug: string
  name: string
  blurb: string
  paragraphs: string[]
  typicalJobs: string[]
  worthKnowing: string
  neighbourhoods?: { name: string; note: string }[]
}

export const areas: Area[] = [
  {
    slug: 'wimborne',
    name: 'Wimborne',
    blurb: 'My home base: period town houses, cottages and newer estates around the Minster.',
    paragraphs: [
      'Wimborne is where I\'m based, so it is the quickest place for a visit, a survey or a return call. The town mixes older houses and cottages with newer estates, and that mix shapes the work.',
      'Older properties often have timber windows and doors that were made to last and can usually be repaired rather than replaced. Newer homes tend to need storage, media walls and flooring.',
    ],
    typicalJobs: ['Sash and casement window repairs', 'Door hanging and fire doors', 'Alcove units and storage', 'Flooring'],
    worthKnowing:
      'Parts of the town are in a conservation area and some homes are listed, so changes to windows and doors may need consent. Check with the council before ordering.',
  },
  {
    slug: 'bournemouth',
    name: 'Bournemouth',
    blurb: 'Where I grew up: Victorian and Edwardian villas, terraces and seaside flats.',
    paragraphs: [
      'I grew up in Bournemouth, so I know the housing well. Many streets have tall Victorian and Edwardian houses with original timber windows, high skirting and generous hallways.',
      'Coastal air is hard on external timber, so paint and sealing matter more here. Flats and conversions often need fire doors and tidy storage solutions.',
    ],
    typicalJobs: ['Timber window repair', 'Fire doors for flats and conversions', 'Bespoke storage', 'Skirting and repairs'],
    worthKnowing:
      'Houses split into flats often have fire door requirements. If you own or manage one, ask for an assessment.',
    neighbourhoods: [
      { name: 'Southbourne', note: 'Coastal homes where exposed timber needs regular maintenance, and many houses suit bespoke storage and decking.' },
      { name: 'Boscombe', note: 'Large period houses and conversions, with plenty of windows, doors and fire door work.' },
      { name: 'Winton', note: 'Terraces and family homes, where understairs storage, flooring and media walls are common.' },
      { name: 'Charminster', note: 'Edwardian and 1930s houses where original doors and joinery can often be kept and repaired.' },
      { name: 'Wallisdown', note: 'Family homes and estates, often looking for flooring, doors and garden structures.' },
    ],
  },
  {
    slug: 'poole',
    name: 'Poole',
    blurb: 'Harbourside homes, family estates and flats, where weather resistance counts.',
    paragraphs: [
      'Poole covers a wide range, from harbour-side flats to family estates. Salt and wind take their toll on exterior woodwork, so I choose materials and finishes with that in mind.',
      'Garden rooms and decking are popular here, along with internal work such as media walls and bespoke storage.',
    ],
    typicalJobs: ['Decking and garden rooms', 'Door and window fitting', 'Media walls', 'Flooring'],
    worthKnowing:
      'Exterior timber near the coast needs proper sealing and detailing so water can drain away.',
  },
  {
    slug: 'ringwood',
    name: 'Ringwood',
    blurb: 'A market town with older cottages and newer family homes on the edge of the New Forest.',
    paragraphs: [
      'Ringwood has a good number of older cottages and houses with timber features that suit careful repair work.',
      'Larger gardens mean garden rooms, decking and outdoor structures are a regular request, alongside internal joinery.',
    ],
    typicalJobs: ['Garden rooms and decking', 'Window and door repair', 'Bespoke joinery', 'Roof timber repairs'],
    worthKnowing:
      'If your property is near the New Forest or listed, check planning rules before building outside.',
  },
  {
    slug: 'ferndown',
    name: 'Ferndown',
    blurb: 'Mostly 20th-century family homes with space for storage, flooring and garden projects.',
    paragraphs: [
      'Ferndown has many family homes with generous plots, so jobs tend to be practical and lasting: flooring, doors, built-in storage and garden structures.',
      'Newer homes often have standard-sized rooms where bespoke fitted pieces make better use of space than ready-made furniture.',
    ],
    typicalJobs: ['Flooring', 'Understairs storage', 'Interior doors', 'Decking'],
    worthKnowing:
      'Many homes here have timber frames and fascias that need periodic checking for rot.',
  },
  {
    slug: 'christchurch',
    name: 'Christchurch',
    blurb: 'Historic town and coastal neighbourhoods, from period cottages to beach-side homes.',
    paragraphs: [
      'Christchurch has older streets with period buildings alongside coastal homes where weather exposure is high.',
      'Timber windows and doors on older properties are often worth keeping, and coastal homes benefit from well-sealed outdoor timber.',
    ],
    typicalJobs: ['Timber window repair', 'Door fitting', 'Decking', 'Repairs and maintenance'],
    worthKnowing:
      'Older parts of town are covered by conservation rules, which can affect windows and doors.',
  },
]

export const otherAreas = ['Verwood', 'Broadstone', 'Corfe Mullen', 'West Moors'] as const

export const getArea = (slug: string) => areas.find((a) => a.slug === slug)
