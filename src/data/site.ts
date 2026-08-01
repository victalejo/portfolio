// Single source of truth for identity. Footer, structured data and the RSS feed
// all read from here, so there is exactly one place to edit before going live.

export interface Profile {
  label: string;
  /** Empty string = not published yet; the footer skips it instead of shipping a dead link. */
  href: string;
}

/** First line of code, at thirteen. Everything that counts years counts from here. */
export const START = new Date('2013-11-10T00:00:00Z');

/**
 * Whole years since START, evaluated at build time. Rebuilding in November rolls
 * the number over on its own, so no copy has to be edited on an anniversary.
 */
export const yearsIn = (now: Date = new Date()): number => {
  const anniversary = Date.UTC(now.getUTCFullYear(), START.getUTCMonth(), START.getUTCDate());
  const elapsed = now.getUTCFullYear() - START.getUTCFullYear();
  return now.getTime() < anniversary ? elapsed - 1 : elapsed;
};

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
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/victalejo/' },
];

/** Only the profiles that actually point somewhere. */
export const publishedProfiles = (): Profile[] => PROFILES.filter((p) => p.href !== '');
