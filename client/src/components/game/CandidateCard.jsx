// client/src/components/game/CandidateCard.jsx

import { Card, Row, Col, Button, ProgressBar } from "react-bootstrap";

export default function CandidateCard({ candidate, hand, timer, isTimeout, onGuess }) {
  // 1) Always work with a sorted copy of hand by bad_luck_index
  const sortedHand = [...hand].sort((a, b) => a.bad_luck_index - b.bad_luck_index);
  const n = sortedHand.length;

  // 2) Build labels for each slot:
  //    Slot 0:  "Bad luck index is less than v₀"
  //    Slot i:  "Bad luck index is between vᵢ₋₁ and vᵢ"
  //    Slot n:  "Bad luck index is more than vₙ₋₁"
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
    <Card className="shadow-sm mb-4">
      <Card.Header>
        <h4 className="mb-0">New Situation</h4>
      </Card.Header>
      <Card.Body>
        <Row>
          {/* Left column: image of the new situation */}
          <Col md={6} className="text-center mb-3 mb-md-0">
            <img
              src={candidate.image_url}
              alt={candidate.name}
              className="img-fluid rounded"
              style={{ maxHeight: "240px" }}
            />
          </Col>

          {/* Right column: name, description, timer, and slot-buttons */}
          <Col md={6}>
            <h5>{candidate.name}</h5>
            <p className="small text-muted">{candidate.description}</p>

            <div className="mb-2">
              <ProgressBar 
                now={(timer / 30) * 100} 
                label={`${timer}s`} 
                animated={!isTimeout}
                variant={isTimeout ? "danger" : "primary"}
              />
            </div>

            {isTimeout ? (
              <div className="alert alert-danger">
                Time's up! You didn't make a choice in time.
              </div>
            ) : (
              <>
                <p className="mb-2">Place this card among your hand:</p>
                <div className="d-grid gap-2">
                  {/* Render one button per slot label */}
                  {slotLabels.map((label, slotIndex) => (
                    <Button
                      key={slotIndex}
                      variant="outline-primary"
                      onClick={() => {
                        console.log("Client button clicked, guessSlot =", slotIndex);
                        onGuess(slotIndex);
                      }}
                      disabled={isTimeout}
                    >
                      {label}
                    </Button>
                  ))}
                </div>
              </>
            )}
          </Col>
        </Row>
      </Card.Body>
    </Card>
  );
}
