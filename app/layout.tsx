
'use client';
import React, { useState, useMemo } from 'react';
import { Provider } from 'react-redux';
import { store } from '@/src/store/store';
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<'light'|'dark'>('light');
  const theme = useMemo(() => createTheme({ palette: { mode } }), [mode]);

  return (
    <html lang="en">
      <body>
        <Provider store={store}>
          <ThemeProvider theme={theme}>
            <CssBaseline />
            <div style={{ padding: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
                <button onClick={() => setMode(mode === 'light' ? 'dark' : 'light')} style={{ padding: '6px 10px' }}>
                  Toggle {mode === 'light' ? 'Dark' : 'Light'}
                </button>
              </div>
              {children}
            </div>
          </ThemeProvider>
        </Provider>
      </body>
    </html>
  );
}
