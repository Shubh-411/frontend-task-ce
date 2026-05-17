import { memo, useState, useCallback, useEffect, useMemo } from 'react';
import { List } from 'react-window';
import { useSelector } from 'react-redux';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';
import UndoIcon from '@mui/icons-material/Undo';
import StatusBadge from '../UI/StatusBadge';
import { COLUMN_DEFS, ACTIONS_WIDTH } from './columns';
import { selectIsEditing, selectIsDirty, selectRowEdits } from '../../store/selectors';
import { validate, STATUS_OPTIONS } from '../../utils/validation';

function VirtualCell({ col, row, isEditing, editValues, onCellChange, onValidationChange }) {
  const value = row[col.key];
  const editValue = editValues ? editValues[col.key] : undefined;
  const [touched, setTouched] = useState(false);
  const errorMsg = isEditing ? validate(col.key, editValue ?? value) : '';

  const handleChange = useCallback((e) => {
    const raw = e.target.value;
    const parsed = col.key === 'salary' || col.key === 'quantity'
      ? raw === '' ? '' : Number(raw)
      : raw;
    const err = validate(col.key, parsed);
    onCellChange(col.key, parsed);
    onValidationChange(col.key, err);
  }, [col.key, onCellChange, onValidationChange]);

  const handleBlur = useCallback(() => {
    setTouched(true);
    onValidationChange(col.key, validate(col.key, editValue ?? value));
  }, [col.key, editValue, value, onValidationChange]);

  if (!isEditing) {
    return col.key === 'status'
      ? <StatusBadge status={value} />
      : <Typography variant="body2" noWrap sx={{ color: 'text.primary' }}>{value}</Typography>;
  }

  if (col.key === 'status') {
    return (
      <FormControl size="small" error={touched && !!errorMsg} sx={{ minWidth: 100 }}>
        <Select
          value={editValue ?? value}
          onChange={handleChange}
          onBlur={handleBlur}
          size="small"
          inputprops={{ 'aria-label': `Edit status for ${row.name}` }}
        >
          {STATUS_OPTIONS.map(opt => <MenuItem key={opt} value={opt}>{opt}</MenuItem>)}
        </Select>
        {touched && errorMsg && <FormHelperText>{errorMsg}</FormHelperText>}
      </FormControl>
    );
  }

  const isNumeric = col.key === 'salary' || col.key === 'quantity';
  return (
    <TextField
      size="small"
      type={isNumeric ? 'number' : 'text'}
      value={editValue ?? value}
      onChange={handleChange}
      onBlur={handleBlur}
      error={touched && !!errorMsg}
      helperText={touched ? errorMsg : ''}
      inputprops={{ 'aria-label': `Edit ${col.key} for ${row.name}` }}
      sx={{ width: '100%' }}
    />
  );
}

const VirtualRow = memo(function VirtualRow({ index, style, rows, handlers }) {
  const row = rows[index];
  const { onEdit, onSave, onCancel, onUndo, onCellChange } = handlers;

  const isEditing = useSelector(selectIsEditing(row.id));
  const isDirty = useSelector(selectIsDirty(row.id));
  const editValues = useSelector(selectRowEdits(row.id));
  const [errors, setErrors] = useState({});

  const handleValidationChange = useCallback((field, errorMsg) => {
    setErrors(prev => {
      if (prev[field] === errorMsg) return prev;
      return { ...prev, [field]: errorMsg };
    });
  }, []);

  const handleCellChange = useCallback((field, value) => {
    onCellChange(row.id, field, value);
  }, [row.id, onCellChange]);

  const hasError = Object.values(errors).some(Boolean);

  const handleClick = useCallback(() => {
    if (!isEditing) onEdit(row.id);
  }, [isEditing, row.id, onEdit]);

  const handleKeyDown = useCallback((e) => {
    if (!isEditing && e.key === 'Enter') onEdit(row.id);
    if (isEditing && e.key === 'Escape') onCancel(row.id);
  }, [isEditing, row.id, onEdit, onCancel]);

  return (
    <div style={style}>
      <Box
        role="row"
        tabIndex={0}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        sx={{
          display: 'flex',
          alignItems: 'center',
          height: '100%',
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
          borderBottom: '1px solid',
          borderColor: 'divider',
          cursor: isEditing ? 'default' : 'pointer',
          outline: 'none',
          px: 1,
          boxSizing: 'border-box',
        }}
      >
        {COLUMN_DEFS.map(col => (
          <Box
            key={col.key}
            role="cell"
            sx={{
              width: col.width,
              flexShrink: 0,
              overflow: 'hidden',
              px: 0.5,
            }}
          >
            <VirtualCell
              col={col}
              row={row}
              isEditing={isEditing}
              editValues={editValues}
              onCellChange={handleCellChange}
              onValidationChange={handleValidationChange}
            />
          </Box>
        ))}

        <Box sx={{ width: ACTIONS_WIDTH, flexShrink: 0, display: 'flex', justifyContent: 'flex-end' }}>
          {isEditing && (
            <>
              <Tooltip title="Save">
                <span>
                  <IconButton size="small" color="primary" onClick={() => onSave(row.id)} disabled={hasError} aria-label="Save row">
                    <CheckIcon fontSize="small" />
                  </IconButton>
                </span>
              </Tooltip>
              <Tooltip title="Cancel">
                <IconButton size="small" onClick={() => onCancel(row.id)} aria-label="Cancel edit">
                  <CloseIcon fontSize="small" />
                </IconButton>
              </Tooltip>
            </>
          )}
          {isDirty && (
            <Tooltip title="Undo saved changes">
              <IconButton size="small" onClick={() => onUndo(row.id)} aria-label="Undo row">
                <UndoIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          )}
        </Box>
      </Box>
    </div>
  );
});

function VirtualTableBody({ rows, handlers }) {
  const [listHeight, setListHeight] = useState(window.innerHeight - 300);

  useEffect(() => {
    const updateHeight = () => setListHeight(window.innerHeight - 300);
    window.addEventListener('resize', updateHeight);
    return () => window.removeEventListener('resize', updateHeight);
  }, []);

  const rowProps = useMemo(() => ({ rows, handlers }), [rows, handlers]);

  return (
    <List
      rowCount={rows.length}
      rowHeight={56}
      rowComponent={VirtualRow}
      rowProps={rowProps}
      style={{ height: listHeight, width: '100%' }}
    />
  );
}

export default VirtualTableBody;
