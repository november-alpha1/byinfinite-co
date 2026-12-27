export const cities = [
  'Singapore',
  'Tokyo',
  'Bangkok',
  'Seoul',
  'Hong Kong',
  'Dubai',
  'London',
  'San Francisco',
  'New York',
  'Multi-city / Global',
] as const

const apacCities = new Set<(typeof cities)[number]>([
  'Singapore',
  'Tokyo',
  'Bangkok',
  'Seoul',
  'Hong Kong',
])

export const pillarFields = [
  'Who It Is For',
  'Format',
  'What We Run',
  'What You Get',
  'Typical Scale',
] as const

export const pillars = [
  {
    id: 'builders',
    name: 'Builder & Hackathon Programmes',
    photo: '/images/events/workshop-loft.jpg',
    photoAlt: 'Workshop session in a sunlit waterfront loft',
    summary: 'A working room for the people who build, and for the partners who need to meet them.',
    fields: {
      'Who It Is For':
        'Builders, developers, and ecosystem teams, plus the partners who want a clear view of what those teams can make.',
      Format: 'A hackathon or builder programme with a challenge brief, a build window, and a judged close.',
      'What We Run':
        'Challenge design, builder onboarding, judging, prize logistics, and production of the room.',
      'What You Get':
        'Working prototypes against your brief, and a clear read on the teams who built them.',
      'Typical Scale':
        '50 to 500 builders in the room, with a smaller finale when a shortlist needs a closed session.',
    },
  },
  {
    id: 'summits',
    name: 'Executive Summits & Thought Leadership',
    photo: '/images/events/panel-stage.jpg',
    photoAlt: 'Speakers on a main-stage panel',
    summary: 'A closed programme for senior commercial and technical leaders.',
    fields: {
      'Who It Is For':
        'Founders, executives, and investors who need a hosted conversation with a clear agenda and a clear host.',
      Format: 'An executive summit or thought leadership programme, held as a half day or a full summit day.',
      'What We Run':
        'Agenda design, speaker curation, guest-list control, moderation, and production.',
      'What You Get':
        'A structured conversation with the leaders you asked to gather, and a room that holds that standard.',
      'Typical Scale': '20 to 150 people, sized to the seniority of the list rather than the size of the week.',
    },
  },
  {
    id: 'gatherings',
    name: 'Curated Brand & AI Film Festival',
    photo: '/images/events/vip-press-wall.jpg',
    photoAlt: 'Guests on a VIP press wall at a summit',
    summary: 'A hosted room for the right people, timed to a dinner, a side event, or an AI Film Festival.',
    fields: {
      'Who It Is For':
        'Brands and partners who need a short, deliberate list of people together during an anchor week or an AI Film Festival.',
      Format: 'A curated dinner, a brand side event, or an AI Film Festival.',
      'What We Run': 'Guest selection, venue, production, hosting, and guest flow.',
      'What You Get':
        'Time with the people who should meet, in a room held under your name and paced for the conversation.',
      'Typical Scale': 'Under 20 for a closed table, and up to 150 for a side event or showcase.',
    },
  },
] as const

