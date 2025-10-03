import { Card, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

export default function RoundResult({ result, gameOver, outcome, onNextRound }) {
  const navigate = useNavigate();

  return (
    <Card
      className="p-4 shadow-lg mb-4"
      border={result.isTimeout ? "warning" : result.wasCorrect ? "success" : "danger"}
      style={{ maxWidth: 480, margin: "0 auto", marginTop: 40, textAlign: "center" }}
    >
      <Card.Title as="h2" className="mb-3" style={{ fontSize: "2rem" }}>
        {gameOver
          ? (outcome === "win"
              ? "🏆 Congratulations!"
              : "💀 Game Over!")
          : result.isTimeout
            ? "⏰ Time's up!"
            : result.wasCorrect
              ? "🎉 Well done!"
              : "❌ Oops!"}
      </Card.Title>
      <Card.Text className="mb-4" style={{ fontSize: "1.2rem" }}>
        {gameOver
          ? (outcome === "win"
              ? "Congratulations! You collected all 6 cards and won the game! 🎉\nSee your achievement in your game history."
              : "Game Over! You missed 3 times. Don't worry, every great traveler faces setbacks. Review your journey in your game history!")
          : result.isTimeout
            ? "You didn't make a choice in time. Take a breath and get ready for the next round."
            : result.wasCorrect
              ? "You placed the card correctly. Ready for the next challenge?"
              : "That wasn't the right spot. Don't worry, you'll get the next one! Ready to try again?"}
      </Card.Text>
      {gameOver ? (
        <Button size="lg" variant="primary" onClick={() => navigate("/history")} style={{ minWidth: 200, fontWeight: "bold" }}>
          View Your History
        </Button>
      ) : (
        <Button
          size="lg"
          variant={result.isTimeout ? "warning" : result.wasCorrect ? "success" : "danger"}
          onClick={onNextRound}
          style={{ minWidth: 200, fontWeight: "bold" }}
        >
          I'm Ready!
        </Button>
      )}
    </Card>
  );
} 