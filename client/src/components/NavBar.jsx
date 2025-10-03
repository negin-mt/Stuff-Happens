import { Navbar, Nav, Container, Button } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

export default function NavBar({ auth, setAuth }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    axios
      .post("/api/logout", {}, { withCredentials: true })
      .then(() => {
        setAuth({ isAuthenticated: false, user: null, loading: false });
        navigate("/login");
      })
      .catch((err) => console.error("Logout error:", err));
  };

  return (
    <Navbar bg="dark" variant="dark" expand="md" className="shadow-sm">
      <Container>
        <Navbar.Brand as={Link} to="/">
          Travel Stuff Happens
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="main-nav" />
        <Navbar.Collapse id="main-nav">
          <Nav className="me-auto">
            {auth.isAuthenticated ? (
              <>
                <Nav.Link as={Link} to="/game">
                  Game
                </Nav.Link>
                <Nav.Link as={Link} to="/history">
                  History
                </Nav.Link>
              </>
            ) : (
              <>
                <Nav.Link as={Link} to="/login">
                  Login
                </Nav.Link>
                <Nav.Link as={Link} to="/demo">
                  Demo
                </Nav.Link>
              </>
            )}
          </Nav>
          {auth.isAuthenticated && (
            <Button variant="outline-light" onClick={handleLogout}>
              Log Out
            </Button>
          )}
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
