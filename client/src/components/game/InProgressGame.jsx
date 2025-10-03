import GameStats from "./GameStats";
import HandGrid from "./HandGrid";
import CandidateArea from "./CandidateArea";
import Timer from "./Timer";
import LoadingSpinner from "./LoadingSpinner";

export default function InProgressGame({ misses, hand, candidate, timer, isTimeout, submitGuess }) {
  return (
    <>
      <GameStats misses={misses} handCount={hand.length} />
      <HandGrid hand={hand} />
      {!candidate && <LoadingSpinner />}
      {candidate && typeof timer === 'number' && (
        <CandidateArea candidate={candidate} hand={hand} timer={timer} isTimeout={isTimeout} onGuess={submitGuess}>
          <Timer timer={timer} isTimeout={isTimeout} onTimeout={() => {}} />
        </CandidateArea>
      )}
    </>
  );
} 