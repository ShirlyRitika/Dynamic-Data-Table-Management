
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { nanoid } from 'nanoid';

export type Row = { id: string; name: string; email: string; age: number; role: string; [k: string]: any };
export type Column = { key: string; label: string; visible: boolean };

const initialColumns: Column[] = [
  { key: 'name', label: 'Name', visible: true },
  { key: 'email', label: 'Email', visible: true },
  { key: 'age', label: 'Age', visible: true },
  { key: 'role', label: 'Role', visible: true },
];

const sampleRows: Row[] = Array.from({ length: 25 }).map((_, i) => ({
  id: nanoid(),
  name: `User ${i + 1}`,
  email: `user${i + 1}@example.com`,
  age: 20 + ((i + 1) % 30),
  role: ['Developer', 'Designer', 'PM', 'QA'][i % 4],
}));

const slice = createSlice({
  name: 'table',
  initialState: {
    columns: initialColumns as Column[],
    rows: sampleRows as Row[],
    sort: { key: '', dir: '' as 'asc' | 'desc' | '' },
    search: '',
    page: 0,
  },
  reducers: {
    toggleColumn(state, action: PayloadAction<string>) {
      const c = state.columns.find((col) => col.key === action.payload);
      if (c) c.visible = !c.visible;
    },
    setColumns(state, action: PayloadAction<Column[]>) { state.columns = action.payload; },
    setRows(state, action: PayloadAction<Row[]>) { state.rows = action.payload; },
    addRows(state, action: PayloadAction<Row[]>) { state.rows = [...action.payload, ...state.rows]; },
    deleteRow(state, action: PayloadAction<string>) { state.rows = state.rows.filter(r => r.id !== action.payload); },
    updateRow(state, action: PayloadAction<Row>) {
      const idx = state.rows.findIndex(r => r.id === action.payload.id);
      if (idx >= 0) state.rows[idx] = action.payload;
    },
    setSort(state, action: PayloadAction<{ key: string }>) {
      const key = action.payload.key;
      if (state.sort.key === key) state.sort.dir = state.sort.dir === 'asc' ? 'desc' : 'asc';
      else { state.sort.key = key; state.sort.dir = 'asc'; }
    },
    setSearch(state, action: PayloadAction<string>) { state.search = action.payload; state.page = 0; },
    setPage(state, action: PayloadAction<number>) { state.page = action.payload; },
  },
});

export const tableActions = slice.actions;
export default slice.reducer;
