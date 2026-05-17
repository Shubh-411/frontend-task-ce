function matchesNumeric(cellValue, filterStr) {
  const trimmed = filterStr.trim();
  const num = Number(cellValue);

  const rangeMatch = trimmed.match(/^(\d+(?:\.\d+)?)-(\d+(?:\.\d+)?)$/);
  if (rangeMatch) {
    const lo = parseFloat(rangeMatch[1]);
    const hi = parseFloat(rangeMatch[2]);
    return num >= lo && num <= hi;
  }

  const gtMatch = trimmed.match(/^>(\d+(?:\.\d+)?)$/);
  if (gtMatch) return num > parseFloat(gtMatch[1]);

  const ltMatch = trimmed.match(/^<(\d+(?:\.\d+)?)$/);
  if (ltMatch) return num < parseFloat(ltMatch[1]);

  const exact = parseFloat(trimmed);
  if (!isNaN(exact)) return num === exact;

  return true;
}

function matchesFilter(cellValue, filterValue, type) {
  if (!filterValue) return true;
  if (type === 'number') return matchesNumeric(cellValue, filterValue);
  return String(cellValue).toLowerCase().includes(filterValue.toLowerCase());
}

export function filterRows(rows, filters) {
  return rows.filter(row =>
    Object.entries(filters).every(([field, value]) => {
      if (!value) return true;
      return matchesFilter(row[field], value, typeof row[field]);
    })
  );
}
