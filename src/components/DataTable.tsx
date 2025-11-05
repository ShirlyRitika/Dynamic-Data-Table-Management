
'use client';
import React, { useMemo, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/src/store/store';
import { tableActions, Row, Column } from '@/src/store/tableSlice';
import {
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, TablePagination,
  TextField, IconButton, Tooltip, Box, Button, Dialog, DialogTitle, DialogContent, DialogActions
} from '@mui/material';
import { Save, Delete, Edit } from '@mui/icons-material';
import ManageColumnsModal from './ManageColumnsModal';
import CSVImportExport from './CSVImportExport';

function compare(a: any, b: any, dir: 'asc' | 'desc') {
  if (a === undefined || a === null) a = '';
  if (b === undefined || b === null) b = '';
  const na = a.toString();
  const nb = b.toString();
  const numa = Number(na);
  const numb = Number(nb);
  if (!isNaN(numa) && !isNaN(numb)) return dir === 'asc' ? numa - numb : numb - numa;
  return dir === 'asc' ? na.localeCompare(nb) : nb.localeCompare(na);
}

export default function DataTable() {
  const dispatch = useDispatch();
  const { columns, rows, sort, search, page } = useSelector((s: RootState) => s.table);
  const [rowsPerPage] = useState(10);
  const [editRowId, setEditRowId] = useState<string | null>(null);
  const [editingRow, setEditingRow] = useState<Row | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const visibleColumns = columns.filter(c => c.visible);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return rows.filter(r => {
      if (!q) return true;
      return visibleColumns.some(c => (r[c.key] ?? '').toString().toLowerCase().includes(q));
    });
  }, [rows, search, visibleColumns]);

  const sorted = useMemo(() => {
    if (!sort.key) return filtered;
    return [...filtered].sort((a, b) => compare(a[sort.key], b[sort.key], sort.dir || 'asc'));
  }, [filtered, sort]);

  const paged = useMemo(() => {
    const start = page * rowsPerPage; return sorted.slice(start, start + rowsPerPage);
  }, [sorted, page, rowsPerPage]);

  const handleSort = (key: string) => dispatch(tableActions.setSort({ key }));
  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => dispatch(tableActions.setSearch(e.target.value));
  const handleChangePage = (_: any, newPage: number) => dispatch(tableActions.setPage(newPage));

  // Inline editing
  const startEdit = (r: Row) => { setEditRowId(r.id); setEditingRow({ ...r }); };
  const saveEdit = () => { if (editingRow) dispatch(tableActions.updateRow(editingRow)); setEditRowId(null); setEditingRow(null); };
  const cancelEdit = () => { setEditRowId(null); setEditingRow(null); };

  return (
    <Box>
      <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
        <TextField size="small" placeholder="Search..." onChange={handleSearch} />
        <ManageColumnsModal />
        <CSVImportExport visibleColumns={visibleColumns} allRows={rows} />
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              {visibleColumns.map(col => (
                <TableCell key={col.key} onClick={() => handleSort(col.key)} sx={{ cursor: 'pointer' }}>
                  {col.label}
                </TableCell>
              ))}
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paged.map(row => (
              <TableRow key={row.id}>
                {visibleColumns.map(col => (
                  <TableCell key={col.key} onDoubleClick={() => startEdit(row)}>
                    {editRowId === row.id && editingRow ? (
                      <input value={(editingRow as any)[col.key] ?? ''}
                        onChange={e => setEditingRow({ ...(editingRow as any), [col.key]: col.key === 'age' ? Number(e.target.value) : e.target.value })}
                        style={{ width: '100%' }} />
                    ) : (
                      (row as any)[col.key]
                    )}
                  </TableCell>
                ))}
                <TableCell>
                  {editRowId === row.id ? (
                    <>
                      <Tooltip title="Save"><IconButton onClick={saveEdit}><Save /></IconButton></Tooltip>
                      <Button size="small" onClick={cancelEdit}>Cancel</Button>
                    </>
                  ) : (
                    <>
                      <Tooltip title="Edit"><IconButton onClick={() => startEdit(row)}><Edit /></IconButton></Tooltip>
                      <Tooltip title="Delete"><IconButton onClick={() => setConfirmDeleteId(row.id)}><Delete /></IconButton></Tooltip>
                    </>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        component="div"
        count={sorted.length}
        page={page}
        onPageChange={handleChangePage}
        rowsPerPage={rowsPerPage}
        rowsPerPageOptions={[]}
      />

      <Dialog open={!!confirmDeleteId} onClose={() => setConfirmDeleteId(null)}>
        <DialogTitle>Confirm delete</DialogTitle>
        <DialogContent>Are you sure you want to delete this row?</DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmDeleteId(null)}>Cancel</Button>
          <Button color="error" onClick={() => { if (confirmDeleteId) dispatch(tableActions.deleteRow(confirmDeleteId)); setConfirmDeleteId(null); }}>Delete</Button>
        </DialogActions>
      </Dialog>

    </Box>
  );
}
