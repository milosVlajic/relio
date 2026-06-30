import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import Typography from '@mui/material/Typography';
import { SelectedItemsList } from './SelectedItemsList';
import { VirtualizedItemsList } from './VirtualizedItemsList';
import { FILTER_OPTIONS, type FilterValue, type Item } from './types';
import {
  CancelButton,
  CloseButton,
  ControlsRow,
  EmptyListState,
  FilterControl,
  PanelActions,
  PanelContainer,
  PanelFooter,
  PanelHeader,
  PanelTitle,
  PrimaryButton,
  SearchField,
} from './SelectItemsWidget.styles';

type SelectionPanelProps = {
  items: Item[];
  searchQuery: string;
  filterValue: FilterValue;
  onSearchChange: (value: string) => void;
  onFilterChange: (value: FilterValue) => void;
  draftSelectedIds: number[];
  onToggle: (id: number) => void;
  onRemove: (id: number) => void;
  onSave: () => void;
  onCancel: () => void;
};

export function SelectionPanel({
  items,
  searchQuery,
  filterValue,
  onSearchChange,
  onFilterChange,
  draftSelectedIds,
  onToggle,
  onRemove,
  onSave,
  onCancel,
}: SelectionPanelProps) {
  return (
    <PanelContainer elevation={0}>
      <PanelHeader>
        <PanelTitle variant="subtitle1">Select items</PanelTitle>
        <CloseButton type="button" aria-label="Close panel" onClick={onCancel}>
          ×
        </CloseButton>
      </PanelHeader>

      <ControlsRow>
        <SearchField
          label="Search"
          size="small"
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
        />
        <FilterControl size="small">
          <InputLabel id="filter-label">Filter</InputLabel>
          <Select
            labelId="filter-label"
            label="Filter"
            value={filterValue}
            onChange={(event) =>
              onFilterChange(event.target.value as FilterValue)
            }
          >
            {FILTER_OPTIONS.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </Select>
        </FilterControl>
      </ControlsRow>

      {items.length === 0 ? (
        <EmptyListState>
          <Typography variant="body2">No items match your search or filter.</Typography>
        </EmptyListState>
      ) : (
        <VirtualizedItemsList
          items={items}
          draftSelectedIds={draftSelectedIds}
          onToggle={onToggle}
        />
      )}

      <PanelFooter>
        <SelectedItemsList
          selectedIds={draftSelectedIds}
          onRemove={onRemove}
          showLabel
        />
      </PanelFooter>

      <PanelActions>
        <PrimaryButton variant="contained" onClick={onSave}>
          Save
        </PrimaryButton>
        <CancelButton variant="contained" onClick={onCancel}>
          Cancel
        </CancelButton>
      </PanelActions>
    </PanelContainer>
  );
}
