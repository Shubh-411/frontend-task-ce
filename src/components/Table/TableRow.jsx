import React, { useState, useCallback } from 'react';
import MuiTableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import EditableCell from './EditableCell';
import RowActions from './RowActions';

const COLUMNS = [
  { key: 'name', label: 'Name' },
  { key: 'email', label: 'Email' },
  { key: 'department', label: 'Department' },
  { key: 'salary', label: 'Salary' },
  { key: 'quantity', label: 'Quantity' },
  { key: 'status', label: 'Status' },
];

const TableRow = React.memo(function TableRow({
  row,
  isEditing,
  isDirty,
  editValues,
  onEdit,
  onSave,
  onCancel,
  onUndo,
  onCellChange,
}) {
  const [errors, setErrors] = useState({});

  const handleValidationChange = useCallback((field, errorMsg) => {
    setErrors(prev => {
      if (prev[field] === errorMsg) return prev;
      return { ...prev, [field]: errorMsg };
    });
  }, []);

  const hasError = Object.values(errors).some(Boolean);

  const handleKeyDown = useCallback((e) => {
    if (!isEditing && e.key === 'Enter') {
      onEdit(row.id);
    }
    if (isEditing && e.key === 'Escape') {
      onCancel(row.id);
    }
  }, [isEditing, row.id, onEdit, onCancel]);

  const handleRowClick = useCallback(() => {
    if (!isEditing) onEdit(row.id);
  }, [isEditing, row.id, onEdit]);

  const handleSave = useCallback(() => onSave(row.id), [row.id, onSave]);
  const handleCancel = useCallback(() => onCancel(row.id), [row.id, onCancel]);
  const handleUndo = useCallback(() => onUndo(row.id), [row.id, onUndo]);

  return (
    <MuiTableRow
      tabIndex={0}
      onClick={handleRowClick}
      onKeyDown={handleKeyDown}
      sx={{
        bgcolor: isEditing
          ? 'action.selected'
          : isDirty
            ? 'custom.dirtyBg'
            : 'background.paper',
        '&:hover': {
          bgcolor: isEditing
            ? 'action.selected'
            : isDirty
              ? 'custom.dirtyHover'
              : 'action.hover',
        },
        cursor: isEditing ? 'default' : 'pointer',
        outline: 'none',
        borderBottom: '1px solid',
        borderColor: 'divider',
      }}
    >
      {COLUMNS.map(col => (
        <EditableCell
          key={col.key}
          field={col.key}
          value={row[col.key]}
          editValue={editValues ? editValues[col.key] : undefined}
          isEditing={isEditing}
          rowName={row.name}
          onChange={onCellChange}
          onValidationChange={handleValidationChange}
        />
      ))}

      {isEditing ? (
        <RowActions
          hasError={hasError}
          isDirty={isDirty}
          onSave={handleSave}
          onCancel={handleCancel}
          onUndo={handleUndo}
        />
      ) : isDirty ? (
        <RowActions
          hasError={false}
          isDirty={true}
          onSave={handleSave}
          onCancel={handleCancel}
          onUndo={handleUndo}
        />
      ) : (
        <TableCell sx={{ borderColor: 'divider' }} />
      )}
    </MuiTableRow>
  );
});

export { COLUMNS };
export default TableRow;
