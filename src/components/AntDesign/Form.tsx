import { useState } from 'react'
import { Form, Input, Button, Typography, Alert, Card } from 'antd'
import { SendOutlined } from '@ant-design/icons'

const { Title } = Typography
const { TextArea } = Input

const AntdForm = () => {
  const [submitted, setSubmitted] = useState(false)
  const [form] = Form.useForm()

  const onFinish = (values: any) => {
    console.log('Form values:', values)
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      form.resetFields()
    }, 3000)
  }

  return (
    <Card
      style={{
        maxWidth: 500,
        margin: '0 auto',
        borderRadius: 16,
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        border: 'none',
        padding: '10px',
      }}
    >
      <Title level={3}>Feedback Form</Title>

      {submitted && (
        <Alert
          message="Thank you! Your message has been sent."
          type="success"
          showIcon
          closable
          style={{ marginBottom: '1rem' }}
        />
      )}

      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        autoComplete="off"
      >
        <Form.Item
          label="Name"
          name="name"
          rules={[{ required: true, message: 'Please enter your name!' }]}
        >
          <Input placeholder="Enter your name" size="large" />
        </Form.Item>

        <Form.Item
          label="Email"
          name="email"
          rules={[
            { required: true, message: 'Please enter your email!' },
            { type: 'email', message: 'Enter a valid email!' },
          ]}
        >
          <Input placeholder="your@email.com" size="large" />
        </Form.Item>

        <Form.Item
          label="Message"
          name="message"
          rules={[{ required: true, message: 'Please enter a message!' }]}
        >
          <TextArea rows={4} placeholder="Your message..." />
        </Form.Item>

        <Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            icon={<SendOutlined />}
            size="large"
            block
          >
            Send
          </Button>
        </Form.Item>
      </Form>
    </Card>
  )
}

export default AntdForm
