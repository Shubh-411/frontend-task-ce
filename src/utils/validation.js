export const STATUS_OPTIONS = ['Active', 'Inactive', 'Pending'];

export function validate(field, value) {
  const v = value === undefined || value === null ? '' : String(value);
  switch (field) {
    case 'name':
      if (!v.trim()) return 'Required';
      if (v.length < 2) return 'Min 2 characters';
      if (v.length > 80) return 'Max 80 characters';
      return '';
    case 'email':
      if (!v.trim()) return 'Required';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return 'Invalid email';
      return '';
    case 'department':
      if (!v.trim()) return 'Required';
      if (v.length < 2) return 'Min 2 characters';
      return '';
    case 'salary': {
      const n = Number(value);
      if (value === '' || value === null || value === undefined) return 'Required';
      if (!isFinite(n)) return 'Must be a number';
      if (n <= 0) return 'Must be > 0';
      return '';
    }
    case 'quantity': {
      const n = Number(value);
      if (value === '' || value === null || value === undefined) return 'Required';
      if (!Number.isInteger(n)) return 'Must be an integer';
      if (n < 0) return 'Must be >= 0';
      return '';
    }
    case 'status':
      if (!STATUS_OPTIONS.includes(value)) return 'Required';
      return '';
    default:
      return '';
  }
}
