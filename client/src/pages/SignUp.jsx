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
  
  const Signup = ({ setPage }) => {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)
  
    const [toast, setToast] = useState({
      open: false,
      message: '',
      severity: 'error'
    })
  
    const handleSignup = async () => {
      try {
        setLoading(true)
  
        const res = await axios.post('http://localhost:4000/auth/signup', {
          name,
          email,
          password
        })
  
        localStorage.setItem('token', res.data.token)
  
        setToast({
          open: true,
          message: 'Account created 🎉',
          severity: 'success'
        })
  
        setTimeout(() => setPage('dashboard'), 600)
      } catch (err) {
        setToast({
          open: true,
          message: err.response?.data?.message || 'Signup failed',
          severity: 'error'
        })
      } finally {
        setLoading(false)
      }
    }
  
    return (
      <Box sx={{ display: 'flex', height: '100vh' }}>
  
        {/* LEFT */}
        <Box
          sx={{
            flex: 1,
            display: { xs: 'none', md: 'flex' },
            flexDirection: 'column',
            justifyContent: 'center',
            p: 10,
            background: 'linear-gradient(120deg, #0ea5e9, #6366f1)',
            color: 'white'
          }}
        >
          <Typography variant="h3" fontWeight="bold">
            Join Job Tracker
          </Typography>
  
          <Typography sx={{ mt: 2, opacity: 0.8 }}>
            Start organizing your job search like a pro.
          </Typography>
        </Box>
  
        {/* RIGHT */}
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
              Create account
            </Typography>
  
            <Typography variant="body2" color="text.secondary" mb={3}>
              It takes less than a minute
            </Typography>
  
            <TextField
              fullWidth
              label="Name"
              margin="normal"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
  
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
                background: 'linear-gradient(90deg, #0ea5e9, #6366f1)'
              }}
              onClick={handleSignup}
              disabled={loading}
            >
              {loading ? <CircularProgress size={22} /> : 'Sign Up'}
            </Button>
  
            <Typography textAlign="center" variant="body2" sx={{pt: 1}}>
              Already have an account?{' '}
              <Link component="button" onClick={() => setPage('login')}>
                Login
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
  
  export default Signup