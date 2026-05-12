import { Box, Container, Typography } from '@mui/material'
import { Header } from './components/Header'
import { SummaryRow } from './components/SummaryRow'
import { FilterToolbar } from './components/FilterToolbar'
import { EffortsTable } from './components/EffortsTable'
import { efforts, orgSummaries } from './data/efforts'

export default function App() {
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#07090d' }}>
      <Header />
      <Container maxWidth={false} sx={{ px: { xs: 2, md: 4 }, py: 4 }}>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            mb: 1,
            gap: 2,
            flexWrap: 'wrap',
          }}
        >
          <Typography variant="h4" sx={{ fontWeight: 700 }}>
            Materials Testing Portfolio
          </Typography>
          <Typography color="text.secondary">
            As of 06 Dec 2024 | Refresh 1015 EST
          </Typography>
        </Box>

        <Box sx={{ height: 2, bgcolor: '#8c6d2c', opacity: 0.9, mb: 2.5 }} />

        <SummaryRow summaries={orgSummaries} />
        <FilterToolbar />
        <EffortsTable rows={efforts} />
      </Container>
    </Box>
  )
}