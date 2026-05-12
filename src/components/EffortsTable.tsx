import { Box, Chip, Typography } from '@mui/material'
import { DataGrid, GridColDef } from '@mui/x-data-grid'
import type { Effort } from '../data/efforts'

function statusColor(status: string) {
  switch (status) {
    case 'In Testing': return { bg: '#17391f', color: '#d6f5dc' }
    case 'Assessment': return { bg: '#4b3720', color: '#f8deb1' }
    case 'Reporting': return { bg: '#1e3552', color: '#d3e6ff' }
    case 'Intake': return { bg: '#3b4048', color: '#f2f4f8' }
    case 'Awaiting Funding': return { bg: '#5a3419', color: '#ffd9be' }
    case 'Review': return { bg: '#4c2b63', color: '#f0d7ff' }
    default: return { bg: '#263241', color: '#f2f4f8' }
  }
}

export function EffortsTable({ rows }: { rows: Effort[] }) {
  const columns: GridColDef[] = [
    { field: 'agency', headerName: 'Agency', flex: 0.9, minWidth: 120 },
    { field: 'organization', headerName: 'Organization', flex: 1.7, minWidth: 240 },
    { field: 'material', headerName: 'Material', flex: 1.35, minWidth: 190 },
    { field: 'machine', headerName: 'Machine', flex: 1, minWidth: 150 },
    { field: 'process', headerName: 'Process', flex: 0.8, minWidth: 110 },
    { field: 'testType', headerName: 'Test Type', flex: 1.7, minWidth: 250 },
    {
      field: 'status',
      headerName: 'Status',
      flex: 0.95,
      minWidth: 150,
      renderCell: (params) => {
        const color = statusColor(params.value as string)
        return <Chip label={params.value} size="small" sx={{ bgcolor: color.bg, color: color.color, fontWeight: 700 }} />
      },
    },
    { field: 'estCompletion', headerName: 'Est. Completion', flex: 0.95, minWidth: 145 },
  ]

  return (
    <Box>
      <Typography sx={{ color: '#d1a94c', fontWeight: 700, mb: 1.5, letterSpacing: '0.03em' }}>
        CURRENT MATERIALS CHARACTERIZATION EFFORTS
      </Typography>
      <Box sx={{ height: 530, border: '1px solid rgba(255,255,255,0.08)', borderRadius: 2, overflow: 'hidden' }}>
        <DataGrid
          rows={rows}
          columns={columns}
          initialState={{ pagination: { paginationModel: { pageSize: 10, page: 0 } } }}
          pageSizeOptions={[10, 25, 50]}
          disableRowSelectionOnClick
          sx={{
            border: 0,
            '& .MuiDataGrid-columnHeaders': {
              backgroundColor: '#171b22',
              borderBottom: '1px solid rgba(255,255,255,0.08)',
            },
            '& .MuiDataGrid-cell': {
              borderBottom: '1px solid rgba(255,255,255,0.06)',
            },
            '& .MuiDataGrid-footerContainer': {
              borderTop: '1px solid rgba(255,255,255,0.08)',
              backgroundColor: '#0d1117',
            },
          }}
        />
      </Box>
    </Box>
  )
}
