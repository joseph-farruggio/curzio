export const site = {
  title: 'Curzio Caravati',
  tagline: 'Home of Curzio',
  description:
    'A personal home on the web — wellness, fresh food, community, and a life rooted in Italy and Wisconsin.',
  email: 'curzio@wi.net',
  potatoEmail: 'seedsaver@curzio.com',
  location: 'Kenosha, Wisconsin',
  heritage: 'Lake Lugano, Switzerland',
} as const;

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/produce', label: 'Garden & Market' },
  { href: '/potato-project', label: 'Potato Project' },
  { href: '/history', label: 'The Name' },
] as const;

export type LinkItem = {
  title: string;
  description: string;
  href: string;
  external: boolean;
  label?: string;
};

export type LinkGroup = {
  id: string;
  title: string;
  subtitle: string;
  links: LinkItem[];
};

export const linkGroups: LinkGroup[] = [
  {
    id: 'wellness',
    title: 'Wellness',
    subtitle: 'Body and soul',
    links: [
      {
        title: 'Equinox',
        description: 'The Body and Soul Boutique — holistic skin care.',
        href: 'https://www.lovequinox.com/',
        external: true,
        label: 'Visit Equinox',
      },
    ],
  },
  {
    id: 'food',
    title: 'Food & Market',
    subtitle: 'From the garden to the table',
    links: [
      {
        title: 'Fresh Garden Produce',
        description: 'Organically grown, locally harvested — what is in season, how to cook it, and why it matters.',
        href: '/produce',
        external: false,
        label: 'About the garden',
      },
      {
        title: 'Kenosha HarborMarket',
        description: 'Find me at the market on the lakefront, season after season.',
        href: 'https://www.kenoshaharbormarket.com/',
        external: true,
        label: 'HarborMarket',
      },
    ],
  },
  {
    id: 'projects',
    title: 'Projects',
    subtitle: 'Work that outlasts a single season',
    links: [
      {
        title: 'Kenosha Potato Project',
        description:
          'Keeping rare potato varieties alive — a living collection for gardeners and cooks. More at kenoshapotato.com.',
        href: '/potato-project',
        external: false,
        label: 'Learn about KPP',
      },
    ],
  },
  {
    id: 'community',
    title: 'Community',
    subtitle: 'Friends and neighbors',
    links: [
      {
        title: 'WisItalia',
        description: 'Wisconsin\'s Italian-American organization — culture, fellowship, and heritage.',
        href: 'https://www.wisitalia.org/',
        external: true,
        label: 'WisItalia',
      },
    ],
  },
];

export const produceTopics = [
  'In-season recipes',
  'What is in season now',
  'Newsletter archive',
  'Subscribe to eNews',
  'Cooking tips',
  'Market schedule',
] as const;

export const potatoGoals = [
  'Duplicate the Seed Savers Exchange potato collection in southeastern Wisconsin as a living tuber germplasm collection.',
  'Determine which varieties work best in local home gardens, with special attention to rare and colored varieties.',
  'Grow the collection in containers to observe performance at higher soil temperatures.',
  'Create a catalog of locally grown potato varieties, including kitchen uses and recipes.',
] as const;

export const potatoParticipation = [
  'Become a member of Seed Savers Exchange (563-382-5990 or seedsavers.org).',
  'Join the Facebook group to network with potato gardeners worldwide.',
  'Select varieties that matter to you and help keep them alive.',
  'Email seedsaver@curzio.com to add a variety to the catalog or correct listing details.',
] as const;
