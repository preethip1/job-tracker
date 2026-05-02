import {
    Box,
    TextField,
    Button,
    Typography,
    Paper,
    CircularProgress,
    Snackbar,
    Alert,
    Link
  } from '@mui/material'
  import { useState } from 'react'
  import axios from 'axios'
  
  const Login = ({ setPage }) => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)
  
    const [toast, setToast] = useState({
      open: false,
      message: '',
      severity: 'error'
    })
  
    const handleLogin = async () => {
      try {
        setLoading(true)
  
        const res = await axios.post('http://localhost:4000/auth/login', {
          email,
          password
        })
  
        localStorage.setItem('token', res.data.token)
  
        setToast({
          open: true,
          message: 'Welcome back 👋',
          severity: 'success'
        })
  
        setTimeout(() => setPage('dashboard'), 600)
      } catch (err) {
        setToast({
          open: true,
          message: err.response?.data?.message || 'Login failed',
          severity: 'error'
        })
      } finally {
        setLoading(false)
      }
    }
  
    return (
      <Box sx={{ display: 'flex', height: '100vh' }}>
  
        {/* LEFT SIDE (Branding) */}
        <Box
          sx={{
            flex: 1,
            display: { xs: 'none', md: 'flex' },
            flexDirection: 'column',
            justifyContent: 'center',
            p: 10,
            background: 'linear-gradient(120deg, #4f46e5, #9333ea)',
            color: 'white'
          }}
        >
          <Typography variant="h3" fontWeight="bold">
            Job Tracker
          </Typography>
  
          <Typography sx={{ mt: 2, opacity: 0.8 }}>
            Manage your applications, interviews, and offers
            in one clean dashboard.
          </Typography>
        </Box>
  
        {/* RIGHT SIDE (Form) */}
        <Box
          sx={{
            flex: 1,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            background: '#f8fafc'
          }}
        >
          <Paper
            elevation={0}
            sx={{
              width: 380,
              p: 4,
              borderRadius: 3,
              border: '1px solid #e2e8f0',
              boxShadow: '0 10px 40px rgba(0,0,0,0.08)'
            }}
          >
            <Typography variant="h5" fontWeight="bold">
              Welcome back
            </Typography>
  
            <Typography variant="body2" color="text.secondary" mb={3}>
              Login to your account
            </Typography>
  
            <TextField
              fullWidth
              label="Email"
              margin="normal"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
  
            <TextField
              fullWidth
              label="Password"
              type="password"
              margin="normal"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
  
            <Button
              fullWidth
              variant="contained"
              sx={{
                mt: 3,
                py: 1.2,
                borderRadius: 2,
                textTransform: 'none',
                background: 'linear-gradient(90deg, #6366f1, #8b5cf6)'
              }}
              onClick={handleLogin}
              disabled={loading}
            >
              {loading ? <CircularProgress size={22} /> : 'Login'}
            </Button>
  
            <Typography textAlign="center" variant="body2" sx={{pt: 1}}>
              Don’t have an account?{' '}
              <Link component="button" onClick={() => setPage('signup')}>
                Sign up
              </Link>
            </Typography>
          </Paper>
        </Box>
  
        <Snackbar open={toast.open} autoHideDuration={3000}>
          <Alert severity={toast.severity} variant="filled">
            {toast.message}
          </Alert>
        </Snackbar>
      </Box>
    )
  }
  
  export default Login