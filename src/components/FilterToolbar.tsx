import {
  Box,
  Button,
  Chip,
  InputAdornment,
  OutlinedInput,
} from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'
import FilterListIcon from '@mui/icons-material/FilterList'
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder'
import DownloadIcon from '@mui/icons-material/Download'

export function FilterToolbar() {
  return (
    <Box sx={{ mb: 2.5 }}>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          gap: 2,
          flexWrap: 'wrap',
          mb: 1.5,
        }}
      >
        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
          <Chip
            label="Status: Active"
            variant="outlined"
            sx={{ color: '#f2f4f8', borderColor: 'rgba(255,255,255,0.18)' }}
          />
          <Chip
            label="Show: Current Efforts Only"
            variant="outlined"
            sx={{ color: '#f2f4f8', borderColor: 'rgba(255,255,255,0.18)' }}
          />
          <Button sx={{ color: '#d1a94c' }}>Clear All</Button>
        </Box>

        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
          <OutlinedInput
            size="small"
            placeholder="Search materials, org, machine, process, or test type..."
            sx={{
              minWidth: { xs: '100%', md: 420 },
              backgroundColor: '#0c1016',
              color: '#f2f4f8',
            }}
            startAdornment={
              <InputAdornment position="start">
                <SearchIcon sx={{ color: 'text.secondary' }} />
              </InputAdornment>
            }
          />

          <Button
            variant="outlined"
            startIcon={<FilterListIcon />}
            sx={{ borderColor: '#8c6d2c', color: '#f2f4f8' }}
          >
            Filters
          </Button>

          <Button
            variant="outlined"
            startIcon={<BookmarkBorderIcon />}
            sx={{ borderColor: '#8c6d2c', color: '#f2f4f8' }}
          >
            Saved Views
          </Button>

          <Button
            variant="outlined"
            startIcon={<DownloadIcon />}
            sx={{ borderColor: '#8c6d2c', color: '#f2f4f8' }}
          >
            Export
          </Button>
        </Box>
      </Box>
    </Box>
  )
}