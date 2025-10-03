import { Card, Button, Container } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import DemoSummarySection from "./DemoSummarySection";
import DemoSummaryResult from "./DemoSummaryResult";

export default function DemoSummary({ initialCards, chosenCard, missedCard, resultType, onStartNew, allCards }) {
  const navigate = useNavigate();
  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #f8fafc 0%, #e0e7ff 40%, #fbc2eb 80%, #a1c4fd 100%)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "2rem"
    }}>
      <Container className="d-flex justify-content-center align-items-center" style={{ minHeight: "80vh" }}>
        <Card className="p-4 shadow-lg mb-4 w-100" style={{
          maxWidth: 900,
          borderRadius: "2rem",
          background: "rgba(255,255,255,0.75)",
          boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.18)",
          backdropFilter: "blur(8px)",
          border: "1px solid rgba(255,255,255,0.3)"
        }}>
          <Card.Title as="h2" className="mb-4" style={{ fontSize: "2.3rem", color: "#4a00e0", fontWeight: 800, letterSpacing: 1 }}>
            <span role="img" aria-label="summary">📋</span> Demo Game Summary
          </Card.Title>
          <p className="mb-4" style={{ fontSize: "1.18rem", color: "#444", fontWeight: 500 }}>
            Here are the cards you collected this round. Review your situations and try again to improve your score!
          </p>
          <DemoSummaryResult resultType={resultType} />
          <DemoSummarySection
            title="Initial Cards"
            icon="🃏"
            cards={initialCards}
            emptyText="No initial cards."
          />
          <DemoSummarySection
            title="Cards Won"
            icon="🏆"
            cards={allCards}
            emptyText="No cards won."
          />
          <div className="d-flex justify-content-center gap-3 mt-4">
            <Button
              size="lg"
              variant="primary"
              onClick={onStartNew}
              style={{
                minWidth: 180,
                fontWeight: "bold",
                borderRadius: "0.75rem",
                boxShadow: "0 2px 8px rgba(74,0,224,0.08)",
                background: "linear-gradient(90deg, #4a00e0, #8e2de2)",
                border: "none"
              }}
            >
              <span role="img" aria-label="restart">🔄</span> Start New Game
            </Button>
            <Button
              size="lg"
              variant="outline-secondary"
              onClick={() => navigate("/")}
              style={{
                minWidth: 120,
                fontWeight: "bold",
                borderRadius: "0.75rem",
                border: "2px solid #bdbdbd"
              }}
            >
              <span role="img" aria-label="exit">🚪</span> Exit
            </Button>
          </div>
        </Card>
      </Container>
      <style>{`
        .demo-summary-card-hover:hover {
          transform: translateY(-6px) scale(1.04);
          box-shadow: 0 8px 32px 0 rgba(74,0,224,0.12);
        }
      `}</style>
    </div>
  );
} 