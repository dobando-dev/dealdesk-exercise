import { SECTORS, STAGES, type Deal } from '../types';

// Deterministic PRNG so every candidate sees the same data set.
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const PREFIXES = ['Blue', 'North', 'Iron', 'Silver', 'Clear', 'Bright', 'Summit', 'Harbor', 'Cedar', 'Atlas', 'Nova', 'Vertex', 'Pioneer', 'Granite', 'Lumen'];
const SUFFIXES = ['Health', 'Logistics', 'Analytics', 'Labs', 'Energy', 'Foods', 'Systems', 'Capital', 'Robotics', 'Networks', 'Bio', 'Retail', 'Software', 'Materials'];
const LEADS = ['A. Patel', 'M. Chen', 'S. Romero', 'J. Okafor', 'L. Novak', 'R. Silva', 'K. Johansson'];
const REGIONS: Deal['region'][] = ['North America', 'Europe', 'Asia', 'Latin America'];

export function generateDeals(count = 500, seed = 42): Deal[] {
  const rand = mulberry32(seed);
  const pick = <T,>(arr: readonly T[]) => arr[Math.floor(rand() * arr.length)];
  const deals: Deal[] = [];
  for (let i = 1; i <= count; i++) {
    const ev = Math.round(50 + rand() * 4950);
    const stage = pick(STAGES);
    deals.push({
      id: `D-${String(i).padStart(4, '0')}`,
      company: `${pick(PREFIXES)} ${pick(SUFFIXES)} ${i}`,
      sector: pick(SECTORS),
      stage,
      region: pick(REGIONS),
      enterpriseValueM: ev,
      equityCheckM: Math.round(ev * (0.2 + rand() * 0.4)),
      dealLead: pick(LEADS),
      icApproved: stage === 'Closed' || (stage === 'IC Review' && rand() > 0.5),
      updatedAt: new Date(Date.UTC(2026, 0, 1) + Math.floor(rand() * 300) * 86_400_000).toISOString(),
      notes: `Initial thesis for deal ${i}: ${pick(['buy-and-build', 'carve-out', 'growth equity', 'take-private', 'recap'])}.`,
    });
  }
  return deals;
}

/** In-memory "database". Reset between tests with resetDb(). */
export let db: Deal[] = generateDeals();

export function resetDb() {
  db = generateDeals();
}