export const formats = [
  {
    id: 'Hackathon',
    title: 'Hackathon',
    line: 'A build room with a brief, a clock, and a judged close.',
    runs: 'Challenge design, builder onboarding, judging, and prize logistics.',
    holds: 'Working prototypes against your brief, and a clear view of the teams in the room.',
    fields: {
      'Who It Is For': 'Builders and developers working a challenge, and the partners reviewing what they ship.',
      Format: 'A hackathon with a brief, a clock, and a judged close.',
      'What We Run': 'Challenge design, builder onboarding, judging, and prize logistics.',
      'What You Get': 'Working prototypes against your brief, and a clear view of the teams in the room.',
      'Typical Scale': '50 to 500 builders.',
    },
  },
  {
    id: 'Executive Summit',
    title: 'Executive Summit',
    line: 'A closed programme for senior commercial and technical leaders.',
    runs: 'Agenda design, speaker curation, guest-list control, and moderation.',
    holds: 'A structured conversation with the leaders you asked to gather.',
    fields: {
      'Who It Is For': 'Executives, founders, and investors who need a closed senior room.',
      Format: 'An executive summit with a set agenda and moderated sessions.',
      'What We Run': 'Agenda design, speaker curation, guest-list control, and moderation.',
      'What You Get': 'A structured conversation with the leaders you asked to gather.',
      'Typical Scale': '20 to 150 people.',
    },
  },
  {
    id: 'Curated Dinner',
    title: 'Curated Dinner',
    line: 'A small table, paced for conversation rather than spectacle.',
    runs: 'Guest selection, seating, hosting, and a discreet run of the evening.',
    holds: 'Time with a deliberately short list of people who should meet.',
    fields: {
      'Who It Is For': 'A short list of guests who should meet, without a stage or a crowd.',
      Format: 'A curated dinner, paced for conversation rather than spectacle.',
      'What We Run': 'Guest selection, seating, hosting, and a discreet run of the evening.',
      'What You Get': 'Time with a deliberately short list of people who should meet.',
      'Typical Scale': 'Under 20 guests.',
    },
  },
  {
    id: 'Brand Side Event',
    title: 'Brand Side Event',
    line: 'A room timed to an anchor week in one of the APAC hubs.',
    runs: 'Venue, production, partner handling, and guest experience.',
    holds: 'A produced presence while the wider week is already in motion.',
    fields: {
      'Who It Is For': 'Partners and guests already gathered for an anchor week in one of the APAC hubs.',
      Format: 'A brand side event, timed to the week already in motion.',
      'What We Run': 'Venue, production, partner handling, and guest experience.',
      'What You Get': 'A produced presence while the wider week is already underway.',
      'Typical Scale': '50 to 150 guests.',
    },
  },
  {
    id: 'AI Film Festival',
    title: 'AI Film Festival',
    line: 'An AI Film Festival, held as an evening or a festival programme.',
    runs: 'Curation, venue, screening or showcase production, and guest flow.',
    holds: 'An AI Film Festival with a clear host, a clear audience, and a clear close.',
    fields: {
      'Who It Is For': 'Guests who come for the work on screen or on stage, and the hosts who want that room.',
      Format: 'An AI Film Festival, held as an evening or a festival programme.',
      'What We Run': 'Curation, venue, screening or showcase production, and guest flow.',
      'What You Get': 'An AI Film Festival with a clear host, a clear audience, and a clear close.',
      'Typical Scale': '50 to 150 guests.',
    },
  },
  {
    id: 'Pickleball / Padel',
    title: 'Pickleball / Padel',
    line: 'A branded court session, held as pickleball or padel.',
    runs: 'Court booking, guest list, match flow, hosting, and a short tech panel.',
    holds: 'Time on court with the right people, plus a clear conversation around the session.',
    fields: {
      'Who It Is For': 'Founders, builders, and partners who want a hosted court session rather than a seated room.',
      Format: 'A branded pickleball or padel tournament, with a short tech panel.',
      'What We Run': 'Court booking, guest list, match flow, hosting, and a short tech panel.',
      'What You Get': 'Time on court with the right people, plus a clear conversation around the session.',
      'Typical Scale': '16 to 64 players.',
    },
  },
  {
    id: 'Golf',
    title: 'Golf',
    line: 'A hosted round, paced for conversation between shots.',
    runs: 'Tee times, pairings, hosting, and guest flow on and off the course.',
    holds: 'A hosted round with a deliberate list and time to talk.',
    fields: {
      'Who It Is For': 'Executives, founders, and partners who meet more easily over a round than across a table.',
      Format: 'A hosted golf round, held as a half day or a full day.',
      'What We Run': 'Tee times, pairings, hosting, and guest flow on and off the course.',
      'What You Get': 'A hosted round with a deliberate list and time to talk.',
      'Typical Scale': '8 to 32 players.',
    },
  },
] as const

export const audiences = [
  'Builders and developers',
  'Founders',
  'Executives and investors',
  'Ecosystem partners',
  'A mixed senior room',
] as const

export const scales = [
  'Under 20',
  '20 to 50',
  '50 to 150',
  '150 to 500',
  '500 and above',
] as const

export type Scope = {
  format: (typeof formats)[number]['id']
  city: (typeof cities)[number]
  audience: (typeof audiences)[number]
  scale: (typeof scales)[number]
}

export const defaultScope: Scope = {
  format: 'Hackathon',
  city: 'Singapore',
  audience: 'Builders and developers',
  scale: '50 to 150',
}

export function formatById(id: Scope['format']) {
  return formats.find((item) => item.id === id) ?? formats[0]
}

function anchorWeekPlace(city: Scope['city']) {
  if (apacCities.has(city)) return 'in one of the APAC hubs'
  if (city === 'Multi-city / Global') return 'across more than one city'
  return `in ${city}`
}

export function formatForScope(scope: Scope) {
  const format = formatById(scope.format)
  if (format.id !== 'Brand Side Event') return format

  const place = anchorWeekPlace(scope.city)
  return {
    ...format,
    line: `A room timed to an anchor week ${place}.`,
    fields: {
      ...format.fields,
      'Who It Is For': `Partners and guests already gathered for an anchor week ${place}.`,
    },
  }
}

