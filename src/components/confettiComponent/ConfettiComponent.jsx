import React, { useState, useRef, useEffect } from "react";
import Confetti from "react-confetti";

function ConfettiComponent() {
  const confettiRef = useRef(null);
  const [shouldShowConfetti, setShouldShowConfetti] = useState(true); // Set this to true initially

  useEffect(() => {
    if (shouldShowConfetti) {
      setShouldShowConfetti(true);
    }
  }, [shouldShowConfetti]);

  return <div ref={confettiRef}>{shouldShowConfetti && <Confetti />}</div>;
}

export default ConfettiComponent;
