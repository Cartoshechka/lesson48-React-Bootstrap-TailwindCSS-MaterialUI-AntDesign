import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material'
import HomeIcon from '@mui/icons-material/Home'
import InfoIcon from '@mui/icons-material/Info'
import ContactMailIcon from '@mui/icons-material/ContactMail'

const MUIHeader = () => {
  return (
    <AppBar position="static" sx={{ mb: 4 }}>
      <Toolbar>
        <Typography
          variant="h6"
          component="div"
          sx={{ flexGrow: 1, fontWeight: 700 }}
        >
          Material UI Demo
        </Typography>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button color="inherit" startIcon={<HomeIcon />}>
            Home
          </Button>
          <Button color="inherit" startIcon={<InfoIcon />}>
            About Us
          </Button>
          <Button color="inherit" startIcon={<ContactMailIcon />}>
            Contacts
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  )
}

export default MUIHeader
