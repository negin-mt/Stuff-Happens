import { Navbar, Container, Nav } from "react-bootstrap";
import { Link, useLocation } from "react-router-dom";

export default function PageLayout({ children, onLogout, auth }) {
  const location = useLocation();
  return (
    <div className="min-vh-100 d-flex flex-column">
      <Navbar
        expand="lg"
        variant="dark"
        className="mb-4 rounded-bottom shadow-sm"
        style={{ background: "linear-gradient(to right, #4a00e0, #8e2de2)" }}
      >
        <Container>
          <Navbar.Brand as={Link} to="/" className="fw-bold" style={{ marginLeft: "-8rem" }}>
            ✈️ Stuff Happens
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              {auth.isAuthenticated ? (
                <>
                  <Nav.Link as={Link} to="/profile" className="text-white">
                    Profile
                  </Nav.Link>
                  <Nav.Link as={Link} to="/game" className="text-white">
                    Game
                  </Nav.Link>
                  <Nav.Link as={Link} to="/history" className="text-white">
                    History
                  </Nav.Link>
                  <Nav.Link onClick={onLogout} className="text-white">
                    Logout
                  </Nav.Link>
                </>
              ) : (
                location.pathname !== "/login" && (
                  <Nav.Link as={Link} to="/login" className="text-white">
                    Login
                  </Nav.Link>
                )
              )}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
      <Container className="flex-grow-1">{children}</Container>
    </div>
  );
} 