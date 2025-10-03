import { useEffect } from "react";
import { ProgressBar } from "react-bootstrap";

export default function Timer({ timer, isTimeout, onTimeout }) {
  const safeTimer = typeof timer === 'number' && !isNaN(timer) ? timer : 0;

  useEffect(() => {
    if (safeTimer === 0 && !isTimeout) {
      onTimeout();
    }
  }, [safeTimer, isTimeout, onTimeout]);

  return (
    <div className="mb-2">
      <ProgressBar
        now={(safeTimer / 30) * 100}
        label={`${safeTimer}s`}
        animated={!isTimeout}
        variant={isTimeout ? "danger" : "primary"}
      />
    </div>
  );
} 