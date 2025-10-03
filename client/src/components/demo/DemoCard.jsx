import { Card } from "react-bootstrap";

export default function DemoCard() {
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
          <span role="img" aria-label="plane">✈️</span> Demo Game
        </Card.Title>
        <div
          style={{
            fontSize: "1rem",
            color: "#888",
            fontStyle: "italic",
            marginBottom: "1.2rem"
          }}
        >
          Single Round Demo
        </div>

        <Card.Text className="mb-4">
          You have 3 initial cards. Place the new card in the correct position based on how bad you think it is!
        </Card.Text>

        {/* Game interface will go here */}
        <div className="game-interface">
          {/* This will be replaced with your actual game interface */}
          <p className="text-muted">Game interface coming soon...</p>
        </div>
      </Card.Body>
    </Card>
  );
} 