import { useState, useCallback } from 'react';
import { useSelector } from 'react-redux';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Box from '@mui/material/Box';
import Collapse from '@mui/material/Collapse';
import Switch from '@mui/material/Switch';
import FormControlLabel from '@mui/material/FormControlLabel';
import FilterListIcon from '@mui/icons-material/FilterList';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import { useAppDispatch } from '../../store/index';
import {
  selectFilters,
  selectUseVirtualScroll,
  selectSortedRows,
  selectDirtyRows,
  selectShowOnlyDirty,
} from '../../store/selectors';
import { setFilter, clearFilters, toggleScrollMode, toggleShowOnlyDirty } from '../../store/tableSlice';
import { exportCSV } from '../../utils/exportCSV';
import { COLUMN_DEFS } from './columns';

const EXPORT_COLUMNS = [
  { key: 'id', label: 'ID' },
  ...COLUMN_DEFS.map(c => ({ key: c.key, label: c.label })),
];

function TableToolbar() {
  const dispatch = useAppDispatch();
  const filters = useSelector(selectFilters);
  const useVirtualScroll = useSelector(selectUseVirtualScroll);
  const sortedRows = useSelector(selectSortedRows);
  const dirtyRows = useSelector(selectDirtyRows);
  const showOnlyDirty = useSelector(selectShowOnlyDirty);

  const [filtersOpen, setFiltersOpen] = useState(false);

  const handleToggleShowOnlyDirty = useCallback(() => {
    dispatch(toggleShowOnlyDirty());
  }, [dispatch]);

  const allEmpty = Object.values(filters).every(v => !v);

  const handleFilterChange = useCallback((field, value) => {
    dispatch(setFilter({ field, value }));
  }, [dispatch]);

  const handleClearFilters = useCallback(() => {
    dispatch(clearFilters());
  }, [dispatch]);

  const handleToggleMode = useCallback(() => {
    dispatch(toggleScrollMode());
  }, [dispatch]);

  const handleExport = useCallback(() => {
    exportCSV(sortedRows, EXPORT_COLUMNS);
  }, [sortedRows]);

  return (
    <Box sx={{ borderBottom: '1px solid', borderColor: 'divider' }}>
      <Toolbar sx={{ gap: 1, flexWrap: 'wrap', py: 1 }}>
        <Typography variant="h6" sx={{ color: 'text.primary', fontWeight: 700, mr: 2 }}>
          Data Table
        </Typography>

        {dirtyRows.length > 0 && (
          <Chip
            size="small"
            label={`${dirtyRows.length} ${dirtyRows.length === 1 ? 'row' : 'rows'} modified`}
            onClick={handleToggleShowOnlyDirty}
            color={showOnlyDirty ? 'warning' : 'default'}
            variant={showOnlyDirty ? 'filled' : 'outlined'}
            sx={{ cursor: 'pointer', fontWeight: showOnlyDirty ? 700 : 400 }}
          />
        )}

        <TextField
          size="small"
          placeholder="Search by name…"
          value={filters.name}
          onChange={e => handleFilterChange('name', e.target.value)}
          sx={{ width: 200 }}
          inputprops={{ 'aria-label': 'Search by name' }}
        />

        <Button
          variant="outlined"
          size="small"
          startIcon={<FilterListIcon />}
          onClick={() => setFiltersOpen(o => !o)}
          sx={{ color: 'primary.main', borderColor: 'primary.main' }}
        >
          Filters
        </Button>

        <Button
          variant="outlined"
          size="small"
          onClick={handleClearFilters}
          disabled={allEmpty}
          sx={{ color: 'primary.main', borderColor: 'primary.main' }}
        >
          Clear
        </Button>

        <Button
          variant="outlined"
          size="small"
          startIcon={<FileDownloadIcon />}
          onClick={handleExport}
          sx={{ color: 'primary.main', borderColor: 'primary.main' }}
        >
          Export CSV
        </Button>

        <Box sx={{ ml: 'auto' }}>
          <FormControlLabel
            control={
              <Switch
                checked={useVirtualScroll}
                onChange={handleToggleMode}
                color="primary"
              />
            }
            label={
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                Virtual scroll
              </Typography>
            }
          />
        </Box>
      </Toolbar>

      <Collapse in={filtersOpen}>
        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 1,
            px: 2,
            pb: 2,
            borderTop: '1px solid',
            borderColor: 'divider',
            pt: 1,
          }}
        >
          {COLUMN_DEFS.filter(c => c.key !== 'name').map(col => (
            <TextField
              key={col.key}
              size="small"
              label={col.label}
              placeholder={
                col.key === 'salary' || col.key === 'quantity'
                  ? 'e.g. >500 or 100-200'
                  : `Filter ${col.label}`
              }
              value={filters[col.key]}
              onChange={e => handleFilterChange(col.key, e.target.value)}
              sx={{ width: 180 }}
              inputprops={{ 'aria-label': `Filter by ${col.label}` }}
            />
          ))}
        </Box>
      </Collapse>
    </Box>
  );
}

export default TableToolbar;
