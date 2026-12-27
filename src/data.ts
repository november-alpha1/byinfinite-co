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
    name: 'Applied Hackathons',
    photo: '/images/events/workshop-loft.jpg',
    photoAlt: 'Workshop session in a sunlit waterfront loft',
    summary: 'A working room for engineers and founders, built for developer adoption rather than a generic contest.',
    fields: {
      'Who It Is For':
        'Engineers, founders, and ecosystem teams, plus the partners who need to see what those teams can ship on a model, API, or tool.',
      Format: 'An Applied Hackathon with a product brief, a build window, and a judged close. Developer Roadshows can carry the same brief across cities.',
      'What We Run':
        'Challenge design, builder onboarding, judging, prize logistics, and production of the room.',
      'What You Get':
        'Working prototypes against your brief, developer adoption signals, and a clear read on the teams who built them.',
      'Typical Scale':
        '50 to 500 builders in the room, with a smaller finale when a shortlist needs a closed session.',
    },
  },
  {
    id: 'summits',
    name: 'Executive Roundtables (CIO/CTO)',
    photo: '/images/events/skyline-toast.jpg',
    photoAlt: 'Guests at a high-rise executive reception',
    summary: 'A closed CIO and CTO room for enterprise buyers, built for pipeline rather than a general summit.',
    fields: {
      'Who It Is For':
        'Enterprise buyers, including CIO and CTO audiences, plus the founders and investors who need that conversation.',
      Format: 'An Executive Roundtable, held as a half day or a full summit day.',
      'What We Run':
        'Agenda design, speaker curation, guest-list control, moderation, and production.',
      'What You Get':
        'A structured conversation with the buyers you asked to gather, and a room that can move enterprise pipeline.',
      'Typical Scale': '20 to 150 people, sized to the seniority of the list rather than the size of the week.',
    },
  },
  {
    id: 'gatherings',
    name: 'Model and API Launches',
    photo: '/images/events/taff-tokyo-street-installation.jpg',
    photoAlt: 'Glowing taff. tokyo ai film festival street installation in Tokyo at night',
    summary: 'A launch or cultural showcase for a model, API, or product, held for partners, press, and the people who will use it.',
    fields: {
      'Who It Is For':
        'Model labs, cloud and infrastructure companies, developer-tool startups, and the partners who need a clear regional launch.',
      Format: 'A Model and API Launch, a flagship summit activation, or a Cultural Showcase.',
      'What We Run': 'Guest selection, venue, production, partner handling, screening or demo flow, and follow-up.',
      'What You Get':
        'A produced launch room under your name, with developer, buyer, and partner audiences in Asia Pacific.',
      'Typical Scale': 'Under 20 for a closed table, and up to 150 for a launch or showcase. Flagship summit activations can sit inside a larger week.',
    },
  },
] as const

