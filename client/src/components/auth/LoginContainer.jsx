import { Container, Row, Col } from "react-bootstrap";
import LoginHeader from "./LoginHeader";
import LoginForm from "./LoginForm";

export default function LoginContainer({ onLoginSuccess }) {
  return (
    <Container className="mt-5">
      <Row className="justify-content-center">
        <Col md={6}>
          <LoginHeader />
          <LoginForm onLoginSuccess={onLoginSuccess} />
        </Col>
      </Row>
    </Container>
  );
} 