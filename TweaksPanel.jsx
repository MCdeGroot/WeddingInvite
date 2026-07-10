import { LINE_FONT_OPTIONS, SCRIPT_FONT_OPTIONS } from './fonts';

function Section({ title, children }) {
  return (
    <div className="tweaks-section">
      <h3>{title}</h3>
      {children}
    </div>
  );
}

function Select({ label, value, options, onChange }) {
  return (
    <label className="tweaks-field">
      <span>{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((opt) => (
          <option key={opt} value={opt}>{opt}</option>
        ))}
      </select>
    </label>
  );
}

function Range({ label, value, min, max, step = 1, unit = '', onChange }) {
  return (
    <label className="tweaks-field">
      <span>{label} <b>{value}{unit}</b></span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </label>
  );
}

export default function TweaksPanel({ tweaks, onChange, onClose }) {
  const set = (key) => (value) => onChange({ ...tweaks, [key]: value });

  return (
    <div className="tweaks-panel" role="dialog" aria-label="Tweaks">
      <div className="tweaks-header">
        <span>Tweaks</span>
        <button type="button" className="tweaks-close" onClick={onClose} aria-label="Sluiten">✕</button>
      </div>

      <Section title="Namen">
        <Select label="Lettertype" value={tweaks.nameFont} options={SCRIPT_FONT_OPTIONS} onChange={set('nameFont')} />
      </Section>

      <Section title="Regel 1 (Wij gaan trouwen)">
        <Select label="Lettertype" value={tweaks.taglineFont} options={LINE_FONT_OPTIONS} onChange={set('taglineFont')} />
        <Range label="Grootte" value={tweaks.taglineSize} min={11} max={48} unit="px" onChange={set('taglineSize')} />
      </Section>

      <Section title="Regel 2 (Datum / locatie)">
        <Select label="Lettertype" value={tweaks.dateFont} options={LINE_FONT_OPTIONS} onChange={set('dateFont')} />
        <Range label="Grootte" value={tweaks.dateSize} min={11} max={48} unit="px" onChange={set('dateSize')} />
      </Section>

      <Section title="Eucalyptus">
        <Range label="Grootte" value={tweaks.eucalyptusSize} min={70} max={170} unit="%" onChange={set('eucalyptusSize')} />
      </Section>
    </div>
  );
}
