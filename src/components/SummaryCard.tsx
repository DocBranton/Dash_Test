import { Box, Paper, Typography } from '@mui/material'

type Props = {
  name: string
  total: number
  metal: number
  polymer: number
  composite: number
  other: number
}

export function SummaryCard({ name, total, metal, polymer, composite, other }: Props) {
  return (
    <Paper sx={{ p: 2.25, minHeight: 176, border: '1px solid rgba(255,255,255,0.08)', backgroundColor: '#0c1016' }}>
      <Typography sx={{ fontSize: 18, fontWeight: 700, mb: 0.5 }}>{name}</Typography>
      <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1, mb: 2 }}>
        <Typography sx={{ fontSize: 18, color: '#d1a94c', fontWeight: 700 }}>{total}</Typography>
        <Typography sx={{ color: 'text.secondary' }}>Current Projects</Typography>
      </Box>
      <Box sx={{ borderTop: '1px solid rgba(255,255,255,0.08)', pt: 1.5, display: 'grid', gridTemplateColumns: '1fr auto', rowGap: 0.6 }}>
        <Typography color="text.secondary">Metal</Typography><Typography>{metal}</Typography>
        <Typography color="text.secondary">Polymer</Typography><Typography>{polymer}</Typography>
        <Typography color="text.secondary">Composite</Typography><Typography>{composite}</Typography>
        <Typography color="text.secondary">Other</Typography><Typography>{other}</Typography>
      </Box>
    </Paper>
  )
}
