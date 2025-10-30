import React, { useEffect, useState } from 'react'
import api from '../api/axios'
import { Typography, Paper, Stack, Button } from '@mui/material'

export default function Dashboard() {
  const [me, setMe] = useState(null)
  const [stats, setStats] = useState(null)

  useEffect(() => {
    api.get('/auth/me').then(r => setMe(r.data))
    api.get('/adherence/stats?period_days=30').then(r => setStats(r.data))
  }, [])

  const sync = () => api.post('/reminders/sync').then(() => alert('Synced reminders'))

  return (
    <div className="grid">
      <Paper className="card">
        <Typography variant="h6">Welcome{me?.full_name ? `, ${me.full_name}` : ''}!</Typography>
        <Typography>You're signed in as {me?.email}</Typography>
        <Button sx={{ mt:1 }} variant="outlined" onClick={sync}>Sync Reminders Now</Button>
      </Paper>
      <Paper className="card">
        <Typography variant="h6">30-day Adherence</Typography>
        {stats ? (
          <Stack>
            <Typography>Scheduled: {stats.scheduled}</Typography>
            <Typography>Taken: {stats.taken}</Typography>
            <Typography>Missed: {stats.missed}</Typography>
            <Typography>Rate: {stats.adherence_rate}%</Typography>
          </Stack>
        ) : 'Loading...'}
      </Paper>
    </div>
  )
}
