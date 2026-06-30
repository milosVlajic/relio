import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import FormControl from '@mui/material/FormControl';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';

export const WidgetRoot = styled(Box)({
  padding: '32px 24px',
  textAlign: 'left',
});

export const MainHeader = styled(Box)({
  marginBottom: 16,
});

export const PageTitle = styled('h1')({
  fontWeight: 700,
  fontSize: '2.125rem',
  lineHeight: 1.235,
  margin: 0,
  color: '#001f3f',
});

export const PanelTitle = styled(Typography)({
  fontWeight: 600,
});

export const StatusText = styled(Box)({
  marginBottom: 16,
});

export const ChipsRow = styled(Box)({
  display: 'flex',
  flexWrap: 'wrap',
  gap: 8,
  marginBottom: 24,
});

export const SelectedChip = styled(Chip)({
  backgroundColor: '#001f3f',
  color: '#fff',
  borderRadius: 4,
  '& .MuiChip-deleteIcon': {
    color: '#fff',
    opacity: 0.9,
    '&:hover': {
      color: '#fff',
      opacity: 1,
    },
  },
});

export const PrimaryButton = styled(Button)({
  backgroundColor: '#001f3f',
  color: '#fff',
  textTransform: 'none',
  padding: '8px 16px',
  '&:hover': {
    backgroundColor: '#002a54',
  },
});

export const CancelButton = styled(Button)({
  backgroundColor: '#e57373',
  color: '#fff',
  textTransform: 'none',
  padding: '8px 16px',
  '&:hover': {
    backgroundColor: '#ef5350',
  },
});

export const PanelContainer = styled(Paper)({
  marginTop: 24,
  border: '1px solid #ccc',
  borderRadius: 0,
  overflow: 'hidden',
});

export const PanelHeader = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '8px 12px',
  backgroundColor: '#f5f5f5',
  borderBottom: '1px solid #ccc',
});

export const CloseButton = styled('button')({
  background: 'none',
  border: 'none',
  cursor: 'pointer',
  fontSize: 18,
  lineHeight: 1,
  padding: '4px 8px',
  color: '#333',
});

export const ControlsRow = styled(Box)({
  display: 'flex',
  flexWrap: 'wrap',
  gap: 16,
  padding: '12px',
  borderBottom: '1px solid #ccc',
  alignItems: 'flex-end',
});

export const SearchField = styled(TextField)({
  flex: '1 1 200px',
  minWidth: 200,
});

export const FilterControl = styled(FormControl)({
  flex: '0 0 160px',
  minWidth: 160,
});

export const EmptyListState = styled(Box)({
  height: 300,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  borderBottom: '1px solid #ccc',
  color: '#666',
});

export const ScrollableList = styled(Box)({
  height: 300,
  overflowY: 'auto',
  borderBottom: '1px solid #ccc',
});

export const ItemRow = styled(Box, {
  shouldForwardProp: (prop) => prop !== 'selected',
})<{ selected?: boolean }>(({ selected }) => ({
  display: 'flex',
  alignItems: 'center',
  boxSizing: 'border-box',
  height: 36,
  padding: '0 12px',
  backgroundColor: selected ? '#f0f7ff' : 'transparent',
}));

export const VirtualSpacer = styled(Box)({
  flexShrink: 0,
});

export const PanelFooter = styled(Box)({
  padding: '12px',
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: 8,
  borderBottom: '1px solid #ccc',
});

export const PanelActions = styled(Box)({
  display: 'flex',
  gap: 8,
  padding: '12px',
});
