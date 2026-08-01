// The career, drawn as a distributed trace.
// Each span is a real project. Overlap is the point — adjust dates freely.
// `start` / `end` are decimal years (2025.5 = mid-2025). `end: null` = still open.

export type Category = 'product' | 'client' | 'research' | 'hardware';

export interface Span {
  name: string;
  start: number;
  end: number | null;
  cat: Category;
  note: string;
  href?: string;
}

/** 2025.5 = mid-2025. Derived from the clock so the marker never goes stale. */
const decimalYear = (d: Date): number => {
  const year = d.getUTCFullYear();
  const start = Date.UTC(year, 0, 1);
  const end = Date.UTC(year + 1, 0, 1);
  return Math.round((year + (d.getTime() - start) / (end - start)) * 100) / 100;
};

/** Evaluated at build time — rebuilding the site advances the `now` marker. */
export const NOW = decimalYear(new Date());

/** The right edge always stays ahead of today, so the chart cannot outgrow itself. */
export const DOMAIN = { from: 2013, to: Math.max(2027, Math.ceil(NOW) + 1) };

/** Axis ticks every three years, always closing on the domain end. */
export const TICKS: number[] = (() => {
  const out: number[] = [];
  for (let y = DOMAIN.from; y < DOMAIN.to; y += 3) out.push(y);
  if (out[out.length - 1] !== DOMAIN.to) out.push(DOMAIN.to);
  return out;
})();

export const CATEGORY_LABEL: Record<Category, string> = {
  product: 'Own product',
  client: 'Client work',
  research: 'Research',
  hardware: 'Hardware',
};

export const spans: Span[] = [
  {
    name: 'Teaching myself to ship',
    start: 2013, end: 2017, cat: 'research',
    note: 'Started at 13. PHP first, then everything else. No degree, no bootcamp.',
  },
  {
    name: 'First paid work',
    start: 2017, end: 2019, cat: 'client',
    note: 'Odd jobs at 16 — small sites and fixes, while still learning in the open.',
  },
  {
    name: 'Freelance engineering',
    start: 2019, end: null, cat: 'client',
    note: 'Contract backend and mobile work, mostly LatAm and US clients.',
  },
  {
    name: 'IA Portafolio',
    start: 2022, end: null, cat: 'client',
    note: 'Co-founded a design-and-technology studio. Three partners.',
  },
  {
    name: 'Círculo Militar Perú',
    start: 2023.2, end: 2024.1, cat: 'client',
    note: 'Membership and reservations platform. PHP / Laravel, PostgreSQL.',
  },
  {
    name: 'Brooklyn Infrastructure',
    start: 2024.5, end: 2025.8, cat: 'client',
    note: 'Infrastructure tooling for Tango Software. Go services, AWS.',
  },
  {
    name: 'RSM-Net',
    start: 2025.0, end: 2025.6, cat: 'research',
    note: 'Recursive submatrix memory network for continual learning.',
  },
  {
    name: 'Pisasuave · Eco · Lume',
    start: 2024.6, end: 2025.5, cat: 'product',
    note: 'Three small SaaS bets: DM automation, meeting capture, guest recognition.',
  },
  {
    name: 'The Magic Agents',
    start: 2025.3, end: null, cat: 'product',
    href: '/work/the-magic-agents',
    note: 'Multi-tenant WhatsApp AI agents. Go, gRPC, pgvector, RLS.',
  },
  {
    name: 'Faro',
    start: 2025.7, end: 2026.4, cat: 'product',
    href: '/work/faro',
    note: 'Self-hosted observability. Rust / Axum / ClickHouse / SvelteKit.',
  },
  {
    name: 'Codrex',
    start: 2026.0, end: null, cat: 'product',
    href: '/work/codrex',
    note: 'Rust coding-agent runtime. Cheap worker model, strong orchestrator.',
  },
  {
    name: 'arbscan',
    start: 2026.1, end: 2026.45, cat: 'product',
    note: 'Go scanner for cross-book arbitrage across Polymarket and Cloudbet.',
  },
  {
    name: 'MANO',
    start: 2026.3, end: null, cat: 'hardware',
    href: '/work/mano',
    note: '6-DOF arm on a mecanum base. Raspberry Pi 5, on-camera inference.',
  },
];
