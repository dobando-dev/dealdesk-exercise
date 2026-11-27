import { useState } from 'react';
import { Filters } from './components/Filters';
import { KpiBar } from './components/KpiBar';
import { DealsGrid } from './components/DealsGrid';
import { DealDetail } from './components/DealDetail';
import { useDeals } from './hooks/useDeals';
import { useDebouncedValue } from './hooks/useDebouncedValue';
import type { Sector } from './types';

export default function App() {
  const [sector, setSector] = useState<Sector | ''>('');
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const debouncedSearch = useDebouncedValue(search);

  const dealsQuery = useDeals({ sector: sector || undefined, search: debouncedSearch || undefined });

  return (
    <div className="app">
      <header className="topbar">
        <h1>DealDesk</h1>
        <span className="muted">Pipeline dashboard</span>
      </header>

      <Filters sector={sector} search={search} onSectorChange={setSector} onSearchChange={setSearch} />

      {dealsQuery.isPending && <p>Loading deals…</p>}
      {dealsQuery.isError && <p className="error">Could not load deals: {dealsQuery.error.message}</p>}

      {dealsQuery.isSuccess && (
        <>
          <KpiBar deals={dealsQuery.data} />
          <main className="content">
            <DealsGrid deals={dealsQuery.data} selectedId={selectedId} onSelect={setSelectedId} />
            <DealDetail dealId={selectedId} onClose={() => setSelectedId(null)} />
          </main>
        </>
      )}
    </div>
  );
}
