import { Card } from "react-bootstrap";

export default function HistoryItem({ game }) {
  return (
    <Card className="shadow-lg border-0 h-100">
      <Card.Body>
        <Card.Title className="mb-3">
          Game #{game.id} - {new Date(game.date).toLocaleDateString()}
        </Card.Title>
        <Card.Text>
          <strong>Score:</strong> {game.score}
        </Card.Text>
        <Card.Text>
          <strong>Cards Collected:</strong>
        </Card.Text>
        <ul className="list-unstyled">
          {game.cards.map((card, index) => (
            <li key={index} className="mb-2">
              {card.name} - {card.description}
            </li>
          ))}
        </ul>
      </Card.Body>
    </Card>
  );
} 