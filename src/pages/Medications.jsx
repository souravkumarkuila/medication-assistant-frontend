import React, { useEffect, useState } from 'react'
import api from '../api/axios'
import { Typography, Paper, Stack, Button, List, ListItem, ListItemText, Divider } from '@mui/material'
import MedicationForm from '../components/MedicationForm'

export default function Medications() {
  const [list, setList] = useState([])
  const [editing, setEditing] = useState(null)

  const load = () => api.get('/medications').then(r => setList(r.data))
  useEffect(() => { load() }, [])

  const save = async (form) => {
    if (editing) await api.put(`/medications/${editing.id}`, form)
    else await api.post('/medications', form)
    setEditing(null)
    load()
  }

  const del = async (id) => { await api.delete(`/medications/${id}`); load() }

  return (
    <div className="grid">
      <div>
        <Paper className="card">
          <Typography variant="h6">{editing ? 'Edit Medication' : 'Add Medication'}</Typography>
          <MedicationForm initial={editing || {}} onSubmit={save} />
        </Paper>
      </div>
      <Paper className="card">
        <Typography variant="h6">Your Medications</Typography>
        <List>
          {list.map(m => (
            <React.Fragment key={m.id}>
              <ListItem secondaryAction={
                <Stack direction="row" spacing={1}>
                  <Button size="small" onClick={() => setEditing(m)}>Edit</Button>
                  <Button size="small" color="error" onClick={() => del(m.id)}>Delete</Button>
                </Stack>
              }>
                <ListItemText primary={`${m.name} — ${m.dosage}`} secondary={`Times: ${(m.times_of_day||[]).join(', ')}`} />
              </ListItem>
              <Divider />
            </React.Fragment>
          ))}
        </List>
      </Paper>
    </div>
  )
}
