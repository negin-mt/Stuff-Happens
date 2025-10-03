import { useState } from "react";
import { Form, Button, Card, Alert } from "react-bootstrap";
import axios from "axios";

export default function LoginForm({ onLoginSuccess }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    axios
      .post("/api/login", { username, password }, { withCredentials: true })
      .then((res) => {
        if (res.data.success) {
          onLoginSuccess(res.data.user);
        } else {
          setError(res.data.message);
        }
      })
      .catch((error) => {
        if (error.response && error.response.data && error.response.data.message) {
          setError(error.response.data.message);
        } else {
          setError("Login failed (server error)");
        }
      });
  };

  return (
    <Card
      className="shadow-lg border-0"
      style={{
        borderRadius: "1.5rem",
        background: "linear-gradient(135deg, #f8fafc 80%, #e0e7ff 100%)",
        boxShadow: "0 4px 24px rgba(76, 0, 255, 0.08)",
        border: "4px solid transparent",
        backgroundClip: "padding-box",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          borderRadius: "1.5rem",
          padding: 0,
          border: "4px solid",
          borderImage: "linear-gradient(90deg, #4a00e0, #8e2de2) 1",
          pointerEvents: "none",
        }}
      />
      <Card.Body className="p-4 position-relative" style={{ zIndex: 1 }}>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>👤 Username</Form.Label>
            <Form.Control
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              autoFocus
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>🔑 Password</Form.Label>
            <Form.Control
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </Form.Group>
          {error && <Alert variant="danger">{error}</Alert>}
          <Button
            type="submit"
            className="w-100 py-2 fw-bold border-0"
            style={{
              background: "linear-gradient(90deg, #4a00e0, #8e2de2)",
              color: "#fff",
              fontSize: "1.15rem",
              borderRadius: "2rem",
              boxShadow: "0 2px 8px rgba(76, 0, 255, 0.12)",
              letterSpacing: "0.03em",
            }}
          >
            🔐 Log In
            </Button>
        </Form>
      </Card.Body>
    </Card>
  );
}
