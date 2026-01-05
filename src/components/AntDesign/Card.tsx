import { Card, Button } from 'antd'
import { HeartOutlined, ShareAltOutlined } from '@ant-design/icons'

const { Meta } = Card

interface AntdCardProps {
  title: string
  description: string
  image: string
}

const AntdCard = ({ title, description, image }: AntdCardProps) => {
  return (
    <Card
      hoverable
      style={{
        width: '100%',
        maxWidth: 380,
        borderRadius: 16,
        overflow: 'hidden',
        boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
        border: 'none',
      }}
      cover={
        <img
          alt={title}
          src={image}
          style={{ height: 220, objectFit: 'cover' }}
        />
      }
      actions={[
        <Button
          key="like"
          type="text"
          icon={<HeartOutlined />}
          style={{ color: '#ff4d4f' }}
        >
          Like
        </Button>,
        <Button
          key="share"
          type="text"
          icon={<ShareAltOutlined />}
          style={{ color: '#1890ff' }}
        >
          Share
        </Button>,
      ]}
      bodyStyle={{ padding: '20px' }}
    >
      <Meta
        title={
          <span style={{ fontWeight: 700, fontSize: '1.1rem' }}>{title}</span>
        }
        description={
          <span style={{ color: 'rgba(0,0,0,0.6)', lineHeight: 1.6 }}>
            {description}
          </span>
        }
      />
    </Card>
  )
}

export default AntdCard
