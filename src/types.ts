export type Sector = 'Technology' | 'Healthcare' | 'Financial Services' | 'Industrials' | 'Consumer' | 'Energy';

export const SECTORS: Sector[] = ['Technology', 'Healthcare', 'Financial Services', 'Industrials', 'Consumer', 'Energy'];

export type Stage = 'Sourcing' | 'Due Diligence' | 'IC Review' | 'Closed' | 'Passed';

export const STAGES: Stage[] = ['Sourcing', 'Due Diligence', 'IC Review', 'Closed', 'Passed'];

export interface Deal {
  id: string;
  company: string;
  sector: Sector;
  stage: Stage;
  region: 'North America' | 'Europe' | 'Asia' | 'Latin America';
  /** Enterprise value in USD millions */
  enterpriseValueM: number;
  /** Proposed equity check in USD millions */
  equityCheckM: number;
  dealLead: string;
  icApproved: boolean;
  updatedAt: string;
  notes: string;
}

export interface DealFilters {
  sector?: Sector;
  search?: string;
}

export interface ApiError {
  message: string;
  code?: string;
}
