import { GAME_COPY, SLIDERS } from '../../data/gameConfig';
import { useResonanceLab } from '../../logic/hooks/useResonanceLab';
import ControlSlider from '../components/ControlSlider';
import OscilloscopeCanvas from '../components/OscilloscopeCanvas';
import StatusPanel from '../components/StatusPanel';
import WinOverlay from '../components/WinOverlay';

function formatValue(key, value) {
  return value.toFixed(key === 'd' ? 2 : 1);
}

export default function ResonanceLabScreen() {
  const { gameState, values, setSliderValue, nextLevel } = useResonanceLab();

  return (
    <main className={`app-shell ${gameState.hasWon ? 'success-flash' : ''}`}>
      <div className="crt-overlay" aria-hidden="true" />
      <StatusPanel level={gameState.level} score={gameState.score} statusText={gameState.statusText} />

      <section className="display-frame">
        <div className="oscilloscope-grid" aria-hidden="true" />
        <OscilloscopeCanvas current={{ ...gameState.current, d: values.noisyPhase }} target={gameState.target} flashTick={gameState.flashTick} />
        <WinOverlay visible={gameState.hasWon} onNextLevel={nextLevel} />
      </section>

      <section className="control-panel">
        {SLIDERS.map((slider) => (
          <ControlSlider
            key={slider.key}
            label={slider.label}
            value={gameState.current[slider.key]}
            min={slider.min}
            max={slider.max}
            step={slider.step}
            formatValue={(value) => formatValue(slider.key, value)}
            onChange={(event) => setSliderValue(slider.key, event.target.value)}
          />
        ))}
      </section>

      <p className="footnote">{GAME_COPY.caution}</p>
    </main>
  );
}