import { Navbar, Nav, Container, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

export default function AppNavbar({ onLogout }) {
  const navigate = useNavigate();
  return (
    <Navbar
      expand="lg"
      className="mb-4 rounded-bottom shadow-lg navbar-dark"
      style={{
        background:
          "linear-gradient(90deg, #FFD600 0%, #FF6F00 20%, #FF3CAC 50%, #4a00e0 80%, #8e2de2 100%)",
      }}
    >
      <Container>
        <Navbar.Brand
          style={{
            cursor: "pointer",
            fontWeight: "bold",
            fontSize: "2rem",
            marginLeft: "-3rem",
            textShadow: "1px 2px 8px rgba(0,0,0,0.18)",
            letterSpacing: "1px",
            display: "flex",
            alignItems: "center",
          }}
          onClick={() => navigate("/")}
        >
          ✈️ <span className="ms-2">Stuff Happens</span>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link className="fw-bold text-white" onClick={() => navigate("/game")}>Game</Nav.Link>
            <Nav.Link className="fw-bold text-white" onClick={() => navigate("/history")}>History</Nav.Link>
          </Nav>
          <Button
            variant="light"
            className="px-4 py-2 rounded-pill fw-bold ms-2"
            style={{
              background: "rgba(255,255,255,0.12)",
              color: "#4a00e0",
              boxShadow: "0 2px 8px 0 rgba(0,0,0,0.10)",
              transition: "background 0.2s, box-shadow 0.2s, color 0.2s",
            }}
            onMouseOver={e => {
              e.currentTarget.style.background = "#FFD600";
              e.currentTarget.style.color = "#4a00e0";
              e.currentTarget.style.boxShadow = "0 4px 16px 0 rgba(255,214,0,0.25)";
            }}
            onMouseOut={e => {
              e.currentTarget.style.background = "rgba(255,255,255,0.12)";
              e.currentTarget.style.color = "#4a00e0";
              e.currentTarget.style.boxShadow = "0 2px 8px 0 rgba(0,0,0,0.10)";
            }}
            onClick={onLogout}
          >
            🚪 Log Out
          </Button>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
} 