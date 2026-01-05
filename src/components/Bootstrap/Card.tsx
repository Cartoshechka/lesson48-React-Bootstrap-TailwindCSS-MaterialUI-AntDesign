import { Card as BsCard, Button } from 'react-bootstrap'

interface BootstrapCardProps {
  title: string
  description: string
  image: string
}

const BootstrapCard = ({ title, description, image }: BootstrapCardProps) => {
  return (
    <BsCard
      style={{ width: '100%', maxWidth: '24rem', transition: 'all 0.3s ease' }}
      className="shadow-lg border-0 rounded-4 hover-card h-100"
    >
      <BsCard.Img
        variant="top"
        src={image}
        style={{ height: '220px', objectFit: 'cover' }}
        className="rounded-top-4"
      />
      <BsCard.Body className="p-4">
        <BsCard.Title className="fw-bold mb-3 fs-4">{title}</BsCard.Title>
        <BsCard.Text className="text-muted mb-4" style={{ lineHeight: '1.6' }}>
          {description}
        </BsCard.Text>
        <div className="d-flex gap-2">
          <Button
            variant="outline-danger"
            className="rounded-pill px-3 fw-semibold d-flex align-items-center gap-1"
          >
            ❤️ Like
          </Button>
          <Button
            variant="outline-primary"
            className="rounded-pill px-3 fw-semibold d-flex align-items-center gap-1"
          >
            🔗 Share
          </Button>
        </div>
      </BsCard.Body>
    </BsCard>
  )
}

export default BootstrapCard
