import { Card } from "react-bootstrap";

export default function RoundCards({ rounds }) {
  return (
    <div className="d-flex flex-column gap-3">
      {rounds.map((round, index) => (
        <Card key={index} className="border-0" style={{ background: "rgba(74, 0, 224, 0.05)" }}>
          <Card.Body className="p-3">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <h6 className="mb-0 text-primary">Round {round.roundNumber}</h6>
              <span className={`badge ${round.wasCorrect ? "bg-success" : "bg-danger"} p-2`}>
                {round.wasCorrect ? "✅ Won" : "❌ Lost"}
              </span>
            </div>
            <div className="d-flex flex-wrap gap-2">
              <span
                className="badge p-2"
                style={{ 
                  fontSize: "0.9rem",
                  background: "linear-gradient(to right, #4a00e0, #8e2de2)",
                  color: "white"
                }}
              >
                {round.cardName}
              </span>
            </div>
          </Card.Body>
        </Card>
      ))}
    </div>
  );
} 