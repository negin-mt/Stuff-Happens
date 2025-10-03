import { Alert } from "react-bootstrap";

const resultMessages = {
  correct: {
    variant: "success",
    title: "✅ Correct!",
    text: "You placed the card in the right position!"
  },
  wrong: {
    variant: "danger",
    title: "❌ Wrong!",
    text: "You placed the card in the wrong position."
  },
  timeout: {
    variant: "warning",
    title: "⏰ Time's Up!",
    text: "You ran out of time before making a choice. Try to be quicker next round!"
  }
};

export default function DemoSummaryResult({ resultType }) {
  if (!resultType) return null;
  const msg = resultMessages[resultType];
  return (
    <Alert variant={msg.variant} className="mb-4" style={{ fontSize: "1.15rem", fontWeight: 600, borderRadius: "1rem", boxShadow: "0 2px 8px rgba(0,0,0,0.07)" }}>
      <span style={{ fontSize: "1.5rem" }}>{msg.title}</span>
      <div>{msg.text}</div>
    </Alert>
  );
} 