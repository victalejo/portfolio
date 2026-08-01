// Single source of truth for identity. Footer, structured data and the RSS feed
// all read from here, so there is exactly one place to edit before going live.

export interface Profile {
  label: string;
  /** Empty string = not published yet; the footer skips it instead of shipping a dead link. */
  href: string;
}

export const SITE = {
  name: 'Victor Cano',
  jobTitle: 'Solutions architect & backend engineer',
  email: 'hola@victorcano.dev',
  locality: 'Pereira',
  country: 'CO',
  locationLabel: 'Pereira, Colombia',
  timezone: 'UTC−5',
  description:
    'Self-taught solutions architect in Pereira, Colombia. Go, Rust, Python and TypeScript. Multi-tenant SaaS, AI agent infrastructure and observability.',
  knowsAbout: [
    'Go',
    'Rust',
    'Python',
    'TypeScript',
    'PostgreSQL',
    'Distributed systems',
    'Multi-tenant SaaS',
    'Observability',
    'AI agent infrastructure',
  ],
} as const;

export const PROFILES: Profile[] = [
  { label: 'GitHub', href: 'https://github.com/victalejo' },
  // TODO: add the real LinkedIn URL. Left empty on purpose — an empty href is
  // skipped everywhere rather than rendered as a link to the LinkedIn homepage.
  { label: 'LinkedIn', href: '' },
];

/** Only the profiles that actually point somewhere. */
export const publishedProfiles = (): Profile[] => PROFILES.filter((p) => p.href !== '');
