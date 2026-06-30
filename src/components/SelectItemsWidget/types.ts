export type Item = {
  id: number;
  label: string;
};

export type FilterValue = 'all' | 'gt100' | 'gt2500' | 'gt10000';

export const FILTER_OPTIONS: { value: FilterValue; label: string }[] = [
  { value: 'all', label: 'No filter' },
  { value: 'gt100', label: '> 100' },
  { value: 'gt2500', label: '> 2500' },
  { value: 'gt10000', label: '> 10000' },
];

export const MAX_SELECTED_ITEMS = 3;
