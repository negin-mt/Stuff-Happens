import { Row, Col, Card, Badge } from "react-bootstrap";
import { FaSuitcaseRolling } from "react-icons/fa";

export default function HandGrid({ hand }) {
  if (!hand || hand.length === 0) return null;

  const minIndex = Math.min(...hand.map(c => c.bad_luck_index));
  const maxIndex = Math.max(...hand.map(c => c.bad_luck_index));

  return (
    <Row xs={1} md={3} className="g-4 mb-4">
      {hand.map((c) => (
        <Col key={c.id}>
          <Card
            className="h-100 shadow-lg border-0 hand-card"
            style={{
              borderRadius: 28,
              background: "linear-gradient(135deg, #fef6e4 0%, #e0e7ff 100%)",
              position: "relative",
              overflow: "hidden",
              minHeight: 370,
            }}
          >
            <div style={{
              position: "absolute",
              top: 0, left: 0, right: 0,
              height: 10,
              background: "linear-gradient(90deg, #0d6efd 0%, #f9d423 100%)"
            }} />
            <Card.Img
              variant="top"
              src={c.image_url}
              alt={c.name}
              style={{
                objectFit: "cover",
                height: "160px",
                borderTopLeftRadius: 28,
                borderTopRightRadius: 28,
                borderBottom: "2px solid #0d6efd",
                filter: "brightness(0.97)",
              }}
            />
            <Card.Body style={{ padding: "1.5rem" }}>
              <Card.Title
                as="h5"
                className="mb-2 text-primary fw-bold d-flex align-items-center justify-content-between"
                style={{ fontSize: "1.25rem" }}
              >
                <span style={{ display: "flex", alignItems: "flex-start" }}>
                  <span style={{ width: 24, display: "inline-flex", justifyContent: "center", marginRight: 8 }}>
                    <FaSuitcaseRolling style={{ color: "#0d6efd" }} />
                  </span>
                  <span style={{ display: "inline-block", textAlign: "left" }}>
                    {c.name}
                  </span>
                </span>
                {c.bad_luck_index === minIndex && (
                  <Badge bg="success" pill>Lowest</Badge>
                )}
                {c.bad_luck_index === maxIndex && (
                  <Badge bg="danger" pill>Highest</Badge>
                )}
              </Card.Title>
              <Card.Text className="small text-dark" style={{ minHeight: 48, fontSize: "1.05rem" }}>
                {c.description}
              </Card.Text>
            </Card.Body>
            <Card.Footer className="bg-white border-0 d-flex align-items-center justify-content-between" style={{ borderBottomLeftRadius: 28, borderBottomRightRadius: 28, fontSize: "1.1rem", padding: "1rem" }}>
              <span className="fw-bold text-secondary">
                Bad luck index:
              </span>
              <Badge bg="info" className="fs-6 ms-2" style={{ fontSize: 18 }}>{c.bad_luck_index}</Badge>
            </Card.Footer>
          </Card>
        </Col>
      ))}
    </Row>
  );
}
