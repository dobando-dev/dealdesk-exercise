import { useMemo } from 'react';
import type { Deal } from '../types';
import { formatUsdM } from '../format';

export function KpiBar({ deals }: { deals: Deal[] }) {
  const kpis = useMemo(() => {
    const active = deals.filter((d) => d.stage !== 'Closed' && d.stage !== 'Passed');
    return {
      total: deals.length,
      active: active.length,
      pipelineEv: active.reduce((sum, d) => sum + d.enterpriseValueM, 0),
      inIcReview: deals.filter((d) => d.stage === 'IC Review').length,
    };
  }, [deals]);

  return (
    <section className="kpis" aria-label="Pipeline summary">
      <Kpi label="Deals" value={kpis.total.toLocaleString('en-US')} />
      <Kpi label="Active" value={kpis.active.toLocaleString('en-US')} />
      <Kpi label="Active pipeline EV" value={formatUsdM(kpis.pipelineEv)} />
      <Kpi label="In IC review" value={kpis.inIcReview.toLocaleString('en-US')} />
    </section>
  );
}

function Kpi({ label, value }: { label: string; value: string }) {
  return (
    <div className="kpi">
      <span className="kpi-label">{label}</span>
      <span className="kpi-value" data-testid={`kpi-${label}`}>
        {value}
      </span>
    </div>
  );
}
