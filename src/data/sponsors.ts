export type SponsorTier = 'gold' | 'standard' | 'bronze';

export type Sponsor = {
  id: string;
  name: string;
  blurb: string;
  tier: SponsorTier;
  url?: string;
  phones?: { label: string; number: string }[];
  location?: string;
  logo?: string;
  /** When false, hidden from public sponsor list but usable in lesson footers. */
  active: boolean;
  /** True when details are incomplete (name known from outline). */
  pendingDetails?: boolean;
};

export const sponsors: Sponsor[] = [
  {
    id: 'zarletti',
    name: 'Zarletti',
    blurb:
      'Authentic regional Italian cooking. Gold-level sponsor and student Bruno (Brian) Zarletti’s restaurants.',
    tier: 'gold',
    url: 'https://www.zarletti.net/',
    phones: [
      { label: 'Milwaukee', number: '414-225-0000' },
      { label: 'Mequon', number: '262-241-5990' },
    ],
    location: 'Milwaukee & Mequon',
    active: true,
  },
  {
    id: 'chiappetta',
    name: 'Chiappetta Shoes',
    blurb: 'Best shoe store in Kenosha — local sponsor of Parliamo Italiano materials.',
    tier: 'standard',
    location: 'Kenosha',
    active: true,
  },
  {
    id: 'lamacchia',
    name: 'LaMacchia Travel',
    blurb:
      "LaMacchia Travel and Italy go hand in hand—it's a relationship built on heritage, passion, and more than 95 years of unforgettable travel experiences.",
    tier: 'gold',
    url: 'https://lamacchiatravel.com',
    active: true,
  },
  {
    id: 'sallese',
    name: 'Sallese & Co',
    blurb: 'Health, beauty and wellness. Community over competition.',
    tier: 'bronze',
    url: 'https://salleseandco.glossgenius.com',
    active: true,
  },
  {
    id: 'giuseppe',
    name: 'Giuseppe',
    blurb: 'Sponsor of Parliamo Italiano Kenosha. Full listing details coming soon.',
    tier: 'standard',
    active: true,
    pendingDetails: true,
  },
];

export function getSponsor(id: string | undefined): Sponsor | undefined {
  if (!id) return undefined;
  return sponsors.find((s) => s.id === id);
}

export function getActiveSponsors(): Sponsor[] {
  return sponsors.filter((s) => s.active);
}

export function getGoldSponsors(): Sponsor[] {
  return getActiveSponsors().filter((s) => s.tier === 'gold');
}
