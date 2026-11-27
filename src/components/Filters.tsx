import { SECTORS, type Sector } from '../types';

interface FiltersProps {
  sector: Sector | '';
  search: string;
  onSectorChange: (sector: Sector | '') => void;
  onSearchChange: (search: string) => void;
}

export function Filters({ sector, search, onSectorChange, onSearchChange }: FiltersProps) {
  return (
    <div className="filters">
      <label>
        Sector
        <select value={sector} onChange={(e) => onSectorChange(e.target.value as Sector | '')}>
          <option value="">All sectors</option>
          {SECTORS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </label>
      <label>
        Search
        <input
          type="search"
          placeholder="Company name…"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </label>
    </div>
  );
}
