import React from 'react';
import { useSelector } from 'react-redux';
import { selectIsEditing, selectIsDirty, selectRowEdits } from '../../store/selectors';
import TableRow from './TableRow';

const ConnectedTableRow = React.memo(function ConnectedTableRow({
  row,
  onEdit,
  onSave,
  onCancel,
  onUndo,
  onCellChange,
}) {
  const isEditing = useSelector(selectIsEditing(row.id));
  const isDirty = useSelector(selectIsDirty(row.id));
  const editValues = useSelector(selectRowEdits(row.id));

  return (
    <TableRow
      row={row}
      isEditing={isEditing}
      isDirty={isDirty}
      editValues={editValues}
      onEdit={onEdit}
      onSave={onSave}
      onCancel={onCancel}
      onUndo={onUndo}
      onCellChange={onCellChange}
    />
  );
});

export default ConnectedTableRow;
