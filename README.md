# Advanced Editable Data Table

A production-grade editable data table built with React, Redux Toolkit, and Material UI.
Handles 10,000+ rows with virtual scrolling and full inline editing support.

---

## Setup instructions

### Prerequisites
- Node.js >= 18.0.0
- npm >= 9.0.0

### Install

```
npm install
```

### Run (development)

```
npm run dev
```

Opens at http://localhost:5173

### Build (production)

```
npm run build
npm run preview
```

---

## Features

- **Virtual scrolling** — react-window FixedSizeList renders only visible rows (~15–20 at a time) regardless of total dataset size
- **Pagination fallback** — toggle between virtual scroll and paginated view at runtime
- **Inline editing** — click any row to enter edit mode; all six fields are editable inline
- **Validation** — live feedback on change and blur for all fields (required, email format, numeric ranges, etc.)
- **Multi-column sort** — click column headers to cycle asc → desc → unsorted, up to 3 simultaneous sort keys
- **Per-column filtering** — text columns use case-insensitive contains; numeric columns support `>N`, `<N`, `N-M`, and exact matching
- **Save / Cancel / Undo** — Save merges edits into the dataset; Cancel discards in-flight edits; Undo reverts a previously saved row to its original state
- **CSV export** — downloads the full filtered + sorted dataset (not just the visible page)
- **Unsaved changes guard** — browser `beforeunload` prompt fires when dirty rows exist

---

## Approach and decisions taken

### State management — Redux Toolkit

Redux Toolkit was chosen over Context + useReducer for a clear reason: this table has multiple interconnected state domains (row data, in-flight edits, sort, filter, pagination, dirty tracking) that are read by components at different levels of the tree. RTK's `createSlice` keeps all state transitions in one file, `createSelector` memoizes expensive derived data, and the Redux DevTools make debugging state changes trivial during development.

The key architectural decision is separating edit state from row state. When a user edits a row, changes go into `state.table.edits[rowId]` while the original sits in `state.table.snapshots[rowId]`. The source-of-truth rows array is only updated on Save. This makes Cancel and Undo trivially correct — just discard or restore.

### Virtual scrolling — react-window

react-window's `FixedSizeList` is used to virtualize the row list. At any given moment, only the rows visible in the viewport (~15–20) are in the DOM, regardless of whether the dataset has 10,000 or 100,000 rows. This keeps rendering time constant. Fixed row height (56px) is a deliberate constraint — it eliminates layout recalculation on scroll.

Virtual scroll mode renders flex-box rows (for correct positioning with react-window's absolute layout). Pagination mode renders a real MUI Table with `<tr>` / `<td>` elements for semantic HTML.

### Filter → Sort → Slice order

The selector chain runs in this fixed order: filter the full dataset, then sort the filtered result, then slice for pagination or pass whole to the virtual scroll. Sorting before filtering wastes computation on rows that won't be shown.

### Material UI

MUI provides accessible table primitives (`TableSortLabel` manages `aria-sort`, `Dialog` traps focus, `TablePagination` is fully keyboard-navigable) that would take significant effort to build correctly from scratch. All colors are defined as a single custom theme so the entire visual design can be updated from one file.

### Performance

`React.memo` on `ConnectedTableRow`, `VirtualRow`, `EditableCell`, and `RowActions` prevents unnecessary re-renders when sibling rows change. `useCallback` on all row handlers prevents memo from being defeated by new function references. `createSelector` memoizes the filter and sort operations so they only rerun when their inputs change, not on every Redux state update.

---

## Known limitations

- The full 10,000-row dataset is held in JavaScript memory. For a real application, this would be replaced with server-side pagination and API calls. In-memory is acceptable for this assessment scope.

- CSV export holds the full filtered + sorted dataset in memory at export time. On very low-end devices this could cause a brief pause for large exports.

- Multi-column sort is capped at 3 active sort keys. Beyond 3, the sort indicator UI becomes difficult to read.

- Edits are not persisted — they are lost on page refresh. A real implementation would autosave to a backend or localStorage.

- react-window requires a fixed row height. If future requirements include rows with variable content height (e.g. multi-line cells), the implementation would need to switch to react-window's `VariableSizeList` or TanStack Virtual.
