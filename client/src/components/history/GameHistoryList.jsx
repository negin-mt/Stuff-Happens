import { Card } from "react-bootstrap";
import GameHistoryItem from "./GameHistoryItem";

export default function GameHistoryList({ games }) {
  return (
    <div className="d-flex flex-column gap-4">
      {games.map((game, idx) => (
        <GameHistoryItem
          key={game.gameId}
          game={game}
          displayIndex={games.length - idx}
        />
      ))}
    </div>
  );
} 