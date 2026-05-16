export const REPO_NAME = 'ResonanceLab';

export const GAME_COPY = {
  title: 'Resonance Lab',
  waitingStatus: 'WAITING_SIGNAL',
  tuningStatus: 'TUNING_REQUIRED',
  lockedStatus: 'SIGNAL_LOCKED',
  lockedTitle: 'SIGNAL STABILIZED',
  nextLabel: 'Next Channel',
  caution:
    'Caution: High Voltage Oscilloscopic Equipment // Ensure resonance before proceed',
};

export const GAME_LIMITS = {
  minFrequency: 1,
  maxFrequency: 10,
  phaseMin: 0,
  phaseMax: 6.28,
  phaseStep: 0.01,
  lineStep: 0.02,
  radiusRatio: 0.35,
  winThreshold: 98,
  maxTargetFrequency: 5,
};

export const INITIAL_CURRENT = {
  a: 1,
  b: 1,
  d: 0,
};

export const INITIAL_TARGET = {
  a: 2,
  b: 3,
  d: 1.57,
};

export const SLIDERS = [
  {
    key: 'a',
    label: 'FREQ_X (A)',
    min: GAME_LIMITS.minFrequency,
    max: GAME_LIMITS.maxFrequency,
    step: 1,
  },
  {
    key: 'b',
    label: 'FREQ_Y (B)',
    min: GAME_LIMITS.minFrequency,
    max: GAME_LIMITS.maxFrequency,
    step: 1,
  },
  {
    key: 'd',
    label: 'PHASE (δ)',
    min: GAME_LIMITS.phaseMin,
    max: GAME_LIMITS.phaseMax,
    step: GAME_LIMITS.phaseStep,
  },
];