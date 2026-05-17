import { createSelector } from '@reduxjs/toolkit';
import { filterRows } from '../utils/filterUtils';
import { sortRows } from '../utils/sortUtils';

export const selectAllRows = state => state.table.rows;
export const selectFilters = state => state.table.filters;
export const selectSortConfig = state => state.table.sortConfig;
export const selectPage = state => state.table.page;
export const selectPageSize = state => state.table.pageSize;
export const selectUseVirtualScroll = state => state.table.useVirtualScroll;
export const selectEdits = state => state.table.edits;
export const selectDirtyRows = state => state.table.dirtyRows;
export const selectSnapshots = state => state.table.snapshots;
export const selectShowOnlyDirty = state => state.table.showOnlyDirty;

export const selectFilteredRows = createSelector(
  selectAllRows,
  selectFilters,
  selectShowOnlyDirty,
  selectDirtyRows,
  (rows, filters, showOnlyDirty, dirtyRows) => {
    const filtered = filterRows(rows, filters);
    if (!showOnlyDirty) return filtered;
    const dirtySet = new Set(dirtyRows);
    return filtered.filter(row => dirtySet.has(row.id));
  },
);

export const selectSortedRows = createSelector(
  selectFilteredRows,
  selectSortConfig,
  sortRows,
);

export const selectVisibleRows = createSelector(
  selectSortedRows,
  selectPage,
  selectPageSize,
  selectUseVirtualScroll,
  (rows, page, pageSize, useVirtualScroll) => {
    if (useVirtualScroll) return rows;
    const start = page * pageSize;
    return rows.slice(start, start + pageSize);
  },
);

export const selectTotalCount = createSelector(
  selectFilteredRows,
  rows => rows.length,
);

export const selectIsEditing = rowId => state => rowId in state.table.edits;
export const selectIsDirty = rowId => state => state.table.dirtyRows.includes(rowId);
export const selectRowEdits = rowId => state => state.table.edits[rowId];

export const selectRowsLoaded = createSelector(selectAllRows, rows => rows.length > 0);
