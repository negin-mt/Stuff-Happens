import { Row, Col } from "react-bootstrap";
import DemoSummaryCard from "./DemoSummaryCard";

export default function DemoSummarySection({ title, icon, cards, emptyText, colorClass }) {
  return (
    <>
      <div style={{ borderBottom: "2px solid #e0e7ff", margin: "2rem 0 1.5rem 0" }} />
      <h5 className={`mb-3 ${colorClass || 'text-primary'}`} style={{ fontWeight: 700, fontSize: "1.25rem" }}>
        <span role="img" aria-label={title}>{icon}</span> {title}
      </h5>
      <Row className="justify-content-center mb-4">
        {cards && cards.length > 0 ? (
          cards.map((card, idx) => (
            <Col key={card.id || idx} xs={12} sm={6} md={4} className="mb-4">
              <div style={{ transition: "transform 0.2s", borderRadius: "1rem" }} className="demo-summary-card-hover">
                <DemoSummaryCard card={card} />
              </div>
            </Col>
          ))
        ) : (
          <Col xs={12} className="mb-4 text-muted">{emptyText}</Col>
        )}
      </Row>
    </>
  );
} 