export function buildBrief(scope: Scope) {
  const format = formatForScope(scope)
  return [
    'Infinite event brief',
    '',
    `Format: ${format.title}`,
    `City: ${scope.city}`,
    `Audience: ${scope.audience}`,
    `Scale: ${scope.scale}`,
    '',
    `Who It Is For: ${format.fields['Who It Is For']}`,
    `Format: ${format.fields.Format}`,
    `What We Run: ${format.fields['What We Run']}`,
    `What You Get: ${format.fields['What You Get']}`,
    `Typical Scale: ${format.fields['Typical Scale']}`,
    '',
    'Notes:',
    'Who should be in the room, and what should they walk away with?',
  ].join('\n')
}

export const record = [
  {
    value: '10,000+',
    label: 'Developers onboarded across Asia.',
  },
  {
    value: '05',
    label: 'Hubs: Singapore, Tokyo, Bangkok, Seoul, and Hong Kong.',
  },
  {
    value: 'Led',
    label: 'Founder-led senior execution, from the first brief through follow-up.',
  },
] as const

export const programmes = [
  {
    id: 'teamz',
    name: 'TEAMZ',
    status: 'Advisory · Tokyo',
    location: 'Tokyo, Japan. Happo-en.',
    type: 'Flagship AI and Web3 summit. Past and ongoing advisory.',
    summary:
      'Working with TEAMZ in Japan on Tokyo\'s flagship Web3 and AI summit, with about 12,000 attendees across founders, investors, speakers, and global partners.',
    metrics: [
      { value: '12,000', label: 'Attendees' },
      { value: 'Tokyo', label: 'Happo-en' },
    ],
    href: 'https://www.teamz.co.jp',
    linkLabel: 'teamz.co.jp',
    logo: '/images/programmes/ts27-full-dark.svg',
    logoAlt: 'TEAMZ Summit 27',
    media: 'video',
    surface: 'dark',
    sponsors: [
      {
        name: 'SpaceX',
        logo: '/images/logos/spacex.svg',
        className: 'h-3.5 sm:h-4',
      },
      {
        name: 'Wonderful AI',
        logo: '/images/logos/wonderful-ai.svg',
        className: 'h-5 sm:h-6',
      },
      {
        name: 'Minds by Animoca',
        logo: '/images/logos/minds-by-animoca.svg',
        className: 'h-8 sm:h-9',
      },
      {
        name: 'Vercel',
        logo: '/images/logos/vercel.svg',
        className: 'h-4 sm:h-5',
      },
    ],
  },
  {
    id: 'taff',
    name: 'Tokyo AI Film Festival',
    status: 'Upcoming · April 2027',
    location: 'Tokyo, Japan.',
    type: 'Upcoming AI Film Festival.',
    summary:
      'An upcoming international AI Film Festival and awards showcase, held during TEAMZ AI Summit 2027 in Tokyo across Short Film, Animation, and Commercial categories.',
    metrics: [
      { value: '2027', label: 'April, Tokyo' },
      { value: '03', label: 'Award categories' },
    ],
    href: 'https://luma.com/calendar/cal-iFdADKqHja2G7FG',
    linkLabel: 'Festival calendar',
    logo: '/images/programmes/taff-viewfinder-white.png',
    logoAlt: 'Tokyo AI Film Festival',
    media: 'image',
    photo: '/images/programmes/taff-redcarpet-humanoid.jpg',
    photoAlt: 'Humanoid figure on the Tokyo AI Film Festival red carpet',
    photoClass: 'object-cover object-top',
    surface: 'dark',
    sponsors: [
      {
        name: 'ElevenLabs',
        logo: '/images/logos/elevenlabs-white.svg',
        className: 'h-4 sm:h-5',
      },
      {
        name: 'Kling AI',
        logo: '/images/logos/kling-ai-white.png',
        className: 'h-4 sm:h-5',
      },
      {
        name: 'CapCut',
        logo: '/images/logos/capcut-white.svg',
        className: 'h-4 sm:h-5',
      },
    ],
  },
  {
    id: 'cardano',
    name: 'Cardano Hackathon Asia',
    status: 'Completed · APAC',
    location: 'Bengaluru, India, and Asia Pacific.',
    type: 'Flagship developer hackathon series. Past edition.',
    summary:
      'Official hackathon of India Blockchain Week, IBW 2025 edition. Over 5,000 applications, 748 shortlisted builders across 225 teams, a 30-hour Grand Finale, and a $65,000 prize pool across Cardano, AI Agents, and Privacy tracks.',
    metrics: [
      { value: '5,000+', label: 'Applications' },
      { value: '748', label: 'Shortlisted builders' },
      { value: '225', label: 'Teams' },
      { value: '$65,000', label: 'Prize pool' },
    ],
    href: 'https://hack2skill.com/event/cardanoasiaibwhackathon2025',
    linkLabel: 'Hackathon page',
    logo: '/images/programmes/cardano-hackathon-asia-white.png',
    logoAlt: 'Cardano Hackathon Asia',
    media: 'image',
    photo: '/images/programmes/cardano-hackathon-stage.jpg',
    photoAlt: 'Cardano Hackathon Asia IBW Edition 2025 Grand Finale stage',
    photoClass: 'object-cover object-center',
    surface: 'dark',
  },
  {
    id: 'aco',
    name: 'Agentic Commerce Open',
    status: 'Upcoming · April 2027',
    location: '',
    type: 'AI pickleball tournament.',
    summary:
      'A morning briefing on agentic commerce, followed by a curated pickleball tournament for founders, builders, and partners during TEAMZ AI Summit 2027 in Tokyo. Sponsored by Slash Vision Labs.',
    metrics: [
      { value: '2027', label: 'April, Tokyo' },
      { value: 'TEAMZ', label: 'Summit week' },
    ],
    href: 'https://luma.com/zb3zk5ad',
    linkLabel: 'Event page',
    logo: '/images/programmes/agentic-commerce-open-cover.png',
    logoAlt: 'Agentic Commerce Open',
    media: 'image',
    photo: '/images/programmes/pickleball-photo.png',
    photoAlt: 'Players on an indoor pickleball court',
    photoClass: 'object-cover object-[68%_42%]',
    surface: 'dark',
    sponsors: [
      {
        name: 'Slash Vision Labs',
        logo: '/images/logos/slash-vision-white.svg',
        className: 'h-4 sm:h-5',
      },
    ],
  },
] as const

