import { Row, Col, Badge } from "react-bootstrap";

export default function GameStats({ misses, handCount, isDemo = false }) {
  return (
    <Row className="mb-4">
      <Col md={12}>
        <div
          className="d-flex flex-column flex-md-row align-items-md-center justify-content-between p-3 shadow-sm"
          style={{
            background: "linear-gradient(90deg, #e0e7ff 0%, #fef9c3 100%)",
            borderRadius: 16,
            minHeight: 60,
          }}
        >
          <div>
            <span className="fs-3 fw-bold text-primary">Your Adventure</span>
            <div className="text-secondary small mt-1">
              {isDemo ? (
                <>Try to place the new card in the correct spot among the three starting cards, based on its bad luck index. See how well you can judge the order of these tricky travel mishaps!</>
              ) : (
                <>Place each new situation in the right order by bad luck index. Collect 6 cards to win, or miss 3 times to lose!</>
              )}
            </div>
          </div>
          {!isDemo && (
            <span>
              <Badge bg={misses < 3 ? "warning" : "danger"} className="me-3 fs-6">
                Misses: <span className="fw-bold">{misses}</span> / 3
              </Badge>
              <Badge bg="success" className="fs-6">
                Cards in hand: <span className="fw-bold">{handCount}</span> / 6
              </Badge>
            </span>
          )}
        </div>
      </Col>
    </Row>
  );
}
