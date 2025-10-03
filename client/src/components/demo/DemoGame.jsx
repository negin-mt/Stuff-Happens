import { useState, useEffect, useRef } from "react";
import { Card, Button, Spinner, Container } from "react-bootstrap";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import GameStats from "../game/GameStats";
import HandGrid from "../game/HandGrid";
import CandidateArea from "../game/CandidateArea";
import Timer from "../game/Timer";
import DemoSummary from "./DemoSummary";

export default function DemoGame() {
  const navigate = useNavigate();
  const [initialHand, setInitialHand] = useState(null);
  const [candidate, setCandidate] = useState(null);
  const [timer, setTimer] = useState(30);
  const [loading, setLoading] = useState(true);
  const [result, setResult] = useState(null);
  const [timeUp, setTimeUp] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [misses] = useState(0); // Always 0 for demo
  const [allCards, setAllCards] = useState([]);
  const [chosenCard, setChosenCard] = useState(null);
  const [error, setError] = useState(null);
  const timerRef = useRef(null);
  const actionTakenRef = useRef(false);

  // Start the demo game
  const startDemo = async () => {
    setLoading(true);
    setError(null);
    setResult(null);
    setTimeUp(false);
    setGameOver(false);
    setChosenCard(null);
    setAllCards([]);
    actionTakenRef.current = false;

    try {
      // First get initial cards
      const initialRes = await axios.post("/api/demo/new");
      if (!initialRes.data.success) {
        throw new Error("Failed to get initial cards");
      }
      const sortedInitial = initialRes.data.initialCards.sort(
        (a, b) => a.bad_luck_index - b.bad_luck_index
      );
      setInitialHand(sortedInitial);
      // Then get the candidate card, excluding initial hand IDs
      const excludeIds = sortedInitial.map(card => card.id).join(",");
      const candidateRes = await axios.get(`/api/demo/next?excludeIds=${excludeIds}`);
      if (!candidateRes.data.success) {
        throw new Error("Failed to get candidate card");
      }
      setCandidate(candidateRes.data.card);
      setTimer(30);
      startTimer();
    } catch (err) {
      setError(err.message || "Failed to start demo game");
    } finally {
      setLoading(false);
    }
  };

  // Start the timer
  const startTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    timerRef.current = setInterval(() => {
      setTimer(prev => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          if (!actionTakenRef.current) {
            actionTakenRef.current = true;
            setTimeUp(true);
            handleTimeout();
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  // Handle timeout
  const handleTimeout = async () => {
    if (!candidate) {
      setGameOver(true);
      return;
    }
    try {
      const res = await axios.post("/api/demo/guess", {
        cardId: candidate.id,
        guessSlot: -1,
        initialHand: initialHand.map(card => ({
          id: card.id,
          bad_luck_index: card.bad_luck_index
        }))
      });
      if (res.data.success) {
        const { wasCorrect, actualIndex } = res.data;
        setResult({ wasCorrect, actualIndex, isTimeout: true });
        setChosenCard(candidate);
      }
    } catch (err) {
      setError("Failed to process timeout");
    } finally {
      setGameOver(true);
      setCandidate(null);
    }
  };

  // Handle card placement
  const handleGuess = async (slotIndex) => {
    if (!candidate || result || timeUp) return;
    if (actionTakenRef.current) return;
    actionTakenRef.current = true;
    clearInterval(timerRef.current);
    setResult({ inProgress: true });
    try {
      const res = await axios.post("/api/demo/guess", {
        cardId: candidate.id,
        guessSlot: slotIndex,
        initialHand: initialHand.map(card => ({
          id: card.id,
          bad_luck_index: card.bad_luck_index
        }))
      });
      if (res.data.success) {
        const { wasCorrect, actualIndex } = res.data;
        setResult({ wasCorrect, actualIndex });
        setChosenCard(candidate);
        if (wasCorrect) {
          setAllCards(prev => [...prev, candidate]);
        }
        setGameOver(true);
        setCandidate(null);
      }
    } catch (err) {
      setError("Failed to process guess");
    }
  };

  // Cleanup timer on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  // Start the game when component mounts
  useEffect(() => {
    startDemo();
  }, []);

  // Show loading state
  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "50vh" }}>
        <div className="text-center">
          <Spinner animation="border" variant="primary" />
          <p className="mt-3 text-muted">Loading game...</p>
        </div>
      </div>
    );
  }

  // Show error state
  if (error) {
    return (
      <Card className="shadow w-100" style={{
        maxWidth: "800px",
        margin: "0 auto",
        borderRadius: "1.5rem",
        background: "rgba(255,255,255,0.95)",
        padding: "2rem"
      }}>
        <Card.Body className="text-center">
          <h2 className="mb-4" style={{ color: "#dc3545", fontWeight: "bold" }}>Error</h2>
          <p className="mb-4 text-danger">{error}</p>
          <Button 
            variant="primary" 
            size="lg"
            onClick={startDemo}
            style={{
              borderRadius: "0.75rem",
              padding: "0.75rem 2rem",
              background: "linear-gradient(90deg, #4a00e0, #8e2de2)",
              border: "none",
              boxShadow: "0 4px 6px rgba(0,0,0,0.1)"
            }}
          >
            Try Again
          </Button>
        </Card.Body>
      </Card>
    );
  }

  // Show summary at the end of the demo game
  if (gameOver) {
    let ownedCards = [...initialHand];
    let chosen = null;
    let missed = null;
    let resultType = null;

    if (result && chosenCard) {
      chosen = chosenCard;
      if (result.isTimeout) {
        resultType = "timeout";
        missed = candidate;
      } else if (result.wasCorrect) {
        resultType = "correct";
        ownedCards = [...ownedCards, chosenCard];
      } else {
        resultType = "wrong";
      }
    } else if (timeUp) {
      resultType = "timeout";
      missed = candidate;
    }

    return (
      <DemoSummary
        initialCards={initialHand}
        chosenCard={chosen}
        missedCard={missed}
        resultType={resultType}
        onStartNew={startDemo}
        allCards={allCards}
      />
    );
  }

  // Show initial state if no initial hand
  if (!initialHand) {
    return (
      <Card className="shadow w-100" style={{
        maxWidth: "800px",
        margin: "0 auto",
        borderRadius: "1.5rem",
        background: "rgba(255,255,255,0.95)",
        padding: "2rem"
      }}>
        <Card.Body className="text-center">
          <h2 className="mb-4" style={{ color: "#4a00e0", fontWeight: "bold", textShadow: "1px 1px 2px rgba(0,0,0,0.1)" }}>Demo Game</h2>
          <p className="mb-4">Try a single round of the game with 3 initial cards. Place the new card in the correct position based on its bad luck index!</p>
          <Button 
            variant="primary" 
            size="lg"
            onClick={startDemo}
            style={{
              borderRadius: "0.75rem",
              padding: "0.75rem 2rem",
              background: "linear-gradient(90deg, #4a00e0, #8e2de2)",
              border: "none",
              boxShadow: "0 4px 6px rgba(0,0,0,0.1)"
            }}
          >
            Start Demo
          </Button>
        </Card.Body>
      </Card>
    );
  }

  // Show main game UI (like InProgressGame)
  return (
    <Container className="mt-4" style={{ paddingBottom: "64px" }}>
      <GameStats misses={misses} handCount={initialHand.length} isDemo={true} />
      <HandGrid hand={initialHand} />
      {!candidate && (
        <div className="text-center my-5">
          <Spinner animation="border" variant="primary" />
        </div>
      )}
      {candidate && typeof timer === 'number' && (
        <CandidateArea candidate={candidate} hand={initialHand} timer={timer} isTimeout={timeUp} onGuess={handleGuess}>
          <Timer timer={timer} isTimeout={timeUp} onTimeout={() => {}} />
        </CandidateArea>
      )}
    </Container>
  );
}
