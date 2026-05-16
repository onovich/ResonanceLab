export default function ControlSlider({ label, value, min, max, step, onChange, formatValue }) {
  return (
    <label className="control-group">
      <span className="control-meta">
        <span>{label}</span>
        <span>{formatValue(value)}</span>
      </span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={onChange} />
    </label>
  );
}