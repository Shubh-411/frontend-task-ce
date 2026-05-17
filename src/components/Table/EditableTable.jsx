import { useEffect, useCallback, useMemo } from 'react';
import { useSelector } from 'react-redux';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableContainer from '@mui/material/TableContainer';
import LinearProgress from '@mui/material/LinearProgress';
import { useAppDispatch } from '../../store/index';
import {
  selectUseVirtualScroll,
  selectRowsLoaded,
} from '../../store/selectors';
import {
  setRows,
  startEdit,
  updateCell,
  saveRow,
  cancelEdit,
  undoRow,
} from '../../store/tableSlice';
import { generateData } from '../../utils/generateData';
import { useDerivedRows } from '../../hooks/useDerivedRows';
import { useUnsavedGuard } from '../../hooks/useUnsavedGuard';
import TableToolbar from './TableToolbar';
import { TableHeaderPaginated, TableHeaderVirtual } from './TableHeader';
import VirtualTableBody from './VirtualTableBody';
import PaginationBar from './PaginationBar';
import ConnectedTableRow from './ConnectedTableRow';
import UnsavedDialog from '../UI/UnsavedDialog';

function EditableTable() {
  const dispatch = useAppDispatch();
  const useVirtualScroll = useSelector(selectUseVirtualScroll);
  const rowsLoaded = useSelector(selectRowsLoaded);
  const { visibleRows } = useDerivedRows();
  const { dialogOpen, handleProceed, handleStay } = useUnsavedGuard();

  useEffect(() => {
    dispatch(setRows(generateData(10000)));
  }, [dispatch]);

  const handleEdit = useCallback((rowId) => {
    dispatch(startEdit({ rowId }));
  }, [dispatch]);

  const handleSave = useCallback((rowId) => {
    dispatch(saveRow({ rowId }));
  }, [dispatch]);

  const handleCancel = useCallback((rowId) => {
    dispatch(cancelEdit({ rowId }));
  }, [dispatch]);

  const handleUndo = useCallback((rowId) => {
    dispatch(undoRow({ rowId }));
  }, [dispatch]);

  const handleCellChange = useCallback((rowId, field, value) => {
    dispatch(updateCell({ rowId, field, value }));
  }, [dispatch]);

  const handlers = useMemo(() => ({
    onEdit: handleEdit,
    onSave: handleSave,
    onCancel: handleCancel,
    onUndo: handleUndo,
    onCellChange: handleCellChange,
  }), [handleEdit, handleSave, handleCancel, handleUndo, handleCellChange]);

  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '100vh', p: 2 }}>
      <Paper
        elevation={2}
        sx={{
          borderRadius: 2,
          overflow: 'hidden',
          border: '1px solid',
          borderColor: 'divider',
        }}
      >
        <TableToolbar />

        {!rowsLoaded && <LinearProgress color="primary" />}

        {useVirtualScroll ? (
          <Box role="table" aria-label="editable data table">
            <TableHeaderVirtual />
            <VirtualTableBody rows={visibleRows} handlers={handlers} />
          </Box>
        ) : (
          <>
            <TableContainer>
              <Table
                aria-label="editable data table"
                sx={{ tableLayout: 'fixed' }}
              >
                <TableHeaderPaginated />
                <TableBody>
                  {visibleRows.map(row => (
                    <ConnectedTableRow
                      key={row.id}
                      row={row}
                      onEdit={handleEdit}
                      onSave={handleSave}
                      onCancel={handleCancel}
                      onUndo={handleUndo}
                      onCellChange={handleCellChange}
                    />
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
            <PaginationBar />
          </>
        )}
      </Paper>

      <UnsavedDialog
        open={dialogOpen}
        onProceed={handleProceed}
        onStay={handleStay}
      />
    </Box>
  );
}

export default EditableTable;
