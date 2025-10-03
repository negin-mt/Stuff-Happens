import { Card } from "react-bootstrap";
import InstructionTitle from "./InstructionTitle";
import InstructionList from "./InstructionList";

export default function LandingInstructions() {
  return (
    <Card
      className="mb-4 shadow-lg border-0"
      style={{
        background: "linear-gradient(135deg, #FFD600 0%, #FF6F00 20%, #FF3CAC 50%, #4a00e0 80%, #8e2de2 100%)",
        borderRadius: "1.5rem",
        boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.18)",
        padding: "2rem 2rem 1.5rem 2rem",
      }}
    >
      <Card.Body>
        <InstructionTitle />
        <InstructionList />
      </Card.Body>
    </Card>
  );
} 