export const formats = [
  {
    id: 'Applied Hackathon',
    title: 'Applied Hackathon',
    line: 'A build room with a product brief, a clock, and a judged close.',
    runs: 'Challenge design, builder onboarding, judging, and prize logistics.',
    holds: 'Working prototypes against your brief, and developer adoption signals from the teams in the room.',
    fields: {
      'Who It Is For': 'Engineers and founders working a challenge, and the partners reviewing what they ship.',
      Format: 'An Applied Hackathon with a brief, a clock, and a judged close.',
      'What We Run': 'Challenge design, builder onboarding, judging, and prize logistics.',
      'What You Get': 'Working prototypes against your brief, and a clear view of developer adoption in the room.',
      'Typical Scale': '50 to 500 builders.',
    },
  },
  {
    id: 'Model & API Launch',
    title: 'Model & API Launch',
    line: 'A launch showcase for a model, API, or product.',
    runs: 'Agenda design, demo flow, guest-list control, partner handling, and production.',
    holds: 'A produced launch room for developers, buyers, and regional partners.',
    fields: {
      'Who It Is For': 'Model labs, cloud and infrastructure companies, and developer-tool startups launching in Asia Pacific.',
      Format: 'A Model and API Launch with a clear host, demo, and close.',
      'What We Run': 'Agenda design, demo flow, guest-list control, partner handling, and production.',
      'What You Get': 'A launch room that puts the product in front of builders, buyers, and partners.',
      'Typical Scale': '50 to 150 guests.',
    },
  },
  {
    id: 'Executive Roundtable',
    title: 'Executive Roundtable',
    line: 'A closed CIO and CTO programme for enterprise buyers.',
    runs: 'Agenda design, speaker curation, guest-list control, and moderation.',
    holds: 'A structured conversation that can move enterprise pipeline.',
    fields: {
      'Who It Is For': 'Enterprise buyers, including CIO and CTO audiences, who need a closed senior room.',
      Format: 'An Executive Roundtable with a set agenda and moderated sessions.',
      'What We Run': 'Agenda design, speaker curation, guest-list control, and moderation.',
      'What You Get': 'A structured conversation with the buyers you asked to gather.',
      'Typical Scale': '20 to 150 people.',
    },
  },
  {
    id: 'Flagship Summit / Conference Activation',
    title: 'Flagship Summit / Conference Activation',
    line: 'A room timed to an anchor week in one of the APAC hubs.',
    runs: 'Venue, production, partner handling, and guest experience.',
    holds: 'A produced presence while the wider week is already in motion.',
    fields: {
      'Who It Is For': 'Partners and guests already gathered for an anchor week in one of the APAC hubs.',
      Format: 'A flagship summit or conference activation, timed to the week already in motion.',
      'What We Run': 'Venue, production, partner handling, and guest experience.',
      'What You Get': 'A produced presence that supports developer adoption and regional partner ecosystems.',
      'Typical Scale': '50 to 150 guests.',
    },
  },
  {
    id: 'Developer Roadshow',
    title: 'Developer Roadshow',
    line: 'A multi-city builder programme across Asia Pacific.',
    runs: 'City sequencing, builder onboarding, partner handling, and production.',
    holds: 'Repeated developer adoption rooms across the APAC hubs.',
    fields: {
      'Who It Is For': 'Engineers and founders in more than one city, and the partners supporting that roadshow.',
      Format: 'An APAC Developer Roadshow with a shared brief and a local room in each city.',
      'What We Run': 'City sequencing, builder onboarding, partner handling, and production.',
      'What You Get': 'Developer adoption across more than one APAC hub, with a consistent brief.',
      'Typical Scale': '50 to 150 builders in each city.',
    },
  },
  {
    id: 'Cultural Showcase',
    title: 'Cultural Showcase',
    line: 'An evening or festival programme where creative work carries the conversation.',
    runs: 'Curation, venue, screening or showcase production, and guest flow.',
    holds: 'A cultural room with a clear host, a clear audience, and a clear close.',
    fields: {
      'Who It Is For': 'Creators and filmmakers, and the hosts who want that room.',
      Format: 'A Cultural Showcase, held as an evening or a festival programme.',
      'What We Run': 'Curation, venue, screening or showcase production, and guest flow.',
      'What You Get': 'A cultural room with a clear host, a clear audience, and a clear close.',
      'Typical Scale': '50 to 150 guests.',
    },
  },
] as const

