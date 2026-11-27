export const formatUsdM = (value: number) =>
  value >= 1000 ? `$${(value / 1000).toFixed(1)}B` : `$${value.toLocaleString('en-US')}M`;

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });
