import { Box, Typography } from '@mui/material'
import { SummaryCard } from './SummaryCard'

type Summary = {
  name: string
  total: number
  metal: number
  polymer: number
  composite: number
  other: number
}

export function SummaryRow({ summaries }: { summaries: Summary[] }) {
  return (
    <Box sx={{ mb: 3 }}>
      <Typography
        sx={{
          color: '#d1a94c',
          fontWeight: 700,
          mb: 1.5,
          letterSpacing: '0.03em',
        }}
      >
        CURRENT PROJECTS BY ORGANIZATION
      </Typography>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            md: 'repeat(3, 1fr)',
            xl: 'repeat(6, 1fr)',
          },
          gap: 2,
        }}
      >
        {summaries.map((summary) => (
          <SummaryCard key={summary.name} {...summary} />
        ))}
      </Box>
    </Box>
  )
}