import Checkbox from '@mui/material/Checkbox';
import Typography from '@mui/material/Typography';
import type { Item } from './types';
import { ItemRow } from './SelectItemsWidget.styles';

type ItemCheckboxRowProps = {
  item: Item;
  checked: boolean;
  disabled: boolean;
  onToggle: (id: number) => void;
};

export function ItemCheckboxRow({
  item,
  checked,
  disabled,
  onToggle,
}: ItemCheckboxRowProps) {
  return (
    <ItemRow selected={checked}>
      <Checkbox
        checked={checked}
        disabled={disabled}
        onChange={() => onToggle(item.id)}
        size="small"
      />
      <Typography variant="body2">{item.label}</Typography>
    </ItemRow>
  );
}
