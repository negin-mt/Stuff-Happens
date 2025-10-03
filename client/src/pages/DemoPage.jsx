// client/src/pages/DemoPage.jsx

import { Container } from "react-bootstrap";
import DemoGame from "../components/demo/DemoGame";

export default function DemoPage() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #f8fafc 0%, #e0e7ff 40%, #fbc2eb 80%, #a1c4fd 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem"
      }}
    >
      <Container className="d-flex justify-content-center align-items-center">
        <div style={{ width: "100%", maxWidth: "1200px" }}>
          <DemoGame />
        </div>
      </Container>
    </div>
  );
}
