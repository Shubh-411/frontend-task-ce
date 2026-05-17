import React from 'react';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import TableCell from '@mui/material/TableCell';
import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';
import UndoIcon from '@mui/icons-material/Undo';

const RowActions = React.memo(function RowActions({
  hasError,
  isDirty,
  onSave,
  onCancel,
  onUndo,
}) {
  return (
    <TableCell sx={{ borderColor: 'divider', whiteSpace: 'nowrap' }}>
      <Tooltip title="Save">
        <span>
          <IconButton
            size="small"
            color="primary"
            onClick={onSave}
            disabled={hasError}
            aria-label="Save row"
          >
            <CheckIcon fontSize="small" />
          </IconButton>
        </span>
      </Tooltip>

      <Tooltip title="Cancel">
        <IconButton
          size="small"
          onClick={onCancel}
          aria-label="Cancel edit"
        >
          <CloseIcon fontSize="small" />
        </IconButton>
      </Tooltip>

      {isDirty && (
        <Tooltip title="Undo saved changes">
          <IconButton
            size="small"
            onClick={onUndo}
            aria-label="Undo row"
          >
            <UndoIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      )}
    </TableCell>
  );
});

export default RowActions;
