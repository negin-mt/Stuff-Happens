import { Container, Button, Card } from "react-bootstrap";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import GameHistoryList from "../components/history/GameHistoryList";
import LoadingSpinner from "../components/common/LoadingSpinner";

export default function HistoryPage({ auth, onLogout }) {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchGameHistory = async () => {
      try {
        const response = await axios.get("/api/history", {
          withCredentials: true
        });
        if (response.data.success) {
          setGames(response.data.history);
        } else {
          setError("Failed to load game history");
        }
        setLoading(false);
      } catch (err) {
        console.error("Error fetching history:", err);
        setError("Failed to load game history");
        setLoading(false);
      }
    };

    fetchGameHistory();
  }, []);

  const handleLogout = () => {
    onLogout();
    navigate("/login");
  };

  if (loading) return <LoadingSpinner />;
  if (error) return <div className="text-center text-danger mt-5">{error}</div>;

  return (
    <Container className="py-5">
      <Card className="shadow-lg border-0 mb-4" style={{ background: "linear-gradient(90deg, #FFD600 0%, #4a00e0 60%, #8e2de2 100%)" }}>
        <Card.Body className="p-4">
          <div className="d-flex justify-content-between align-items-center">
            <h2 className="text-white mb-0">🎮 Game History</h2>
            <div className="d-flex gap-3">
              <Button 
                variant="light" 
                onClick={() => navigate("/profile")}
                className="fw-bold"
              >
                👤 Back to Profile
              </Button>
              <Button 
                variant="danger" 
                onClick={handleLogout}
                className="fw-bold"
              >
                🚪 Logout
              </Button>
            </div>
          </div>
        </Card.Body>
      </Card>

      {games.length === 0 ? (
        <Card className="shadow-sm border-0">
          <Card.Body className="text-center p-5">
            <h4 className="text-muted mb-3">No Games Yet</h4>
            <p className="text-muted mb-4">Start your first game to see your history here!</p>
            <Button 
              variant="primary" 
              size="lg"
              onClick={() => navigate("/game")}
              className="px-4"
            >
              Start a Game
            </Button>
          </Card.Body>
        </Card>
      ) : (
        <GameHistoryList games={games} />
      )}
    </Container>
  );
}
