import { Card, Row, Col, Button, Badge } from "react-bootstrap";

export default function CandidateArea({ candidate, hand, timer, isTimeout, onGuess, children }) {
  // Sort hand by bad_luck_index
  const sortedHand = [...hand].sort((a, b) => a.bad_luck_index - b.bad_luck_index);
  const n = sortedHand.length;

  // Build slot labels
  const slotLabels = [];
  if (n > 0) {
    slotLabels.push(`Bad luck index is less than ${sortedHand[0].bad_luck_index}`);
  } else {
    slotLabels.push("Bad luck index is less than …");
  }
  for (let i = 1; i < n; i++) {
    const low = sortedHand[i - 1].bad_luck_index;
    const high = sortedHand[i].bad_luck_index;
    slotLabels.push(`Bad luck index is between ${low} and ${high}`);
  }
  if (n > 0) {
    slotLabels.push(`Bad luck index is more than ${sortedHand[n - 1].bad_luck_index}`);
  }

  return (
    <Card className="shadow-lg mb-4 border-3 border-primary bg-light" style={{ borderRadius: 18 }}>
      <Card.Header className="bg-primary text-white" style={{ borderTopLeftRadius: 18, borderTopRightRadius: 18 }}>
        <h4 className="mb-0">New Situation <Badge bg="warning" text="dark">Guess!</Badge></h4>
      </Card.Header>
      <Card.Body>
        <Row>
          <Col md={6} className="text-center mb-3 mb-md-0 d-flex align-items-center justify-content-center">
            <img
              src={candidate.image_url}
              alt={candidate.name}
              className="img-fluid rounded border border-3 border-warning"
              style={{ maxHeight: "300px", background: "#fffbe6" }}
            />
          </Col>
          <Col md={6}>
            <h5 className="fw-bold text-primary">{candidate.name}</h5>
            <p className="small text-muted mb-2">{candidate.description}</p>
            {children}
            <p className="mb-2 mt-3 fw-semibold text-secondary">Place this card among your hand:</p>
            <div className="d-grid gap-2">
              {slotLabels.map((label, slotIndex) => (
                <Button
                  key={slotIndex}
                  variant="outline-primary"
                  className="fw-bold border-2 guess-btn"
                  style={{ background: "linear-gradient(90deg, #e0e7ff 0%, #fffbe6 100%)" }}
                  onClick={() => onGuess(slotIndex)}
                  disabled={isTimeout}
                >
                  {label}
                </Button>
              ))}
            </div>
          </Col>
        </Row>
      </Card.Body>
    </Card>
  );
} 