import { GAME_COPY, GAME_LIMITS, INITIAL_CURRENT, INITIAL_TARGET } from '../../data/gameConfig';
import { computeScore, generateTarget } from './lissajous';

export function createInitialGameState() {
  return {
    current: { ...INITIAL_CURRENT },
    target: { ...INITIAL_TARGET },
    level: 1,
    score: 0,
    statusText: GAME_COPY.waitingStatus,
    hasWon: false,
    flashTick: 0,
  };
}

export function updateCurrentValue(current, key, value) {
  return {
    ...current,
    [key]: value,
  };
}

export function evaluateFrame(state) {
  const score = computeScore(state.current, state.target);

  if (score >= GAME_LIMITS.winThreshold) {
    return {
      ...state,
      score,
      statusText: GAME_COPY.lockedStatus,
      hasWon: true,
    };
  }

  return {
    ...state,
    score,
  };
}

export function startLevel(state, level) {
  return {
    ...state,
    level,
    target: generateTarget(state.current),
    statusText: GAME_COPY.tuningStatus,
    hasWon: false,
  };
}

export function advanceLevel(state) {
  return {
    ...startLevel(state, state.level + 1),
    flashTick: state.flashTick + 1,
  };
}