import { Box, Typography } from '@mui/material'

const AuthLayout = ({ title, subtitle, children }) => {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        background: 'linear-gradient(135deg, #0f172a, #1e293b)',
      }}
    >
      {/* LEFT SIDE */}
      <Box
        sx={{
          flex: 1,
          display: { xs: 'none', md: 'flex' },
          flexDirection: 'column',
          justifyContent: 'center',
          p: 8,
          color: 'white',
        }}
      >
        <Typography variant="h3" fontWeight="bold">
          Job Tracker
        </Typography>
        <Typography sx={{ mt: 2, color: '#cbd5f5' }}>
          Track applications, interviews & offers in one place.
        </Typography>
      </Box>

      {/* RIGHT SIDE */}
      <Box
        sx={{
          flex: 1,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          px: 2,
        }}
      >
        <Box
          sx={{
            width: 380,
            backdropFilter: 'blur(20px)',
            background: 'rgba(255,255,255,0.05)',
            borderRadius: 4,
            p: 4,
            boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
            border: '1px solid rgba(255,255,255,0.1)',
          }}
        >
          <Typography variant="h5" fontWeight="bold" color="white">
            {title}
          </Typography>

          <Typography
            variant="body2"
            sx={{ color: '#cbd5f5', mb: 3 }}
          >
            {subtitle}
          </Typography>

          {children}
        </Box>
      </Box>
    </Box>
  )
}

export default AuthLayout