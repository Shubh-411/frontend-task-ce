import React from 'react';
import Chip from '@mui/material/Chip';

const STATUS_COLOR = {
  Active: 'success',
  Inactive: 'default',
  Pending: 'warning',
};

const StatusBadge = React.memo(function StatusBadge({ status }) {
  return (
    <Chip
      label={status}
      size="small"
      color={STATUS_COLOR[status] ?? 'default'}
    />
  );
});

export default StatusBadge;
