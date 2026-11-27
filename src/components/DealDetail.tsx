import { useState } from 'react';
import { useDeal, useUpdateDeal } from '../hooks/useDeals';
import type { Deal } from '../types';
import { formatDate, formatUsdM } from '../format';

export function DealDetail({ dealId, onClose }: { dealId: string | null; onClose: () => void }) {
  const { data: deal, isPending, isError, error } = useDeal(dealId);

  if (!dealId) {
    return (
      <aside className="detail detail-empty">
        <p>Select a deal to see its details.</p>
      </aside>
    );
  }
  if (isPending) return <aside className="detail">Loading deal…</aside>;
  if (isError) return <aside className="detail error">Could not load deal: {error.message}</aside>;

  return (
    <aside className="detail" aria-label="Deal detail">
      <header className="detail-header">
        <div>
          <h2>{deal.company}</h2>
          <span className="muted">
            {deal.id} · {deal.sector} · {deal.region}
          </span>
        </div>
        <button className="link" onClick={onClose} aria-label="Close detail">
          ✕
        </button>
      </header>

      <dl className="facts">
        <dt>Stage</dt>
        <dd>{deal.stage}</dd>
        <dt>Enterprise value</dt>
        <dd>{formatUsdM(deal.enterpriseValueM)}</dd>
        <dt>Equity check</dt>
        <dd>{formatUsdM(deal.equityCheckM)}</dd>
        <dt>Deal lead</dt>
        <dd>{deal.dealLead}</dd>
        <dt>IC approved</dt>
        <dd>{deal.icApproved ? 'Yes' : 'No'}</dd>
        <dt>Last updated</dt>
        <dd>{formatDate(deal.updatedAt)}</dd>
      </dl>

      <NotesEditor deal={deal} />
    </aside>
  );
}

function NotesEditor({ deal }: { deal: Deal }) {
  const [notes, setNotes] = useState(deal.notes);
  const updateDeal = useUpdateDeal();
  const dirty = notes !== deal.notes;

  return (
    <section className="notes">
      <label htmlFor="deal-notes">Notes</label>
      <textarea id="deal-notes" rows={6} value={notes} onChange={(e) => setNotes(e.target.value)} />
      <div className="notes-actions">
        <button
          disabled={!dirty || updateDeal.isPending}
          onClick={() => updateDeal.mutate({ id: deal.id, patch: { notes } })}
        >
          {updateDeal.isPending ? 'Saving…' : 'Save notes'}
        </button>
        {updateDeal.isError && <span className="error">{updateDeal.error.message}</span>}
        {updateDeal.isSuccess && !dirty && <span className="muted">Saved</span>}
      </div>
    </section>
  );
}
