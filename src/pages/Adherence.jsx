import React, { useEffect, useState } from 'react'
import api from '../api/axios'
import { Typography, Paper, Stack } from '@mui/material'
import AdherenceChart from '../components/AdherenceChart'

export default function Adherence() {
  const [stats, setStats] = useState(null)
  useEffect(() => { api.get('/adherence/stats?period_days=30').then(r => setStats(r.data)) }, [])

  return (
    <Paper className="card">
      <Typography variant="h6">Adherence Overview</Typography>
      {stats ? (
        <Stack spacing={2}>
          <AdherenceChart stats={stats} />
          <Typography>Scheduled: {stats.scheduled}</Typography>
          <Typography>Taken: {stats.taken}</Typography>
          <Typography>Missed: {stats.missed}</Typography>
          <Typography>Rate: {stats.adherence_rate}%</Typography>
        </Stack>
      ) : 'Loading...'}
    </Paper>
  )
}
