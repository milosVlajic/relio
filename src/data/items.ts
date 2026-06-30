import type { Item } from '../components/SelectItemsWidget/types';

export const ITEMS: Item[] = Array.from({ length: 15000 }, (_, index) => {
  const id = index + 1;
  return {
    id,
    label: `Element ${id}`,
  };
});

export const ITEMS_BY_ID = new Map(ITEMS.map((item) => [item.id, item]));
