import React, { useState } from 'react'
import api from '../api/axios'
import { TextField, Button, Stack, Paper, Typography } from '@mui/material'

export default function ChatAssistant() {
  const [messages, setMessages] = useState([{ role: 'user', content: 'Help me plan my meds today.' }])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  const send = async () => {
    const newMsgs = [...messages, { role: 'user', content: input }]
    setMessages(newMsgs)
    setInput('')
    setLoading(true)
    try {
      const { data } = await api.post('/chat', { messages: newMsgs })
      setMessages([...newMsgs, { role: 'assistant', content: data.reply }])
    } catch (e) {
      setMessages([...newMsgs, { role: 'assistant', content: 'Failed to reach AI.' }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="card">
      <Stack spacing={2}>
        <Typography variant="h6">AI Medication Assistant</Typography>
        <div>
          {messages.map((m, i) => (
            <Paper key={i} sx={{ p:1, mb:1, background: m.role === 'user' ? '#e3f2fd' : '#f1f8e9' }}>
              <b>{m.role === 'user' ? 'You' : 'Assistant'}:</b> {m.content}
            </Paper>
          ))}
        </div>
        <Stack direction="row" spacing={1}>
          <TextField fullWidth placeholder="Type a message..." value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key==='Enter' && send()} />
          <Button disabled={loading || !input} variant="contained" onClick={send}>Send</Button>
        </Stack>
      </Stack>
    </div>
  )
}
