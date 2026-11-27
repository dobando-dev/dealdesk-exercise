import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { fetchDeal, fetchDeals, updateDeal, type DealPatch } from '../api/deals';
import type { ApiError, Deal, DealFilters } from '../types';

export const dealKeys = {
  all: ['deals'] as const,
  lists: () => [...dealKeys.all, 'list'] as const,
  detail: (id: string) => [...dealKeys.all, 'detail', id] as const,
};

export function useDeals(filters: DealFilters) {
  return useQuery<Deal[], ApiError>({
    queryKey: dealKeys.lists(),
    queryFn: () => fetchDeals(filters),
  });
}

export function useDeal(id: string | null) {
  return useQuery<Deal, ApiError>({
    queryKey: dealKeys.detail(id ?? ''),
    queryFn: () => fetchDeal(id!),
    enabled: Boolean(id),
    // Keep showing the previous deal while the next one loads (avoids a loading flash in the panel).
    placeholderData: keepPreviousData,
  });
}

export function useUpdateDeal() {
  const queryClient = useQueryClient();
  return useMutation<Deal, ApiError, { id: string; patch: DealPatch }>({
    mutationFn: ({ id, patch }) => updateDeal(id, patch),
    onSuccess: (updated) => {
      queryClient.setQueryData(dealKeys.detail(updated.id), updated);
      queryClient.invalidateQueries({ queryKey: dealKeys.lists() });
    },
  });
}
