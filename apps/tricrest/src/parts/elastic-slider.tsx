import { useRef, useState, type CSSProperties } from "react";
import "./elastic-slider.css";

type Props = {
  label: string;
  min?: number;
  max?: number;
  start?: number;
  format?: (value: number) => string;
  /** How far the bubble leans back at full speed, in degrees. */
  lean?: number;
  onChange?: (value: number) => void;
};

export function ElasticSlider({ label, min = 0, max = 100, start = 40, format = String, lean = 32, onChange }: Props) {
  const [value, setValue] = useState(start);
  const [push, setPush] = useState(0);
  const rest = useRef<ReturnType<typeof setTimeout>>(undefined);
  const at = (value - min) / (max - min);

  const move = (next: number) => {
    const by = (next - value) / (max - min);
    // Leans away from the direction of travel, and swings back once the thumb stops.
    setPush(Math.max(-1, Math.min(1, -by * 14)));
    clearTimeout(rest.current);
    rest.current = setTimeout(() => setPush(0), 70);
    setValue(next);
    onChange?.(next);
  };

  return (
    <label className="eslide" style={{ "--at": at, "--lean": `${push * lean}deg`, "--squash": Math.abs(push) } as CSSProperties}>
      <span className="eslide-label">{label}</span>
      <span className="eslide-track">
        <output aria-hidden="true" data-moving={push !== 0 || undefined}>{format(value)}</output>
        <span className="eslide-fill" />
        <span className="eslide-thumb" />
        <input type="range" min={min} max={max} value={value} aria-valuetext={format(value)} onChange={(e) => move(+e.target.value)} />
      </span>
    </label>
  );
}
