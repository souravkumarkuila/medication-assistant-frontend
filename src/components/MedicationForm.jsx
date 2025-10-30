import React, { useState } from 'react'
import { TextField, Button, Stack, Chip } from '@mui/material'

export default function MedicationForm({ initial = {}, onSubmit }) {
  const [form, setForm] = useState({
    name: initial.name || '',
    dosage: initial.dosage || '',
    notes: initial.notes || '',
    start_date: initial.start_date || '',
    end_date: initial.end_date || '',
    times_of_day: initial.times_of_day || [],
    days_of_week: initial.days_of_week || 'all',
  })
  const [timeInput, setTimeInput] = useState('')

  const addTime = () => {
    if (/^\d{2}:\d{2}$/.test(timeInput)) {
      setForm({ ...form, times_of_day: [...form.times_of_day, timeInput] })
      setTimeInput('')
    }
  }

  const removeTime = (t) => setForm({ ...form, times_of_day: form.times_of_day.filter(x => x !== t) })

  const submit = (e) => { e.preventDefault(); onSubmit(form) }

  return (
    <form onSubmit={submit} className="card">
      <Stack spacing={2}>
        <TextField label="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
        <TextField label="Dosage" value={form.dosage} onChange={e => setForm({ ...form, dosage: e.target.value })} required />
        <TextField label="Notes" multiline value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} />
        <Stack direction="row" spacing={2}>
          <TextField type="date" label="Start Date" InputLabelProps={{ shrink: true }} value={form.start_date} onChange={e => setForm({ ...form, start_date: e.target.value })} />
          <TextField type="date" label="End Date" InputLabelProps={{ shrink: true }} value={form.end_date} onChange={e => setForm({ ...form, end_date: e.target.value })} />
        </Stack>
        <Stack direction="row" spacing={2}>
          <TextField label="Add Time (HH:MM)" value={timeInput} onChange={e => setTimeInput(e.target.value)} />
          <Button onClick={addTime} variant="contained">Add Time</Button>
        </Stack>
        <Stack direction="row" spacing={1}>
          {form.times_of_day.map(t => <Chip key={t} label={t} onDelete={() => removeTime(t)} />)}
        </Stack>
        <Button type="submit" variant="contained">Save</Button>
      </Stack>
    </form>
  )
}
