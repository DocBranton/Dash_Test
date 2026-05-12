import { AppBar, Avatar, Box, IconButton, Toolbar, Typography } from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'

const navItems = ['Home', 'Portfolio', 'Demand', 'Analytics', 'Reports']

export function Header() {
  return (
    <AppBar position="static" elevation={0} sx={{ backgroundColor: '#050608', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
      <Toolbar sx={{ minHeight: 84, px: { xs: 2, md: 4 }, gap: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', minWidth: 360 }}>
          <Avatar sx={{ width: 76, height: 76, mr: 2, bgcolor: '#0d2443', color: '#d9b04f', fontWeight: 700 }}>DoW</Avatar>
          <Box>
            <Typography variant="h5" sx={{ fontWeight: 700, lineHeight: 1.1 }}>U.S. Department of War</Typography>
            <Typography sx={{ color: '#d1a94c', letterSpacing: '0.06em', fontSize: 14 }}>MATERIALS TESTING PORTFOLIO</Typography>
          </Box>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 4, flex: 1, justifyContent: 'center' }}>
          {navItems.map((item) => (
            <Typography
              key={item}
              sx={{
                position: 'relative',
                color: item === 'Portfolio' ? '#d1a94c' : '#f2f4f8',
                fontSize: 16,
                '&::after': item === 'Portfolio' ? {
                  content: '""', position: 'absolute', left: 0, right: 0, bottom: -18, height: 2, bgcolor: '#d1a94c'
                } : undefined,
              }}
            >
              {item}
            </Typography>
          ))}
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <IconButton color="inherit"><SearchIcon /></IconButton>
          <IconButton color="inherit"><NotificationsNoneIcon /></IconButton>
          <Box sx={{ width: 1, height: 38, bgcolor: 'rgba(255,255,255,0.16)', mx: 1 }} />
          <Avatar sx={{ width: 38, height: 38 }}>J</Avatar>
          <Box>
            <Typography sx={{ fontWeight: 600, lineHeight: 1.1 }}>J. Anderson</Typography>
            <Typography sx={{ color: 'text.secondary', fontSize: 14 }}>Portfolio Manager</Typography>
          </Box>
          <KeyboardArrowDownIcon sx={{ color: 'text.secondary' }} />
        </Box>
      </Toolbar>
    </AppBar>
  )
}
