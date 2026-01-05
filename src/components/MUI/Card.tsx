import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  CardActions,
  Button,
} from '@mui/material'
import FavoriteIcon from '@mui/icons-material/Favorite'
import ShareIcon from '@mui/icons-material/Share'

interface MUICardProps {
  title: string
  description: string
  image: string
}

const MUICard = ({ title, description, image }: MUICardProps) => {
  return (
    <Card
      sx={{
        width: '100%',
        maxWidth: 380,
        borderRadius: 4,
        boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
        transition: 'all 0.3s ease-in-out',
        '&:hover': {
          transform: 'translateY(-5px)',
          boxShadow: '0 12px 32px rgba(0,0,0,0.2)',
        },
      }}
    >
      <CardMedia component="img" height="220" image={image} alt={title} />
      <CardContent sx={{ p: 3 }}>
        <Typography
          gutterBottom
          variant="h5"
          component="div"
          fontWeight={800}
          sx={{ mb: 1 }}
        >
          {title}
        </Typography>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ lineHeight: 1.7 }}
        >
          {description}
        </Typography>
      </CardContent>
      <CardActions sx={{ px: 3, pb: 3, pt: 0 }}>
        <Button
          size="medium"
          startIcon={<FavoriteIcon />}
          color="error"
          sx={{
            mr: 1,
            borderRadius: 2,
            textTransform: 'none',
            fontWeight: 600,
          }}
        >
          Like
        </Button>
        <Button
          size="medium"
          startIcon={<ShareIcon />}
          color="primary"
          sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 600 }}
        >
          Share
        </Button>
      </CardActions>
    </Card>
  )
}

export default MUICard
