import { Navbar, Nav, Container } from 'react-bootstrap'

const BootstrapHeader = () => {
  return (
    <Navbar bg="primary" variant="dark" expand="lg" className="mb-4">
      <Container>
        <Navbar.Brand href="#home" style={{ fontWeight: 700 }}>
          Bootstrap Demo
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link href="#home">🏠 Home</Nav.Link>
            <Nav.Link href="#about">ℹ️ About Us</Nav.Link>
            <Nav.Link href="#contact">📧 Contacts</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default BootstrapHeader
