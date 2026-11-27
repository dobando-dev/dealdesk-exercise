import { apiClient } from './client';
import type { Deal, DealFilters } from '../types';

export async function fetchDeals(filters: DealFilters = {}): Promise<Deal[]> {
  const params: Record<string, string> = {};
  if (filters.sector) params.sector = filters.sector;
  if (filters.search) params.search = filters.search;
  const { data } = await apiClient.get<Deal[]>('/deals', { params });
  return data;
}

export async function fetchDeal(id: string): Promise<Deal> {
  const { data } = await apiClient.get<Deal>(`/deals/${id}`);
  return data;
}

export type DealPatch = Partial<Pick<Deal, 'stage' | 'notes'>>;

export async function updateDeal(id: string, patch: DealPatch): Promise<Deal> {
  const { data } = await apiClient.patch<Deal>(`/deals/${id}`, patch);
  return data;
}
