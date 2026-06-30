import { useMemo, useState } from 'react';
import { ItemCheckboxRow } from './ItemCheckboxRow';
import { MAX_SELECTED_ITEMS, type Item } from './types';
import { ScrollableList, VirtualSpacer } from './SelectItemsWidget.styles';

const ROW_HEIGHT = 36;
const CONTAINER_HEIGHT = 300;
const OVERSCAN = 5;

type VirtualizedItemsListProps = {
  items: Item[];
  draftSelectedIds: number[];
  onToggle: (id: number) => void;
};

function getListKey(items: Item[]): string {
  if (items.length === 0) {
    return 'empty';
  }

  return `${items.length}-${items[0].id}-${items[items.length - 1].id}`;
}

function VirtualizedListBody({
  items,
  draftSelectedIds,
  onToggle,
}: VirtualizedItemsListProps) {
  const [scrollTop, setScrollTop] = useState(0);
  const isMaxSelected = draftSelectedIds.length >= MAX_SELECTED_ITEMS;

  const { visibleItems, topSpacerHeight, bottomSpacerHeight } = useMemo(() => {
    const startIndex = Math.max(
      0,
      Math.floor(scrollTop / ROW_HEIGHT) - OVERSCAN,
    );
    const endIndex = Math.min(
      items.length,
      Math.ceil((scrollTop + CONTAINER_HEIGHT) / ROW_HEIGHT) + OVERSCAN,
    );
    const visibleItems = items.slice(startIndex, endIndex);
    const topSpacerHeight = startIndex * ROW_HEIGHT;
    const bottomSpacerHeight = (items.length - endIndex) * ROW_HEIGHT;

    return {
      startIndex,
      endIndex,
      visibleItems,
      topSpacerHeight,
      bottomSpacerHeight,
    };
  }, [scrollTop, items]);

  return (
    <ScrollableList
      onScroll={(event) => setScrollTop(event.currentTarget.scrollTop)}
    >
      <VirtualSpacer style={{ height: topSpacerHeight }} />
      {visibleItems.map((item) => {
        const isChecked = draftSelectedIds.includes(item.id);
        const isDisabled = isMaxSelected && !isChecked;

        return (
          <ItemCheckboxRow
            key={item.id}
            item={item}
            checked={isChecked}
            disabled={isDisabled}
            onToggle={onToggle}
          />
        );
      })}
      <VirtualSpacer style={{ height: bottomSpacerHeight }} />
    </ScrollableList>
  );
}

export function VirtualizedItemsList(props: VirtualizedItemsListProps) {
  return <VirtualizedListBody key={getListKey(props.items)} {...props} />;
}
