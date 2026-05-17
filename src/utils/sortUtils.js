export function sortRows(rows, sortConfig) {
  if (!sortConfig.length) return rows;
  return [...rows].sort((a, b) => {
    for (const { key, direction } of sortConfig) {
      const dir = direction === 'asc' ? 1 : -1;
      if (a[key] < b[key]) return -1 * dir;
      if (a[key] > b[key]) return 1 * dir;
    }
    return 0;
  });
}
