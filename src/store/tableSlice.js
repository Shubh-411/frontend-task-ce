import { createSlice } from '@reduxjs/toolkit';

const MAX_SORT_KEYS = 3;

const initialState = {
  rows: [],
  edits: {},
  snapshots: {},
  dirtyRows: [],
  filters: {
    name: '',
    email: '',
    department: '',
    salary: '',
    quantity: '',
    status: '',
  },
  sortConfig: [],
  page: 0,
  pageSize: 50,
  useVirtualScroll: true,
  showOnlyDirty: false,
};

const tableSlice = createSlice({
  name: 'table',
  initialState,
  reducers: {
    setRows(state, action) {
      state.rows = action.payload;
    },

    startEdit(state, action) {
      const { rowId } = action.payload;
      const row = state.rows.find(r => r.id === rowId);
      if (!row) return;
      state.edits[rowId] = { ...row };
      state.snapshots[rowId] = { ...row };
    },

    updateCell(state, action) {
      const { rowId, field, value } = action.payload;
      if (!state.edits[rowId]) return;
      state.edits[rowId][field] = value;
    },

    saveRow(state, action) {
      const { rowId } = action.payload;
      const edit = state.edits[rowId];
      if (!edit) return;
      const idx = state.rows.findIndex(r => r.id === rowId);
      if (idx !== -1) state.rows[idx] = { ...edit };
      delete state.edits[rowId];
      // Keep snapshot so undoRow can still restore the original value
      if (!state.dirtyRows.includes(rowId)) {
        state.dirtyRows.push(rowId);
      }
    },

    cancelEdit(state, action) {
      const { rowId } = action.payload;
      delete state.edits[rowId];
      delete state.snapshots[rowId];
    },

    undoRow(state, action) {
      const { rowId } = action.payload;
      const snapshot = state.snapshots[rowId];
      if (!snapshot) return;
      const idx = state.rows.findIndex(r => r.id === rowId);
      if (idx !== -1) state.rows[idx] = { ...snapshot };
      delete state.edits[rowId];
      delete state.snapshots[rowId];
      state.dirtyRows = state.dirtyRows.filter(id => id !== rowId);
    },

    setFilter(state, action) {
      const { field, value } = action.payload;
      state.filters[field] = value;
      state.page = 0;
    },

    clearFilters(state) {
      Object.keys(state.filters).forEach(k => { state.filters[k] = ''; });
      state.page = 0;
    },

    setSort(state, action) {
      const { key, direction } = action.payload;
      if (!direction) {
        state.sortConfig = state.sortConfig.filter(s => s.key !== key);
        return;
      }
      const existing = state.sortConfig.findIndex(s => s.key === key);
      if (existing !== -1) {
        state.sortConfig[existing].direction = direction;
      } else if (state.sortConfig.length < MAX_SORT_KEYS) {
        state.sortConfig.push({ key, direction });
      }
    },

    clearSort(state) {
      state.sortConfig = [];
    },

    setPage(state, action) {
      state.page = action.payload;
    },

    setPageSize(state, action) {
      state.pageSize = action.payload;
      state.page = 0;
    },

    toggleScrollMode(state) {
      state.useVirtualScroll = !state.useVirtualScroll;
      state.page = 0;
    },

    toggleShowOnlyDirty(state) {
      state.showOnlyDirty = !state.showOnlyDirty;
      state.page = 0;
    },
  },
});

export const {
  setRows,
  startEdit,
  updateCell,
  saveRow,
  cancelEdit,
  undoRow,
  setFilter,
  clearFilters,
  setSort,
  clearSort,
  setPage,
  setPageSize,
  toggleScrollMode,
  toggleShowOnlyDirty,
} = tableSlice.actions;

export default tableSlice.reducer;
