import { GAME_COPY } from '../../data/gameConfig';

export default function WinOverlay({ visible, onNextLevel }) {
  return (
    <div className={`win-overlay ${visible ? 'visible' : ''}`}>
      <h2>{GAME_COPY.lockedTitle}</h2>
      <button type="button" onClick={onNextLevel}>
        {GAME_COPY.nextLabel}
      </button>
    </div>
  );
}