export const proofPhotos = [
  {
    src: '/images/events/curated-tech-panel.jpg',
    alt: 'Panelists on stage in front of a packed audience under a circular ceiling',
    caption: 'Curated tech panel and networking.',
  },
  {
    src: '/images/events/skyline-toast.jpg',
    alt: 'Four guests toasting at a table beside a night skyline',
    caption: 'High-rise reception by the night skyline.',
  },
  {
    src: '/images/events/tech-educational-workshop.jpg',
    alt: 'Speaker presenting a technical workshop in front of a large screen',
    caption: 'Tech Educational Workshops. Hands-on technical briefings, academy sessions, and partner training rooms across Asia Pacific and London.',
    portrait: true,
  },
  {
    src: '/images/events/activation-checkin.jpg',
    alt: 'Guest holding a partner check-in card with QR codes',
    caption: 'On-site partner check-in activation.',
  },
  {
    src: '/images/events/activation-sauna.jpg',
    alt: 'Branded wellness sauna with a Glacier Drop mark on the glass',
    caption: 'Branded sauna and ice bath activation.',
    slides: [
      {
        src: '/images/events/activation-sauna.jpg',
        alt: 'Branded wellness sauna with a Glacier Drop mark on the glass',
      },
      {
        src: '/images/events/activation-icebath.jpg',
        alt: 'Branded ice bath installation with The Ice Shower signage',
      },
    ],
  },
  {
    src: '/images/events/pickleball-tokyo-tower.jpg',
    alt: 'Branded pickleball tournament under Tokyo Tower',
    caption: 'Branded pickleball or padel tournament with tech panel.',
  },
] as const

export const activations = [
  {
    id: 'token2049',
    name: 'TOKEN2049',
    logo: '/images/activations/token2049.png',
    className: 'h-4 max-w-[125px] md:h-6 md:max-w-none',
  },
  {
    id: 'money2020',
    name: 'Money20/20',
    logo: '/images/activations/money2020-white.png',
    className: 'h-7 max-w-[125px] md:h-10 md:max-w-none',
  },
  {
    id: 'icebath',
    name: 'The Ice Bath Club',
    logo: '/images/activations/theicebathclub-white.svg',
    className: 'h-9 max-w-[120px] md:h-10 md:max-w-none',
  },
  {
    id: 'sohohouse',
    name: 'Soho House',
    logo: '/images/activations/sohohouse-white.png',
    className: 'h-12 max-w-[96px] md:h-9 md:max-w-none',
  },
  {
    id: 'sff',
    name: 'Singapore FinTech Festival',
    logo: '/images/activations/sff-clean.png',
    className: 'h-9 max-w-[120px] brightness-0 invert md:h-10 md:max-w-none',
  },
  {
    id: 'tokyoamericanclub',
    name: 'Tokyo American Club',
    logo: '/images/activations/tokyo-american-club.png',
    className: 'h-8 max-w-[138px] md:h-10 md:max-w-none',
  },
] as const
