import React, { useState } from 'react'
import api from '../api/axios'
import { TextField, Button, Paper, Stack, Typography } from '@mui/material'
import { useNavigate, Link } from 'react-router-dom'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      const { data } = await api.post('/auth/login', { email, password })
      localStorage.setItem('token', data.access_token)
      navigate('/')
    } catch (e) {
      setError('Invalid email or password')
    }
  }

  return (
    <Paper className="card" sx={{ maxWidth: 420, mx: 'auto' }}>
      <Typography variant="h6">Login</Typography>
      <form onSubmit={submit}>
        <Stack spacing={2}>
          <TextField label="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} required />
          <TextField label="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} required />
          {error && <Typography color="error">{error}</Typography>}
          <Button type="submit" variant="contained">Login</Button>
          <Typography>New user? <Link to="/register">Create account</Link></Typography>
        </Stack>
      </form>
    </Paper>
  )
}
