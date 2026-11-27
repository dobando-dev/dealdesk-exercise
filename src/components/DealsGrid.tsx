import { useMemo } from 'react';
import { AgGridReact } from 'ag-grid-react';
import { AllCommunityModule, ModuleRegistry, type ColDef } from 'ag-grid-community';
import type { Deal } from '../types';
import { formatDate, formatUsdM } from '../format';

ModuleRegistry.registerModules([AllCommunityModule]);

interface DealsGridProps {
  deals: Deal[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

export function DealsGrid({ deals, selectedId, onSelect }: DealsGridProps) {
  const columnDefs = useMemo<ColDef<Deal>[]>(
    () => [
      { field: 'id', headerName: 'ID', width: 100 },
      { field: 'company', flex: 2, minWidth: 180 },
      { field: 'sector', flex: 1, minWidth: 140 },
      { field: 'stage', flex: 1, minWidth: 130 },
      { field: 'region', flex: 1, minWidth: 130 },
      {
        field: 'enterpriseValueM',
        headerName: 'EV',
        width: 110,
        type: 'numericColumn',
        valueFormatter: (p) => (p.value == null ? '' : formatUsdM(p.value)),
      },
      { field: 'dealLead', headerName: 'Lead', width: 130 },
      {
        field: 'updatedAt',
        headerName: 'Updated',
        width: 130,
        valueFormatter: (p) => (p.value ? formatDate(p.value) : ''),
      },
    ],
    [],
  );

  return (
    <div className="grid">
      <AgGridReact<Deal>
        rowData={deals}
        columnDefs={columnDefs}
        getRowId={(p) => p.data.id}
        defaultColDef={{ sortable: true, resizable: true }}
        rowSelection={{ mode: 'singleRow', checkboxes: false, enableClickSelection: true }}
        onRowClicked={(e) => e.data && onSelect(e.data.id)}
        onFirstDataRendered={(e) => {
          if (selectedId) e.api.getRowNode(selectedId)?.setSelected(true);
        }}
      />
    </div>
  );
}
