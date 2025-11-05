
'use client';
import React, { useRef } from 'react';
import Papa from 'papaparse';
import { saveAs } from 'file-saver';
import { Button, Box } from '@mui/material';
import { useDispatch } from 'react-redux';
import { tableActions } from '@/src/store/tableSlice';
import { nanoid } from 'nanoid';
import { Column } from '@/src/store/tableSlice';

export default function CSVImportExport({ visibleColumns, allRows }: { visibleColumns: Column[]; allRows: any[] }) {
  const dispatch = useDispatch();
  const ref = useRef<HTMLInputElement | null>(null);

  const handleImport = (file: File | null) => {
    if (!file) return;
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (res) => {
        if (res.errors.length) {
          alert('CSV parse errors: ' + JSON.stringify(res.errors));
          return;
        }
        const data = (res.data as any[]).map((row, i) => ({ id: nanoid(), name: row.name ?? row.Name ?? '', email: row.email ?? row.Email ?? '', age: Number(row.age ?? row.Age ?? 0) || 0, role: row.role ?? row.Role ?? '' , ...row }));
        dispatch(tableActions.addRows(data));
        alert('Imported ' + data.length + ' rows');
      }
    });
  };

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => handleImport(e.target.files ? e.target.files[0] : null);

  const exportCsv = () => {
    const out = allRows.map(r => {
      const row: any = {};
      visibleColumns.forEach(c => row[c.label] = r[c.key]);
      return row;
    });
    const csv = Papa.unparse(out);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    saveAs(blob, 'export.csv');
  };

  return (
    <Box sx={{ display: 'flex', gap: 1 }}>
      <input ref={ref} type="file" accept=".csv,text/csv" style={{ display: 'none' }} onChange={onFileChange} />
      <Button variant="outlined" onClick={() => ref.current?.click()}>Import CSV</Button>
      <Button variant="contained" onClick={exportCsv}>Export CSV</Button>
    </Box>
  );
}
