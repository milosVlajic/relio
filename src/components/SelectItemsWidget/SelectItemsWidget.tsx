import { useMemo, useState } from 'react';
import Typography from '@mui/material/Typography';
import { ITEMS } from '../../data/items';
import { SelectedItemsList } from './SelectedItemsList';
import { SelectionPanel } from './SelectionPanel';
import { MAX_SELECTED_ITEMS, type FilterValue } from './types';
import {
  MainHeader,
  PageTitle,
  PrimaryButton,
  StatusText,
  WidgetRoot,
} from './SelectItemsWidget.styles';

const INITIAL_SELECTED_IDS = [5, 51];

function matchesFilter(id: number, filterValue: FilterValue): boolean {
  switch (filterValue) {
    case 'all':
      return true;
    case 'gt100':
      return id > 100;
    case 'gt2500':
      return id > 2500;
    case 'gt10000':
      return id > 10000;
  }
}

export function SelectItemsWidget() {
  const [savedSelectedIds, setSavedSelectedIds] =
    useState<number[]>(INITIAL_SELECTED_IDS);
  const [draftSelectedIds, setDraftSelectedIds] = useState<number[]>([]);
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterValue, setFilterValue] = useState<FilterValue>('all');

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return ITEMS.filter((item) => {
      const matchesSearch =
        query === '' || item.label.toLowerCase().includes(query);
      const matchesIdFilter = matchesFilter(item.id, filterValue);

      return matchesSearch && matchesIdFilter;
    });
  }, [searchQuery, filterValue]);

  const handleOpen = () => {
    setDraftSelectedIds([...savedSelectedIds]);
    setSearchQuery('');
    setFilterValue('all');
    setIsPanelOpen(true);
  };

  const handleSave = () => {
    setSavedSelectedIds([...draftSelectedIds]);
    setIsPanelOpen(false);
  };

  const handleCancel = () => {
    setIsPanelOpen(false);
  };

  const handleToggle = (id: number) => {
    setDraftSelectedIds((current) => {
      if (current.includes(id)) {
        return current.filter((selectedId) => selectedId !== id);
      }

      if (current.length >= MAX_SELECTED_ITEMS) {
        return current;
      }

      return [...current, id];
    });
  };

  const handleRemoveFromDraft = (id: number) => {
    setDraftSelectedIds((current) =>
      current.filter((selectedId) => selectedId !== id),
    );
  };

  const handleRemoveFromSaved = (id: number) => {
    setSavedSelectedIds((current) =>
      current.filter((selectedId) => selectedId !== id),
    );
  };

  return (
    <WidgetRoot>
      <MainHeader>
        <PageTitle>Select items</PageTitle>
      </MainHeader>

      <StatusText>
        <Typography variant="body1" component="p">
          You currently have {savedSelectedIds.length} selected items.
        </Typography>
      </StatusText>

      <SelectedItemsList
        selectedIds={savedSelectedIds}
        onRemove={handleRemoveFromSaved}
      />

      <PrimaryButton variant="contained" onClick={handleOpen}>
        Change my choice
      </PrimaryButton>

      {isPanelOpen && (
        <SelectionPanel
          items={filteredItems}
          searchQuery={searchQuery}
          filterValue={filterValue}
          onSearchChange={setSearchQuery}
          onFilterChange={setFilterValue}
          draftSelectedIds={draftSelectedIds}
          onToggle={handleToggle}
          onRemove={handleRemoveFromDraft}
          onSave={handleSave}
          onCancel={handleCancel}
        />
      )}
    </WidgetRoot>
  );
}