export const audiences = [
  'Engineers & Founders',
  'Enterprise Buyers',
  'Investors & VCs',
  'Cloud & Ecosystem Partners',
  'Creators & Filmmakers',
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
  format: 'Applied Hackathon',
  city: 'Singapore',
  audience: 'Engineers & Founders',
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
  if (format.id !== 'Flagship Summit / Conference Activation') return format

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
    name: 'TEAMZ Summit',
    status: 'Advisory · Tokyo',
    location: 'Tokyo, Japan.',
    type: 'Flagship summit. Past and ongoing advisory.',
    summary:
      'Working with TEAMZ in Japan on Tokyo\'s flagship summit, with about 12,000 attendees across founders, investors, speakers, and global partners.',
    metrics: [
      { value: '12,000', label: 'Attendees' },
      { value: 'Tokyo', label: 'Host city' },
    ],
    href: 'https://www.teamz.co.jp',
    linkLabel: 'teamz.co.jp',
    logo: '/images/programmes/ts27-full-dark.svg',
    logoAlt: 'TEAMZ Summit 27',
    media: 'video',
    surface: 'dark',
  },
  {
    id: 'taff',
    name: 'Tokyo AI Film Festival',
    status: 'Upcoming · April 2027',
    location: 'Tokyo, Japan.',
    type: 'Upcoming cultural showcase.',
    summary:
      'An upcoming international film festival and awards showcase, held during TEAMZ Summit 2027 in Tokyo across Short Film, Animation, and Commercial categories.',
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
  },
  {
    id: 'aco',
    name: 'Agentic Commerce Open',
    status: 'Upcoming · April 2027',
    location: 'Tokyo, Japan.',
    type: 'Pickleball tournament.',
    summary:
      'A morning briefing on agentic commerce, followed by a curated pickleball tournament for founders, builders, and partners during TEAMZ Summit 2027 in Tokyo. Sponsored by Slash Vision Labs.',
    metrics: [
      { value: '2027', label: 'April, Tokyo' },
      { value: 'TEAMZ', label: 'Summit week' },
    ],
    href: 'https://luma.com/zb3zk5ad',
    linkLabel: 'Event page',
    logo: '/images/programmes/agentic-commerce-open-cover.png',
    logoAlt: 'Agentic Commerce Open',
    media: 'image',
    photo: '/images/programmes/agentic-commerce-open-court.jpg',
    photoAlt: 'Players on an indoor pickleball court',
    photoClass: 'object-cover object-[68%_42%]',
    surface: 'dark',
  },
  {
    id: 'cardano',
    name: 'Cardano Hackathon Asia',
    status: 'Completed · APAC',
    location: 'Bengaluru, India, and Asia Pacific.',
    type: 'Large-scale developer hackathon. Past edition.',
    summary:
      'A completed developer hackathon across Asia, with onboarding and Grand Finale execution for a large builder field. IBW 2025 edition: over 5,000 applications, 748 shortlisted builders across 225 teams, a 30-hour Grand Finale, and a $65,000 prize pool across Cardano, AI Agents, and Privacy tracks.',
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
] as const

export const proofPhotos = [
  {
    src: '/images/events/taff-tokyo-street-installation.jpg',
    alt: 'Glowing taff. tokyo ai film festival street installation in Tokyo at night',
    caption: 'Tokyo AI Film Festival street installation in Tokyo.',
  },
  {
    src: '/images/events/workshop-loft.jpg',
    alt: 'Workshop session in a sunlit waterfront loft',
    caption: 'Workshop and executive session in a waterfront loft.',
  },
  {
    src: '/images/events/tokyo-tower-terrace.jpg',
    alt: 'Rooftop terrace overlooking Tokyo Tower',
    caption: 'Tokyo rooftop venue overlooking Tokyo Tower.',
  },
  {
    src: '/images/events/vaulted-mixer-crowd.jpg',
    alt: 'Packed networking reception under a vaulted ceiling',
    caption: 'Packed networking reception.',
  },
  {
    src: '/images/events/skyline-toast.jpg',
    alt: 'Guests at a high-rise executive reception',
    caption: 'High-rise executive reception.',
  },
  {
    src: '/images/events/activation-checkin.jpg',
    alt: 'Guest holding a partner check-in card with QR codes',
    caption: 'On-site partner check-in activation.',
  },
  {
    src: '/images/events/activation-sauna.jpg',
    alt: 'Branded wellness sauna with a Glacier Drop mark on the glass',
    caption: 'Branded wellness sauna activation.',
  },
  {
    src: '/images/events/activation-icebath.jpg',
    alt: 'Branded ice bath installation with The Ice Shower signage',
    caption: 'Branded ice bath activation.',
  },
] as const

export const activations = [
  {
    id: 'token2049',
    name: 'TOKEN2049',
    logo: '/images/activations/token2049.png',
    className: 'h-7 sm:h-8',
  },
  {
    id: 'money2020',
    name: 'Money20/20',
    logo: '/images/activations/money2020-white.png',
    className: 'h-12 sm:h-14',
  },
  {
    id: 'sff',
    name: 'Singapore FinTech Festival',
    logo: '/images/activations/sff-clean.png',
    className: 'h-12 sm:h-14',
  },
] as const

