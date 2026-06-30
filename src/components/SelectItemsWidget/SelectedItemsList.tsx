import Typography from '@mui/material/Typography';
import { ITEMS_BY_ID } from '../../data/items';
import { ChipsRow, SelectedChip } from './SelectItemsWidget.styles';

type SelectedItemsListProps = {
  selectedIds: number[];
  onRemove?: (id: number) => void;
  showLabel?: boolean;
};

export function SelectedItemsList({
  selectedIds,
  onRemove,
  showLabel = false,
}: SelectedItemsListProps) {
  return (
    <>
      {showLabel && (
        <Typography component="span" variant="body2">
          Current selected items:
        </Typography>
      )}
      <ChipsRow>
        {selectedIds.map((id) => {
          const item = ITEMS_BY_ID.get(id);
          if (!item) {
            return null;
          }

          return (
            <SelectedChip
              key={id}
              label={item.label}
              onDelete={onRemove ? () => onRemove(id) : undefined}
            />
          );
        })}
      </ChipsRow>
    </>
  );
}
