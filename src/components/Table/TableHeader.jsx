import { useCallback } from 'react';
import { useSelector } from 'react-redux';
import TableHead from '@mui/material/TableHead';
import MuiTableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import TableSortLabel from '@mui/material/TableSortLabel';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { useAppDispatch } from '../../store/index';
import { selectSortConfig } from '../../store/selectors';
import { setSort } from '../../store/tableSlice';
import { COLUMN_DEFS, ACTIONS_WIDTH } from './columns';

function useSortHandlers() {
  const dispatch = useAppDispatch();
  const sortConfig = useSelector(selectSortConfig);

  const getSortDirection = useCallback((key) => {
    const entry = sortConfig.find(s => s.key === key);
    return entry ? entry.direction : null;
  }, [sortConfig]);

  const handleSort = useCallback((key) => {
    const current = sortConfig.find(s => s.key === key);
    let next;
    if (!current) next = 'asc';
    else if (current.direction === 'asc') next = 'desc';
    else next = null;
    dispatch(setSort({ key, direction: next }));
  }, [sortConfig, dispatch]);

  return { sortConfig, getSortDirection, handleSort };
}

export function TableHeaderPaginated() {
  const { getSortDirection, handleSort } = useSortHandlers();

  return (
    <TableHead>
      <MuiTableRow sx={{ bgcolor: 'custom.headerBg' }}>
        {COLUMN_DEFS.map(col => {
          const direction = getSortDirection(col.key);
          return (
            <TableCell
              key={col.key}
              sx={{
                fontWeight: 700,
                color: 'text.primary',
                borderColor: 'divider',
                bgcolor: 'custom.headerBg',
                width: col.width,
              }}
            >
              {col.sortable ? (
                <TableSortLabel
                  active={!!direction}
                  direction={direction || 'asc'}
                  onClick={() => handleSort(col.key)}
                >
                  {col.label}
                </TableSortLabel>
              ) : (
                col.label
              )}
            </TableCell>
          );
        })}
        <TableCell
          sx={{
            fontWeight: 700,
            color: 'text.primary',
            borderColor: 'divider',
            bgcolor: 'custom.headerBg',
            width: ACTIONS_WIDTH,
          }}
        >
          Actions
        </TableCell>
      </MuiTableRow>
    </TableHead>
  );
}

export function TableHeaderVirtual() {
  const { getSortDirection, handleSort } = useSortHandlers();

  return (
    <Box
      role="row"
      sx={{
        display: 'flex',
        alignItems: 'center',
        bgcolor: 'custom.headerBg',
        borderBottom: '2px solid',
        borderColor: 'divider',
        px: 1,
        py: 0.5,
        minHeight: 48,
      }}
    >
      {COLUMN_DEFS.map(col => {
        const direction = getSortDirection(col.key);
        return (
          <Box
            key={col.key}
            role="columnheader"
            sx={{ width: col.width, flexShrink: 0, px: 0.5 }}
          >
            {col.sortable ? (
              <TableSortLabel
                active={!!direction}
                direction={direction || 'asc'}
                onClick={() => handleSort(col.key)}
                sx={{ fontWeight: 700, color: 'text.primary' }}
              >
                <Typography variant="body2" sx={{ fontWeight: 700, color: 'text.primary' }}>
                  {col.label}
                </Typography>
              </TableSortLabel>
            ) : (
              <Typography variant="body2" sx={{ fontWeight: 700, color: 'text.primary' }}>
                {col.label}
              </Typography>
            )}
          </Box>
        );
      })}
      <Box role="columnheader" sx={{ width: ACTIONS_WIDTH, flexShrink: 0, px: 0.5 }}>
        <Typography variant="body2" sx={{ fontWeight: 700, color: 'text.primary' }}>
          Actions
        </Typography>
      </Box>
    </Box>
  );
}

export default TableHeaderPaginated;
