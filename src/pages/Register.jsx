import React, { useState } from 'react'
import api from '../api/axios'
import { TextField, Button, Paper, Stack, Typography } from '@mui/material'
import { useNavigate, Link } from 'react-router-dom'

export default function Register() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [full_name, setFullName] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      await api.post('/auth/register', { email, password, full_name })
      const { data } = await api.post('/auth/login', { email, password })
      localStorage.setItem('token', data.access_token)
      navigate('/')
    } catch (e) {
      setError('Registration failed')
    }
  }

  return (
    <Paper className="card" sx={{ maxWidth: 420, mx: 'auto' }}>
      <Typography variant="h6">Register</Typography>
      <form onSubmit={submit}>
        <Stack spacing={2}>
          <TextField label="Full Name" value={full_name} onChange={e => setFullName(e.target.value)} />
          <TextField label="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} required />
          <TextField label="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} required />
          {error && <Typography color="error">{error}</Typography>}
          <Button type="submit" variant="contained">Create Account</Button>
          <Typography>Already have an account? <Link to="/login">Login</Link></Typography>
        </Stack>
      </form>
    </Paper>
  )
}
