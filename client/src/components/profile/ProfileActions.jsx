import { Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

export default function ProfileActions({ onLogout }) {
  const navigate = useNavigate();
  const handleLogout = () => {
    onLogout();
    navigate("/login");
  };
  return (
    <div className="mt-4 d-flex justify-content-center gap-3">
      <Button
        variant="info"
        size="lg"
        className="px-4 py-2 text-white"
        onClick={() => navigate("/game")}
      >
        Start a Game
      </Button>
      <Button
        variant="warning"
        size="lg"
        className="px-4 py-2 text-white"
        onClick={() => navigate("/history")}
      >
        View History
      </Button>
      <Button
        variant="danger"
        size="lg"
        className="px-4 py-2"
        onClick={handleLogout}
      >
        Logout
      </Button>
    </div>
  );
} 