
'use client';
import React, { useEffect } from 'react';
import DataTable from '@/src/components/DataTable';
import { Container, Typography } from '@mui/material';
import { useDispatch } from 'react-redux';
import { tableActions } from '@/src/store/tableSlice';
import { loadColumns } from '@/src/utils/persist';

export default function Page() {
  const dispatch = useDispatch();
  useEffect(() => {
    const cols = loadColumns();
    if (cols) dispatch(tableActions.setColumns(cols));
  }, [dispatch]);

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h5" gutterBottom>Dynamic Data Table Manager</Typography>
      <DataTable />
    </Container>
  );
}
