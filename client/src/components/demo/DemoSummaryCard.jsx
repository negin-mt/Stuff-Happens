import { Card } from "react-bootstrap";

export default function DemoSummaryCard({ card }) {
  return (
    <Card className="h-100 shadow-sm">
      {card.image_url && (
        <Card.Img
          variant="top"
          src={card.image_url}
          alt={card.name}
          style={{ maxHeight: 180, objectFit: "contain", background: "#f8fafc" }}
        />
      )}
      <Card.Body>
        <Card.Title style={{ color: "#4a00e0" }}>{card.name}</Card.Title>
        <Card.Text className="text-muted mb-0">
          Bad Luck Index: <b>{card.bad_luck_index}</b>
        </Card.Text>
      </Card.Body>
    </Card>
  );
} 