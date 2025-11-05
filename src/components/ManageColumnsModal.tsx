
'use client';
import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/src/store/store';
import { tableActions, Column } from '@/src/store/tableSlice';
import { Button, Dialog, DialogTitle, DialogContent, DialogActions, FormControlLabel, Checkbox, TextField, Box } from '@mui/material';
import { saveColumns } from '@/src/utils/persist';

export default function ManageColumnsModal() {
  const dispatch = useDispatch();
  const columns = useSelector((s: RootState) => s.table.columns);
  const [open, setOpen] = useState(false);
  const [newField, setNewField] = useState('');

  const toggle = (key: string) => {
    dispatch(tableActions.toggleColumn(key));
    const updated = columns.map(c => c.key === key ? { ...c, visible: !c.visible } : c);
    saveColumns(updated);
  };

  const addField = () => {
    if (!newField.trim()) return;
    const key = newField.trim().toLowerCase().replace(/\s+/g, '_');
    const col: Column = { key, label: newField.trim(), visible: true };
    const updated = [col, ...columns];
    dispatch(tableActions.setColumns(updated));
    saveColumns(updated);
    setNewField('');
  };

  return (
    <>
      <Button variant="outlined" onClick={() => setOpen(true)}>Manage Columns</Button>
      <Dialog open={open} onClose={() => setOpen(false)} fullWidth>
        <DialogTitle>Manage Columns</DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
            <TextField size="small" placeholder="New field label" value={newField} onChange={e => setNewField(e.target.value)} />
            <Button onClick={addField}>Add</Button>
          </Box>
          {columns.map(c => (
            <FormControlLabel
              key={c.key}
              control={<Checkbox checked={c.visible} onChange={() => toggle(c.key)} />}
              label={c.label}
            />
          ))}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Close</Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
