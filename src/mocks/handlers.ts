import { delay, http, HttpResponse } from 'msw';
import { db } from './data';
import type { Deal, Sector } from '../types';

/**
 * Mocked REST backend. Treat this as "the API team's service":
 * you can read it to understand the contract, but the exercises
 * should be solved in the front-end code (src/), not by changing the mock.
 */
export const handlers = [
  // GET /api/deals?sector=Healthcare&search=atlas
  http.get('/api/deals', async ({ request }) => {
    await delay(300);
    const auth = request.headers.get('Authorization');
    if (!auth?.startsWith('Bearer ')) {
      return HttpResponse.json({ message: 'Missing bearer token' }, { status: 401 });
    }
    const url = new URL(request.url);
    const sector = url.searchParams.get('sector') as Sector | null;
    const search = url.searchParams.get('search')?.toLowerCase().trim();
    let result = db;
    if (sector) result = result.filter((d) => d.sector === sector);
    if (search) result = result.filter((d) => d.company.toLowerCase().includes(search));
    return HttpResponse.json(result);
  }),

  // GET /api/deals/:id
  http.get('/api/deals/:id', async ({ params }) => {
    await delay(200);
    const deal = db.find((d) => d.id === params.id);
    if (!deal) return HttpResponse.json({ message: 'Deal not found' }, { status: 404 });
    return HttpResponse.json(deal);
  }),

  // PATCH /api/deals/:id   body: Partial<Pick<Deal, 'stage' | 'notes'>>
  http.patch('/api/deals/:id', async ({ params, request }) => {
    await delay(600);
    const idx = db.findIndex((d) => d.id === params.id);
    if (idx === -1) return HttpResponse.json({ message: 'Deal not found' }, { status: 404 });
    const patch = (await request.json()) as Partial<Pick<Deal, 'stage' | 'notes'>>;
    const current = db[idx];

    // Business rule: a deal can only be moved to "Closed" once IC has approved it.
    if (patch.stage === 'Closed' && !current.icApproved) {
      return HttpResponse.json(
        { message: `${current.company} cannot be closed before Investment Committee approval.`, code: 'IC_APPROVAL_REQUIRED' },
        { status: 422 },
      );
    }

    // Simulate a flaky downstream system for one specific deal.
    if (current.id === 'D-0007') {
      return HttpResponse.json({ message: 'Upstream CRM sync failed. Please retry.' }, { status: 503 });
    }

    const updated: Deal = { ...current, ...patch, updatedAt: new Date().toISOString() };
    db[idx] = updated;
    return HttpResponse.json(updated);
  }),
];
