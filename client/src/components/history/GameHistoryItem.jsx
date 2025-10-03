import { Card } from "react-bootstrap";
import RoundCards from "./RoundCards";

export default function GameHistoryItem({ game, displayIndex }) {
  const formatDate = (dateString) => {
    // Convert 'YYYY-MM-DD HH:mm:ss' to 'YYYY-MM-DDTHH:mm:ssZ' to treat as UTC
    const utcString = dateString.replace(' ', 'T') + 'Z';
    return new Date(utcString).toLocaleString("en-GB", {
      timeZone: "Europe/Rome",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false
    }).replace(",", "");
  };

  // Calculate total cards including initial cards
  const totalCards = 3 + game.rounds.length; // Sum of initial cards and game rounds

  return (
    <Card className="shadow-sm border-0 mb-4">
      <Card.Header 
        className="d-flex justify-content-between align-items-center p-3"
        style={{ background: "linear-gradient(to right, #4a00e0, #8e2de2)" }}
      >
        <div>
          <span className="text-white fw-bold">Game #{displayIndex}</span>
          <span className="ms-3 text-white-50">{formatDate(game.endedAt)}</span>
        </div>
        <div>
          <span className={`badge ${game.outcome === 'won' ? "bg-success" : "bg-danger"} p-2`}>
            {game.outcome === 'won' ? "🏆 Won" : "💔 Lost"}
          </span>
        </div>
      </Card.Header>
      <Card.Body className="p-4">
        <div className="mb-4">
          <h5 className="mb-3 text-primary">
            <span className="me-2">🎴</span>
            Starting Cards
          </h5>
          <div className="d-flex flex-wrap gap-2">
            {game.initialCards.map((card, index) => (
              <span
                key={index}
                className="badge p-2"
                style={{ 
                  fontSize: "0.9rem",
                  background: "linear-gradient(to right, #4a00e0, #8e2de2)",
                  color: "white"
                }}
              >
                {card.cardName}
              </span>
            ))}
          </div>
        </div>
        
        <div className="mb-3">
          <h5 className="mb-3 text-primary">
            <span className="me-2">🔄</span>
            Game Rounds
          </h5>
          <RoundCards rounds={game.rounds} />
        </div>

        <div className="mt-4 pt-3 border-top">
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <span className="text-muted">Total Cards:</span>
              <span className="ms-2 fw-bold text-primary">{totalCards}</span>
            </div>
            <div>
              <span className="text-muted">Rounds Played:</span>
              <span className="ms-2 fw-bold text-primary">{game.rounds.length}</span>
            </div>
          </div>
        </div>
      </Card.Body>
    </Card>
  );
} 