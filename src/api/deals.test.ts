import { fetchDeals, updateDeal } from './deals';

describe('deals API', () => {
  it('sends the sector filter to the backend', async () => {
    const deals = await fetchDeals({ sector: 'Healthcare' });
    expect(deals.length).toBeGreaterThan(0);
    expect(deals.every((d) => d.sector === 'Healthcare')).toBe(true);
  });

  it('rejects closing a deal without IC approval with a normalized error', async () => {
    const all = await fetchDeals();
    const notApproved = all.find((d) => !d.icApproved && d.id !== 'D-0007')!;
    await expect(updateDeal(notApproved.id, { stage: 'Closed' })).rejects.toMatchObject({
      code: 'IC_APPROVAL_REQUIRED',
    });
  });
});
