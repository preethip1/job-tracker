import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'

import { ThemeProvider, createTheme, CssBaseline } from '@mui/material'

const theme = createTheme({
  typography: {
    fontFamily: 'Inter, sans-serif',
  }
})

ReactDOM.createRoot(document.getElementById('root')).render(
  <ThemeProvider theme={theme}>
    <CssBaseline />
    <App />
  </ThemeProvider>
)