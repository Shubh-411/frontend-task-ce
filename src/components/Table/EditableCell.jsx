import { useState, useCallback } from 'react';
import TableCell from '@mui/material/TableCell';
import TextField from '@mui/material/TextField';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import { memo } from 'react';
import StatusBadge from '../UI/StatusBadge';
import { validate, STATUS_OPTIONS } from '../../utils/validation';

const EditableCell = memo(function EditableCell({
  field,
  value,
  editValue,
  isEditing,
  rowName,
  onChange,
  onValidationChange,
}) {
  const [touched, setTouched] = useState(false);
  const errorMsg = isEditing ? validate(field, editValue) : '';

  const handleChange = useCallback((e) => {
    const raw = e.target.value;
    const parsed =
      field === 'salary' || field === 'quantity'
        ? raw === '' ? '' : Number(raw)
        : raw;
    const err = validate(field, parsed);
    onChange(field, parsed);
    onValidationChange(field, err);
  }, [field, onChange, onValidationChange]);

  const handleBlur = useCallback(() => {
    setTouched(true);
    const err = validate(field, editValue);
    onValidationChange(field, err);
  }, [field, editValue, onValidationChange]);

  if (!isEditing) {
    return (
      <TableCell sx={{ color: 'text.primary', borderColor: 'divider' }}>
        {field === 'status' ? <StatusBadge status={value} /> : value}
      </TableCell>
    );
  }

  if (field === 'status') {
    return (
      <TableCell sx={{ borderColor: 'divider' }}>
        <FormControl size="small" error={touched && !!errorMsg}>
          <Select
            value={editValue ?? value}
            onChange={handleChange}
            onBlur={handleBlur}
            size="small"
            inputprops={{ 'aria-label': `Edit status for ${rowName}` }}
          >
            {STATUS_OPTIONS.map(opt => (
              <MenuItem key={opt} value={opt}>{opt}</MenuItem>
            ))}
          </Select>
          {touched && errorMsg && <FormHelperText>{errorMsg}</FormHelperText>}
        </FormControl>
      </TableCell>
    );
  }

  const isNumeric = field === 'salary' || field === 'quantity';

  return (
    <TableCell sx={{ borderColor: 'divider' }}>
      <TextField
        size="small"
        type={isNumeric ? 'number' : 'text'}
        value={editValue ?? value}
        onChange={handleChange}
        onBlur={handleBlur}
        error={touched && !!errorMsg}
        helperText={touched ? errorMsg : ''}
        inputprops={{ 'aria-label': `Edit ${field} for ${rowName}` }}
        sx={{ minWidth: 120 }}
      />
    </TableCell>
  );
});

export default EditableCell;
