import { useState } from 'react'
import { Form, Button, Alert, Card, Container } from 'react-bootstrap'

const BootstrapForm = () => {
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
    <Container className="d-flex justify-content-center">
      <Card
        style={{ width: '100%', maxWidth: '600px' }}
        className="shadow-lg border-0 rounded-4 p-4 mt-4"
      >
        <h3 className="mb-4 fw-bold">Feedback Form</h3>

        {submitted && (
          <Alert
            variant="success"
            dismissible
            onClose={() => setSubmitted(false)}
          >
            ✅ Thank you! Your message has been sent.
          </Alert>
        )}

        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3" controlId="formName">
            <Form.Label className="fw-semibold">Name</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="formEmail">
            <Form.Label className="fw-semibold">Email</Form.Label>
            <Form.Control
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="formMessage">
            <Form.Label className="fw-semibold">Message</Form.Label>
            <Form.Control
              as="textarea"
              rows={4}
              placeholder="Your message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            />
          </Form.Group>

          <Button variant="primary" type="submit" size="lg" className="w-100">
            📤 Send
          </Button>
        </Form>
      </Card>
    </Container>
  )
}

export default BootstrapForm
