import { useEffect, useRef, useState } from 'react';
import { createInitialGameState, evaluateFrame, startLevel, updateCurrentValue, advanceLevel } from '../engine/gameState';

export function useResonanceLab() {
  const [gameState, setGameState] = useState(createInitialGameState);
  const rafRef = useRef(0);
  const timeRef = useRef(0);

  useEffect(() => {
    setGameState((state) => startLevel(state, 1));
  }, []);

  useEffect(() => {
    const animate = () => {
      timeRef.current += 0.01;
      setGameState((state) => evaluateFrame(state));
      rafRef.current = window.requestAnimationFrame(animate);
    };

    rafRef.current = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const values = {
    ...gameState.current,
    noisyPhase: gameState.current.d + Math.sin(timeRef.current * 2) * 0.005,
  };

  return {
    gameState,
    values,
    setSliderValue(key, rawValue) {
      const value = Number(rawValue);
      setGameState((state) => ({
        ...state,
        current: updateCurrentValue(state.current, key, value),
      }));
    },
    nextLevel() {
      setGameState((state) => advanceLevel(state));
    },
  };
}