
import { Column } from '@/src/store/tableSlice';

const KEY = 'dtm_columns_v1';
export const saveColumns = (cols: Column[]) => {
  try { localStorage.setItem(KEY, JSON.stringify(cols)); } catch (e) { /* ignore */ }
};
export const loadColumns = (): Column[] | null => {
  try { const v = localStorage.getItem(KEY); return v ? JSON.parse(v) : null; } catch (e) { return null; }
};
