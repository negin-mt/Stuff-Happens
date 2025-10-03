import { useState, useEffect } from "react";
import { Card, Button, Spinner } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { useHistory } from "../../contexts/HistoryContext";
import HistoryItem from "./HistoryItem";
import InitialCards from "./InitialCards";

export default function HistoryList() {
  const { auth } = useAuth();
  const { history, loading, error, fetchHistory } = useHistory();
  const [showInitialCards, setShowInitialCards] = useState(false);

  useEffect(() => {
    if (auth.isAuthenticated) {
      fetchHistory();
    }
  }, [auth.isAuthenticated, fetchHistory]);

  if (!auth.isAuthenticated) {
    return (
      <Card className="shadow-lg border-0">
        <Card.Body className="text-center p-5">
          <h2 className="mb-4">🔒 Login Required</h2>
          <p className="mb-4">Please log in to view your game history.</p>
          <Button as={Link} to="/login" variant="primary" size="lg">
            Log In
          </Button>
        </Card.Body>
      </Card>
    );
  }

  if (loading) {
    return (
      <div className="text-center p-5">
        <Spinner animation="border" role="status" variant="primary">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
        <p className="mt-3">Loading your game history...</p>
      </div>
    );
  }

  if (error) {
    return (
      <Card className="shadow-lg border-0">
        <Card.Body className="text-center p-5">
          <h2 className="text-danger mb-4">⚠️ Error</h2>
          <p className="mb-4">{error}</p>
          <Button onClick={fetchHistory} variant="primary" size="lg">
            Retry
          </Button>
        </Card.Body>
      </Card>
    );
  }

  if (!history || history.length === 0) {
    return (
      <Card className="shadow-lg border-0">
        <Card.Body className="text-center p-5">
          <h2 className="mb-4">📜 No Games Yet</h2>
          <p className="mb-4">You haven't played any games yet. Start a new game to begin your adventure!</p>
          <Button as={Link} to="/game" variant="primary" size="lg">
            Start a New Game
          </Button>
        </Card.Body>
      </Card>
    );
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="mb-0">📜 Game History</h2>
        <Button
          variant="outline-primary"
          onClick={() => setShowInitialCards(!showInitialCards)}
        >
          {showInitialCards ? "Hide Initial Cards" : "Show Initial Cards"}
        </Button>
      </div>

      {showInitialCards && <InitialCards />}

      <div className="row g-4">
        {history.map((game) => (
          <div key={game.id} className="col-md-6 col-lg-4">
            <HistoryItem game={game} />
          </div>
        ))}
      </div>
    </div>
  );
} 