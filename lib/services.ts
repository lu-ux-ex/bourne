export type Service = {
  slug: string
  name: string
  short: string
  emblem: string
  what: string
  how: string[]
  need: { yes: string[]; no: string[] }
  diy: { intro: string; steps: string[]; stopIf: string }
  terms: { term: string; meaning: string }[]
  price: string[]
  faqs: { q: string; a: string }[]
  seoTitle: string
  seoDescription: string
}

export const services: Service[] = [
  {
    slug: 'bespoke-joinery',
    name: 'Bespoke joinery',
    short: 'Made-to-measure shelving, cupboards, fitted furniture and one-off pieces.',
    emblem: '/art/emblem-joinery.png',
    seoTitle: 'Bespoke joinery in Wimborne, Poole & Bournemouth',
    seoDescription:
      'Made-to-measure fitted furniture, alcove units and one-off timber pieces from a carpenter with over 20 years’ experience. Free quotes.',
    what: 'Bespoke joinery is furniture and fittings made or built to suit your room rather than bought off a shelf: alcove cupboards, fitted wardrobes, window seats, bookcases, desks and anything else that has to fit an awkward space.',
    how: [
      'We talk through what you want it to do and what will go in it.',
      'The space is measured. Walls, floors and ceilings are rarely square, so the piece is made to the room, not to a drawing.',
      'The design is agreed, then the carcasses, doors and trims are made and fitted, scribed to the walls so there are no gaps.',
      'Doors and drawers are hung and adjusted, and the piece is left ready to paint or finish.',
    ],
    need: {
      yes: [
        'The space is an odd shape, such as an alcove, a sloping ceiling or around a chimney breast.',
        'You want storage that uses every inch rather than leaving dead gaps.',
        'Off-the-shelf units would need to be cut down or filled with trims anyway.',
      ],
      no: [
        'A standard wardrobe or shelf unit already fits the space well.',
        'You only need a couple of simple shelves. A floating shelf kit may do the job.',
      ],
    },
    diy: {
      intro:
        'A simple fixed shelf in a solid wall is a reasonable first project if you take your time.',
      steps: [
        'Find where cables and pipes run with a detector before drilling.',
        'Mark the height and check it with a spirit level, not by eye.',
        'Drill, plug and screw battens to the wall, using fixings that suit the wall type.',
        'Sit the shelf on the battens and fix it from above or through the edge.',
      ],
      stopIf:
        'The wall is hollow or plasterboard and the shelf must carry heavy loads, or you are unsure what is behind the wall.',
    },
    terms: [
      { term: 'Carcass', meaning: 'The box structure of a cupboard, before doors and drawers.' },
      { term: 'Scribing', meaning: 'Shaping an edge to follow an uneven wall so it fits tight.' },
      { term: 'Batten', meaning: 'A narrow strip of timber fixed to a wall to support a shelf or panel.' },
      { term: 'MDF', meaning: 'Medium-density fibreboard: a smooth, stable board that paints well.' },
    ],
    price: [
      'Size and complexity of the piece.',
      'Materials: painted MDF, plywood and solid hardwood sit at very different price points.',
      'Number of doors, drawers and bespoke hardware.',
      'Access, and how much the walls and floor need scribing.',
    ],
    faqs: [
      {
        q: 'Do you charge for a design?',
        a: 'Quotes are free. Surveys, investigation and design work are charged, and the fee is shown before anything is booked.',
      },
      {
        q: 'Who pays for measuring up for materials?',
        a: 'Measuring up for materials is at my cost.',
      },
    ],
  },
  {
    slug: 'media-walls',
    name: 'Media walls',
    short: 'Panelled and slatted feature walls with a place for the TV, shelves and hidden cabling.',
    emblem: '/art/emblem-media-walls.png',
    seoTitle: 'Media walls in Wimborne, Poole & Bournemouth',
    seoDescription:
      'Built-in media walls with hidden cabling, shelving and panelling, made to fit your room by a local carpenter. Free quotes.',
    what: 'A media wall is a built feature wall that holds the TV and tidies everything around it: cables, soundbar, consoles and shelves. It is usually a timber frame clad in panelling or slats, with space behind for wiring.',
    how: [
      'We agree the TV size, viewing height, and what else needs to live in the wall.',
      'A timber frame is built to the wall and the TV mount position is reinforced.',
      'Cable routes and any recesses are planned before the face is closed up, so everything stays hidden.',
      'Panelling, slats or boards are fitted and left ready to paint. Electrical work is done by a qualified electrician.',
    ],
    need: {
      yes: [
        'You want trailing cables and a bare TV bracket gone.',
        'You want storage and display built around the screen.',
        'The room needs a focal point and a bit of warmth.',
      ],
      no: [
        'A good wall bracket and a cable cover will do the job for much less.',
        'You rent. A freestanding unit is easier to take with you.',
      ],
    },
    diy: {
      intro:
        'Adding a simple slatted or panelled section to a wall is a manageable weekend project.',
      steps: [
        'Locate studs or use suitable fixings for the wall type.',
        'Fix a level batten frame to the wall.',
        'Cut slats or panels to length and fix them to the frame, using a spacer for even gaps.',
        'Fill nail holes, caulk edges and paint.',
      ],
      stopIf:
        'The TV will hang on the wall, power points need moving, or you are not sure the wall can hold the weight.',
    },
    terms: [
      { term: 'Stud wall', meaning: 'A timber-framed partition covered in plasterboard.' },
      { term: 'Slat', meaning: 'A narrow strip of wood used for the visible face of a feature wall.' },
      { term: 'Noggin', meaning: 'A short horizontal timber between studs, used to give a fixing point.' },
    ],
    price: [
      'Width and height of the wall.',
      'Panelling or slats, and the type of material.',
      'Shelves, cupboards and recesses built in.',
      'Whether the wall frame needs extra strength to hold a heavy TV.',
    ],
    faqs: [
      {
        q: 'Can you do the electrics?',
        a: 'Carpentry only. Any electrical work should be done and certified by a qualified electrician, and I can plan the wall around them.',
      },
    ],
  },
  {
    slug: 'understairs-nooks-and-storage',
    name: 'Understairs nooks & storage',
    short: 'Drawers, cupboards, desks and reading nooks built into the dead space beneath your stairs.',
    emblem: '/art/emblem-understairs.png',
    seoTitle: 'Understairs storage and nooks in Wimborne, Poole & Bournemouth',
    seoDescription:
      'Understairs drawers, cupboards and nooks built to measure. Make use of dead space with a local carpenter. Free quotes.',
    what: 'The space under a staircase is often wasted. It can become pull-out drawers, shoe storage, a home-office nook, a pet bed or a cloakroom cupboard, all built to follow the angle of the stairs.',
    how: [
      'We look at how you want to use the space and what is already there, including meters and pipes.',
      'Each opening and drawer is measured, because every staircase slopes differently.',
      'The unit is built and fitted, with doors or drawers scribed to the treads and walls.',
    ],
    need: {
      yes: [
        'The space is currently filled with clutter.',
        'You want storage close to the front door.',
        'You need an extra workspace without losing a room.',
      ],
      no: [
        'The area holds a meter or boiler that needs to stay accessible. It can usually be worked around.',
        'You only need a few hooks and a shoe rack.',
      ],
    },
    diy: {
      intro: 'A fixed shelf set or a simple door is a fair DIY job. Drawers on runners are harder than they look.',
      steps: [
        'Measure the height and depth at several points. They change along the slope.',
        'Cut shelf supports from timber battens to fit the angle.',
        'Fit shelves and check each one for level.',
        'Add a plain door or curtain if you want to close it off.',
      ],
      stopIf:
        'The stairs are part of a fire escape route, there are pipes or wiring behind the panels, or you plan to alter the staircase structure.',
    },
    terms: [
      { term: 'Stringer', meaning: 'The sloping side board that supports the treads of the stairs.' },
      { term: 'Riser', meaning: 'The vertical part of each step.' },
      { term: 'Soffit', meaning: 'The underside of the stairs.' },
    ],
    price: [
      'How many drawers, cupboards and shelves are required.',
      'Complexity of the stair shape.',
      'Material and finish.',
      'Any pipework or meters that must stay reachable.',
    ],
    faqs: [
      {
        q: 'Will it affect my stairs?',
        a: 'Built-in storage is fitted to the underside without changing the structure. Any structural changes need to be checked first.',
      },
    ],
  },
  {
    slug: 'doors',
    name: 'Doors',
    short: 'Supplying, hanging and adjusting internal and external timber doors.',
    emblem: '/art/emblem-doors.png',
    seoTitle: 'Door fitting in Wimborne, Poole & Bournemouth',
    seoDescription:
      'Internal and external timber door fitting, hanging and adjustment by a carpenter with over 20 years’ experience. Free quotes.',
    what: 'Door work covers hanging new internal and external doors, replacing frames and linings, trimming doors to fit, fitting hinges, handles and locks, and fixing doors that stick, drop or will not latch.',
    how: [
      'We check the opening, the frame and which way the door should swing.',
      'The door is cut to size, with an allowance for flooring, and hinges are morticed in.',
      'Handles, latch and locks are fitted, and the door is adjusted so it closes cleanly.',
      'Edges and cut ends are sealed so the door does not swell or warp.',
    ],
    need: {
      yes: [
        'The door sticks, rubs or will not stay shut.',
        'The frame is rotten or has been forced.',
        'You want a different style, size or swing direction.',
      ],
      no: [
        'A sticking door often just needs a hinge tightened or an edge planed.',
        'A tired door can often be refinished rather than replaced.',
      ],
    },
    diy: {
      intro: 'Easing a sticking door is a good DIY job.',
      steps: [
        'Close the door and look for where it rubs. Mark it with a pencil.',
        'Check the hinge screws are tight. Often this is the whole fix.',
        'If it still rubs, take the door off its hinges and plane a little at a time.',
        'Seal any bare timber with paint or primer.',
      ],
      stopIf:
        'The door is a fire door. Do not plane or cut it, or change its hardware. See the fire doors page.',
    },
    terms: [
      { term: 'Architrave', meaning: 'The moulding that surrounds a door opening.' },
      { term: 'Lining', meaning: 'The internal frame the door sits in.' },
      { term: 'Mortice', meaning: 'A recess cut into the door and frame for a hinge or lock.' },
      { term: 'Stop', meaning: 'The strip on the frame that the closed door rests against.' },
    ],
    price: [
      'Size, material and style of the door.',
      'Whether the frame or lining needs replacing.',
      'Locks and hardware.',
      'Number of doors, which often brings the per-door price down.',
    ],
    faqs: [
      {
        q: 'Do you do uPVC doors?',
        a: 'No. I only work in timber.',
      },
    ],
  },
  {
    slug: 'fire-doors',
    name: 'Fire doors',
    short: 'Fire door supply and installation by a FireQual-certificated fitter.',
    emblem: '/art/emblem-fire-doors.png',
    seoTitle: 'Fire door installation in Wimborne, Poole & Bournemouth',
    seoDescription:
      'Fire door installation by a carpenter holding a FireQual certificate in fire door installation and FPA membership. Free quotes.',
    what: 'A fire door is a complete assembly: the door leaf, frame, seals, hinges and closer, all tested together to hold back fire and smoke for a set time. Fitted wrongly, it may not do its job.',
    how: [
      'We establish what rating is needed and where, and what the building rules say for your property.',
      'The existing frame and gaps are assessed.',
      'The door set is installed to the manufacturer’s instructions, with correct gaps, hinges, intumescent seals and smoke seals.',
      'Closers and ironmongery are checked, and the door is tested to confirm it closes fully.',
    ],
    need: {
      yes: [
        'The door sits between a garage and house, on a flat or HMO, or leads to a protected escape route.',
        'You have been asked to fit one by a building inspector, landlord or insurer.',
        'Existing fire doors are damaged, painted shut or have large gaps.',
      ],
      no: [
        'Most internal doors in a normal single-occupancy house do not need a fire rating. If unsure, check first.',
      ],
    },
    diy: {
      intro:
        'Fire doors are not a good DIY job. A few simple visual checks are worth doing yourself.',
      steps: [
        'Check the door closes fully by itself and latches.',
        'Look for even gaps around the edge. They should be tight and consistent.',
        'Check seals are present and not painted over.',
        'Check hinges and closer are secure and undamaged.',
      ],
      stopIf:
        'Anything is missing, damaged or loose. Do not cut, plane or alter a fire door yourself.',
    },
    terms: [
      { term: 'FD30 / FD60', meaning: 'A door rated to resist fire for 30 or 60 minutes.' },
      { term: 'Intumescent seal', meaning: 'A strip that expands in heat to close the gap around the door.' },
      { term: 'Smoke seal', meaning: 'A brush or rubber strip that blocks cold smoke.' },
      { term: 'Door set', meaning: 'The door, frame and fittings supplied and tested as one unit.' },
    ],
    price: [
      'Rating (30 or 60 minute) and number of doors.',
      'Whether a complete door set or only the leaf is needed.',
      'Glazing, closers and ironmongery.',
      'Condition of the existing frame and opening.',
    ],
    faqs: [
      {
        q: 'Are you certified?',
        a: 'I hold a FireQual certificate in fire door installation and I am an FPA member.',
      },
      {
        q: 'Can I just add a seal to my old door?',
        a: 'Not reliably. A fire door only works as a tested assembly. Ask for it to be assessed.',
      },
    ],
  },
  {
    slug: 'windows',
    name: 'Windows',
    short: 'Timber sash and casement windows: repair, refit and replacement. No uPVC.',
    emblem: '/art/emblem-windows.png',
    seoTitle: 'Timber windows in Wimborne, Poole & Bournemouth',
    seoDescription:
      'Timber sash and casement window repair and fitting. No uPVC. A local carpenter with over 20 years’ experience. Free quotes.',
    what: 'Window work covers timber sash and casement windows: repairing rot, freeing painted-shut sashes, replacing cords and weights, refitting casements and making new windows to match. I do not work with uPVC.',
    how: [
      'We inspect the windows, frames and sills to see what is sound and what is not.',
      'Rotten timber is cut out and repaired or replaced like for like.',
      'Sashes are eased, re-corded or refitted so they run smoothly and close properly.',
      'New or repaired timber is primed and sealed, ready for decorating.',
    ],
    need: {
      yes: [
        'Windows are stuck, draughty, rattling or have soft, rotten timber.',
        'Cords are broken or sashes will not stay open.',
        'Your property is period or in a conservation area where like-for-like matters.',
      ],
      no: [
        'Many windows can be repaired and reglazed rather than replaced.',
        'Condensation between double-glazed panes is a glass unit problem, not a carpentry one.',
      ],
    },
    diy: {
      intro: 'Freeing a painted-shut sash and refreshing the paintwork is a sensible DIY project.',
      steps: [
        'Score the paint along the edges of the sash with a sharp knife.',
        'Tap gently with a wood block and a hammer to break the seal.',
        'Sand and clean the runners and apply candle wax or dry lubricant.',
        'Repaint the edges but keep paint off the runners.',
      ],
      stopIf:
        'Timber is soft when pressed with a screwdriver, glass is cracked, or the window is on an upper floor.',
    },
    terms: [
      { term: 'Sash', meaning: 'The moving frame holding the glass in a sliding window.' },
      { term: 'Casement', meaning: 'A window hinged at the side and opened outward or inward.' },
      { term: 'Sash cord', meaning: 'The rope connecting the sash to its counterweight.' },
      { term: 'Glazing bar', meaning: 'The thin timber divider between panes of glass.' },
    ],
    price: [
      'Repair or full replacement.',
      'Number and size of windows.',
      'Access, especially on upper floors.',
      'Single or double glazing and the type of timber.',
    ],
    faqs: [
      {
        q: 'Do you fit uPVC windows?',
        a: 'No. Timber only.',
      },
      {
        q: 'Do I need permission for my windows?',
        a: 'If your home is listed or in a conservation area, changes may need consent. Check with your local council before ordering.',
      },
    ],
  },
  {
    slug: 'flooring',
    name: 'Flooring',
    short: 'Engineered wood and laminate flooring, laid properly over a prepared base.',
    emblem: '/art/emblem-flooring.png',
    seoTitle: 'Flooring fitting in Wimborne, Poole & Bournemouth',
    seoDescription:
      'Engineered wood and laminate flooring fitted by a local carpenter, including preparation and finishing. Free quotes.',
    what: 'Flooring work covers laying engineered wood and laminate over a prepared subfloor, including underlay, expansion gaps, cutting around doorways and finishing with trims and scotia.',
    how: [
      'We check the subfloor for level, moisture and damage. The floor is only as good as the base under it.',
      'Doors are trimmed to clear the new height and the room is acclimatised to the boards if required.',
      'Underlay is laid and boards are cut and fitted with the right expansion gap around the edge.',
      'Skirting, scotia and thresholds are fitted to finish.',
    ],
    need: {
      yes: [
        'Your floor is worn, uneven or damaged.',
        'You want a hard-wearing finish across several rooms.',
      ],
      no: [
        'Sound boards underneath may be sanded and finished rather than covered.',
        'Damp floors need the cause sorted first.',
      ],
    },
    diy: {
      intro: 'Click-together laminate in a simple rectangular room is a popular DIY job.',
      steps: [
        'Clear and sweep the floor. Check it is flat and dry.',
        'Lay the underlay and keep joints taped or butted.',
        'Start along the longest wall with a 10mm expansion gap and click boards together.',
        'Stagger the joints, then finish with trims.',
      ],
      stopIf:
        'The floor is uneven, damp or you are fitting around stairs, bays or under fixed units.',
    },
    terms: [
      { term: 'Engineered wood', meaning: 'A real wood top layer bonded to stable layers underneath.' },
      { term: 'Laminate', meaning: 'A printed wear layer on a fibreboard core.' },
      { term: 'Expansion gap', meaning: 'The space left around the edge so the floor can move.' },
      { term: 'Scotia', meaning: 'A small moulding that hides the expansion gap at the skirting.' },
    ],
    price: [
      'Floor area and room shapes.',
      'Type and thickness of flooring.',
      'Subfloor preparation needed.',
      'Lifting and disposal of the old floor.',
    ],
    faqs: [
      {
        q: 'Do you supply the flooring?',
        a: 'Please ask when you request a quote. Measuring up for materials is at my cost.',
      },
    ],
  },
  {
    slug: 'outdoor-and-structural',
    name: 'Outdoor & structural',
    short: 'Decking, garden rooms, stud walls and roof timbers.',
    emblem: '/art/emblem-outdoor.png',
    seoTitle: 'Decking, garden rooms and structural carpentry in Wimborne & Poole',
    seoDescription:
      'Decking, garden rooms, stud walls and roof timber carpentry by a local carpenter with SMSTS. Free quotes.',
    what: 'Outdoor and structural carpentry covers decking, garden rooms, internal stud walls and work on roof timbers. These jobs carry more weight, weather and regulations than a shelf or a door.',
    how: [
      'We survey the site, the ground or structure, and what the job needs to carry.',
      'Where drawings, calculations or approvals are needed, I tell you early.',
      'Frames and structures are built to a set plan with suitable timber and fixings.',
      'Timber is treated or detailed so water drains away rather than sitting.',
    ],
    need: {
      yes: [
        'You want more usable space, inside or out.',
        'A wall needs moving, or an old structure needs repairing.',
        'Roof timbers are damaged, sagging or have been disturbed.',
      ],
      no: [
        'A small deck or a modest garden building may not need any permission. A rules check will tell you.',
        'Fresh paint and a clean may be enough for tired timber.',
      ],
    },
    diy: {
      intro: 'A low, simple deck or a basic non-loadbearing stud wall are within reach for some DIYers.',
      steps: [
        'Check the site and rules, including height limits and any buried services.',
        'Set out and level the base or frame.',
        'Fix joists, boards or studs with exterior-grade or suitable fixings.',
        'Treat cut ends and leave gaps for drainage and movement.',
      ],
      stopIf:
        'The wall may be loadbearing, you are working at height on a roof, or the structure is near boundaries or a listed building.',
    },
    terms: [
      { term: 'Joist', meaning: 'A horizontal timber that supports a floor or deck.' },
      { term: 'Loadbearing', meaning: 'Carrying the weight of the building above.' },
      { term: 'Rafter', meaning: 'A sloping timber that supports the roof covering.' },
      { term: 'Stud', meaning: 'A vertical timber in a wall frame.' },
    ],
    price: [
      'Size and complexity.',
      'Groundworks and access.',
      'Materials and treatment.',
      'Whether drawings or approvals are needed.',
    ],
    faqs: [
      {
        q: 'Do you hold site safety training?',
        a: 'Yes, I hold an SMSTS certificate.',
      },
      {
        q: 'Do I need planning permission?',
        a: 'It depends on size, height and position. Your local council can confirm before work starts.',
      },
    ],
  },
  {
    slug: 'maintenance-and-repairs',
    name: 'Maintenance & repairs',
    short: 'The small jobs that cause big annoyance: stuck doors, loose boards, rotten trim and more.',
    emblem: '/art/emblem-repairs.png',
    seoTitle: 'Carpentry repairs in Wimborne, Poole & Bournemouth',
    seoDescription:
      'Local carpentry repairs and maintenance: doors, skirting, floorboards, fascias, fences and more. Free quotes.',
    what: 'Repairs and maintenance cover the jobs that need a carpenter but are not a full project: refixing loose boards, replacing rotten skirting or window boards, fixing gates and doors, and tidying up after other trades.',
    how: [
      'Send a description and a few photos so I can see what the job involves.',
      'We agree what will be fixed and what is just worth watching.',
      'Repairs are carried out, and timber is sealed or primed so the repair lasts.',
    ],
    need: {
      yes: [
        'Timber is soft, split or coming loose.',
        'A small problem is turning into a bigger one.',
        'You have a list of small jobs and would like them done in one visit.',
      ],
      no: [
        'Surface wear and light marks may just need cleaning and a coat of paint.',
        'Some problems start with damp or leaks, which need sorting first.',
      ],
    },
    diy: {
      intro: 'Replacing a section of skirting is a satisfying DIY repair.',
      steps: [
        'Score the paint line, then lever the old board away with a bolster and a block.',
        'Use the old piece as a template and cut the new one to length.',
        'Mitre or scribe the corners, and fix with adhesive and nails or screws.',
        'Fill, caulk and paint.',
      ],
      stopIf:
        'You find damp, rot spreading behind the board, or pipes and cables running close to the surface.',
    },
    terms: [
      { term: 'Skirting', meaning: 'The board along the bottom of a wall.' },
      { term: 'Fascia', meaning: 'The board along the roof edge that holds the guttering.' },
      { term: 'Mitre', meaning: 'A 45-degree cut used to join two pieces at a corner.' },
      { term: 'Wet rot', meaning: 'Timber decay caused by persistent damp.' },
    ],
    price: [
      'Time on site and number of jobs.',
      'Materials needed.',
      'Access, including ladders.',
      'Whether the cause of the problem needs fixing first.',
    ],
    faqs: [
      {
        q: 'Is there a minimum job?',
        a: 'Send the details and I will tell you. Quotes are free.',
      },
    ],
  },
]

export const getService = (slug: string) => services.find((s) => s.slug === slug)
