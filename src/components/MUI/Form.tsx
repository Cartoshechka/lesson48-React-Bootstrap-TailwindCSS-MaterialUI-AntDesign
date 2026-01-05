import { useState } from 'react'
import { TextField, Button, Typography, Alert, Paper } from '@mui/material'
import SendIcon from '@mui/icons-material/Send'

const MUIForm = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setName('')
      setEmail('')
      setMessage('')
    }, 3000)
  }

  return (
    <Paper
      component="form"
      onSubmit={handleSubmit}
      elevation={6}
      sx={{
        maxWidth: 500,
        mx: 'auto',
        p: 4,
        borderRadius: 4,
        mt: 4,
        background: 'linear-gradient(to bottom right, #ffffff, #f8f9fa)',
      }}
    >
      <Typography variant="h5" component="h2" gutterBottom fontWeight={700}>
        Feedback Form
      </Typography>

      {submitted && (
        <Alert severity="success" sx={{ mb: 2 }}>
          Thank you! Your message has been sent.
        </Alert>
      )}

      <TextField
        fullWidth
        label="Name"
        variant="outlined"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
        sx={{ mb: 2 }}
      />

      <TextField
        fullWidth
        label="Email"
        type="email"
        variant="outlined"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        sx={{ mb: 2 }}
      />

      <TextField
        fullWidth
        label="Message"
        multiline
        rows={4}
        variant="outlined"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        required
        sx={{ mb: 2 }}
      />

      <Button
        type="submit"
        variant="contained"
        fullWidth
        endIcon={<SendIcon />}
        size="large"
      >
        Send
      </Button>
    </Paper>
  )
}

export default MUIForm
