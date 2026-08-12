export const site = {
  title: 'Parliamo Italiano?',
  teacher: 'Curzio Caravati',
  tagline: 'Curzio Caravati · Kenosha, Wisconsin',
  description:
    'Private Italian lessons with Curzio Caravati in Kenosha. One-to-one at my table, yours, or online — friendly lessons for travelers and lasting fluency.',
  email: 'curzio.caravati@gmail.com',
  phone: '262-308-2669',
  /** Prefer SMS — design CTA is “Send me a text” */
  phoneHref: 'sms:+12623082669',
  phoneDisplay: '262‑308‑2669',
  facebookNote: 'Facebook private message',
  location: 'Kenosha, Wisconsin',
  brandNote: 'Parliamo Italiano Kenosha',
  /** Placeholder until Curzio sets a published rate */
  rate: '$XX an hour',
} as const;

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/lessons', label: 'Lessons' },
  { href: '/method', label: 'Method' },
  { href: '/sponsors', label: 'Sponsors' },
  { href: '/#contact', label: 'Contact' },
] as const;

export const publicationNotice = {
  title: 'Parliamo Italiano?',
  shareRule:
    'You are welcome to share my teaching materials, but MUST leave my information. You can’t take credit for any of my creations.',
  examples: [
    'Parliamo Italiano “Per Gioco – Easy Level” (for fun), or “In Vacanza – Easy Level” (for your trip)',
    'Per Lavoro – Medium Level (for work), or per richiedere un permesso di residenza o Cittadinanza (Italian passport)',
    'Parliamo Italiano in cucina? — Per Gioco – Easy Level',
    'Parliamo Italiano al ristorante? — for restaurant servers, Per Lavoro – Medium Level',
    'A Parlum in dialett? — dialect, with challenging pronunciation and orthography',
  ],
} as const;
