import {
    AppBar,
    Toolbar,
    Typography,
    Button,
    Box,
    Avatar
  } from '@mui/material'
  import { logout } from '../utils/auth'
  
  export default function Navbar({ setPage }) {
    const handleLogout = () => {
      logout()
      setPage('login')
    }
  
    return (
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          background: 'rgba(255,255,255,0.8)',
          backdropFilter: 'blur(10px)',
          borderBottom: '1px solid #e2e8f0',
          color: '#111827'
        }}
      >
        <Toolbar sx={{ px: 3 }}>
          <Typography variant="h6" fontWeight="600" sx={{ flexGrow: 1 }}>
            Job Tracker
          </Typography>
  
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button
              sx={{ textTransform: 'none', color: '#4f46e5' }}
              onClick={() => setPage('dashboard')}
            >
              Dashboard
            </Button>
          </Box>
  
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Avatar sx={{ bgcolor: '#6366f1', width: 32, height: 32 }}>
              P
            </Avatar>
  
            <Button
              variant="outlined"
              onClick={handleLogout}
              sx={{ textTransform: 'none', borderRadius: 2 }}
            >
              Logout
            </Button>
          </Box>
        </Toolbar>
      </AppBar>
    )
  }