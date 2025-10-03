import { Row, Col, Spinner } from "react-bootstrap";

export default function LoadingSpinner() {
  return (
    <Row className="justify-content-center mb-4">
      <Col md={6} className="text-center">
        <Spinner animation="border" role="status" />
        <div className="mt-2">Loading…</div>
      </Col>
    </Row>
  );
} 