import { Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

export default function LandingCard({ auth }) {
  return (
    <Card className="shadow w-100" style={{
      maxWidth: "540px",
      borderRadius: "1.5rem",
      background: "rgba(255,255,255,0.95)",
      boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.18)",
      padding: "2rem"
    }}>
      <Card.Body className="text-center">
        <Card.Title
          as="h1"
          className="fw-bold"
          style={{
            fontSize: "2.2rem",
            color: "#4a00e0",
            marginBottom: "0.5rem"
          }}
        >
          <span role="img" aria-label="plane">✈️</span> Stuff Happens
        </Card.Title>
        <div
          style={{
            fontSize: "1rem",
            color: "#888",
            fontStyle: "italic",
            marginBottom: "1.2rem"
          }}
        >
          Travel &amp; Tourism Edition
        </div>

        {auth.isAuthenticated ? (
          <>
            <Card.Text className="mb-4">
              Welcome, <strong>{auth.user.username}</strong>!
            </Card.Text>

            <div className="d-grid gap-3">
              <Button as={Link} to="/game" variant="primary" size="lg">
                ▶ Start a New Game
              </Button>
              <Button as={Link} to="/history" variant="outline-primary" size="lg">
                📜 Your Game History
              </Button>
            </div>
          </>
        ) : (
          <>
            <Card.Text className="mb-4">
              Play a bad‐luck card game based on traveling!
            </Card.Text>

            <div className="d-grid gap-3">
              <Button as={Link} to="/login" variant="primary" size="lg">
                🔐 Log In
              </Button>
              <Button as={Link} to="/demo" variant="outline-primary" size="lg">
                🎮 Try Demo (One Round)
              </Button>
            </div>
          </>
        )}
      </Card.Body>
    </Card>
  );
}
