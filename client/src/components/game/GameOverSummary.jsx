import { Container, Card, Button } from "react-bootstrap";

export default function GameOverSummary({ outcome, collectedCount, misses, navigate }) {
  return (
    <Container className="mt-5 text-center">
      <Card className="p-4 shadow-lg border-0" style={{ maxWidth: 480, margin: "0 auto" }}>
        <Card.Title as="h2" className="mb-3" style={{ fontSize: "2rem" }}>
          {outcome === "win" ? "🏆 You Won!" : "💀 Game Over"}
        </Card.Title>
        <Card.Body>
          <p style={{ fontSize: "1.1rem" }}>
            <strong>Outcome:</strong> {outcome.toUpperCase()}<br />
            <strong>Cards collected:</strong> {collectedCount}<br />
            <strong>Rounds missed:</strong> {misses}
          </p>
          <Button size="lg" variant="primary" onClick={() => navigate("/history")} style={{ minWidth: 200, fontWeight: "bold" }}>
            View Your History
          </Button>
        </Card.Body>
      </Card>
    </Container>
  );
} 