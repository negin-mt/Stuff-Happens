// client/src/pages/GamePage.jsx

import { Container, Row, Col, Card, Button, Spinner } from "react-bootstrap";
import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import GameStats from "../components/game/GameStats";
import HandGrid from "../components/game/HandGrid";
import CandidateCard from "../components/game/CandidateCard";
import RoundResult from "../components/game/RoundResult";
import Timer from "../components/game/Timer";
import CandidateArea from "../components/game/CandidateArea";
import LoadingSpinner from "../components/game/LoadingSpinner";
import GameOverSummary from "../components/game/GameOverSummary";
import InProgressGame from "../components/game/InProgressGame";

export default function GamePage({ auth }) {
  const [gameId, setGameId] = useState(null);
  const [hand, setHand] = useState([]);
  const [misses, setMisses] = useState(0);
  const [collectedCount, setCollectedCount] = useState(0);
  const [candidate, setCandidate] = useState(null);
  const [timer, setTimer] = useState(30);
  const [roundInProgress, setRoundInProgress] = useState(false);
  const [result, setResult] = useState(null); // { wasCorrect, actualIndex }
  const [gameOver, setGameOver] = useState(false);
  const [outcome, setOutcome] = useState(null);
  const [isTimeout, setIsTimeout] = useState(false);
  const timerRef = useRef(null);
  const navigate = useNavigate();
  const actionTakenRef = useRef(false);

  // Fetch current game state
  const fetchGameState = async (gId) => {
    try {
      const res = await axios.get(`/api/games/${gId}`, { withCredentials: true });
      if (res.data.success) {
        setHand(res.data.currentHand);
        setMisses(res.data.misses);
        setCollectedCount(res.data.collectedCount);
        setGameOver(res.data.gameOver);
        setOutcome(res.data.outcome);
      }
    } catch (err) {
      console.error("Error fetching game state:", err);
    }
  };

  // Start new game on mount
  useEffect(() => {
    axios
      .post("/api/games/new", {}, { withCredentials: true })
      .then((res) => {
        if (res.data.success) {
          // ─── Sort the initial 3 cards by bad_luck_index ───
          const sortedInitial = res.data.initialCards.sort(
            (a, b) => a.bad_luck_index - b.bad_luck_index
          );

          setGameId(res.data.gameId);
          setHand(sortedInitial);
          setCollectedCount(sortedInitial.length);
          setRoundInProgress(false);
          // Immediately start the first round
          startRound(res.data.gameId);
        }
      })
      .catch((err) => {
        console.error("Error starting new game:", err);
      });
  }, []);

  // Begin a new round: fetch candidate
  const startRound = async (gId = gameId) => {
    if (!gId) return;
    setResult(null);
    setTimer(30);
    setRoundInProgress(true);
    setIsTimeout(false);
    actionTakenRef.current = false; // Reset for new round

    try {
      const res = await axios.get(`/api/games/${gId}/next`, { withCredentials: true });
      if (res.data.success) {
        setCandidate(res.data.card);
        // Timer interval will be handled by useEffect below
      }
    } catch (err) {
      console.error("Error fetching candidate:", err);
    }
  };

  // Timer interval effect
  useEffect(() => {
    if (!candidate || result) {
        clearInterval(timerRef.current);
      return;
    }
        setTimer(30);
    clearInterval(timerRef.current);
        timerRef.current = setInterval(() => {
          setTimer((prev) => {
            if (prev <= 1) {
              clearInterval(timerRef.current);
          setIsTimeout(true);
          setTimeout(() => {
            handleTimeout();
          }, 2000);
              return 0;
            }
            return prev - 1;
          });
        }, 1000);
    return () => clearInterval(timerRef.current);
  }, [candidate, result]);

  // Handle timeout specifically
  const handleTimeout = async () => {
    if (!gameId || !candidate) return;
    if (actionTakenRef.current) return; // Prevent double submission
    actionTakenRef.current = true;
    try {
      const res = await axios.post(
        `/api/games/${gameId}/guess`,
        { cardId: candidate.id, guessSlot: -1 },
        { withCredentials: true }
      );
      if (res.data.success) {
        const {
          wasCorrect,
          actualIndex,
          gameOver: over,
          outcome: outc,
          collectedCount: newCount,
          misses: newMisses,
        } = res.data;

        setResult({ wasCorrect, actualIndex, isTimeout: true });
        setGameOver(over);
        setOutcome(outc);
        setCollectedCount(newCount);
        setMisses(newMisses);
        setCandidate(null);
        setRoundInProgress(false);
        setIsTimeout(false);

        if (wasCorrect) {
          await fetchGameState(gameId);
        }
      }
    } catch (err) {
      console.error("Error handling timeout:", err);
    }
  };

  // Handle guess or timeout
  const submitGuess = async (guessSlot) => {
    if (isTimeout && guessSlot !== null) return; // Prevent guesses after timeout
    if (actionTakenRef.current) return; // Prevent double submission
    actionTakenRef.current = true;
    clearInterval(timerRef.current);
    if (!gameId || !candidate) return;

    if (guessSlot === null) {
      guessSlot = -1;
    }

    try {
      const res = await axios.post(
        `/api/games/${gameId}/guess`,
        { cardId: candidate.id, guessSlot },
        { withCredentials: true }
      );
      if (res.data.success) {
        const {
          wasCorrect,
          actualIndex,
          gameOver: over,
          outcome: outc,
          collectedCount: newCount,
          misses: newMisses,
        } = res.data;

        setResult({ wasCorrect, actualIndex });
        setGameOver(over);
        setOutcome(outc);
        setCollectedCount(newCount);
        setMisses(newMisses);
        setCandidate(null);
        setRoundInProgress(false);

        if (wasCorrect) {
          await fetchGameState(gameId);
        }
      }
    } catch (err) {
      console.error("Error submitting guess:", err);
    }
  };

  // Stop timer if game is over
  useEffect(() => {
    if (gameOver) {
      clearInterval(timerRef.current);
    }
  }, [gameOver]);

  // --- RENDERING LOGIC ---

  if (result) {
    return (
      <Container className="mt-5 text-center">
        <RoundResult
          result={result}
          gameOver={gameOver}
          outcome={outcome}
          onNextRound={() => {
            setResult(null);
                  setCandidate(null);
                  startRound();
                }}
        />
      </Container>
    );
  }

  if (gameOver) {
    return <GameOverSummary outcome={outcome} collectedCount={collectedCount} misses={misses} navigate={navigate} />;
  }

  return (
    <Container className="mt-4" style={{ paddingBottom: "64px" }}>
      <InProgressGame
        misses={misses}
        hand={hand}
          candidate={candidate}
          timer={timer}
        isTimeout={isTimeout}
        submitGuess={submitGuess}
        />
    </Container>
  );
}
