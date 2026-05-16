import { GAME_COPY } from '../../data/gameConfig';

export default function StatusPanel({ level, score, statusText }) {
  return (
    <div className="status-bar">
      <div>
        <h1 className="screen-title">{GAME_COPY.title}</h1>
        <p className="status-copy">
          SYSTEM STATUS: <span>{statusText}</span>
        </p>
      </div>
      <div className="status-metrics">
        <p>
          LEVEL: <span>{level}</span>
        </p>
        <p className="match-score">
          MATCH: <span>{score}</span>%
        </p>
      </div>
    </div>
  );
}