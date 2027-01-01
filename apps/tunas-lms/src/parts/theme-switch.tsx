// Adapted from Pages & Parts: Indonesian words.
import { useId, useState, type CSSProperties } from "react";
import "./theme-switch.css";

type Props = {
  dark?: boolean;
  /** How long the sun takes to set, in ms. */
  duration?: number;
  onChange?: (dark: boolean) => void;
};

const stars = [[16, 26, 1.3], [27, 60, 0.9], [36, 22, 0.8], [44, 48, 1.4], [22, 78, 0.8], [52, 74, 0.7]];

export function ThemeSwitch({ dark: initial = false, duration = 700, onChange }: Props) {
  const [dark, setDark] = useState(initial);
  const mask = useId();

  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label="Mode gelap"
      className="sky"
      style={{ "--sky-ms": `${duration}ms` } as CSSProperties}
      onClick={() => {
        setDark(!dark);
        onChange?.(!dark);
      }}
    >
      <span className="sky-stars">{stars.map(([x, y, r], i) => <i key={i} style={{ left: `${x}%`, top: `${y}%`, "--r": `${r * 0.16}em`, "--i": i } as CSSProperties} />)}</span>
      <span className="sky-clouds"><i /><i /><i /></span>
      <span className="sky-ball">
        <svg viewBox="0 0 40 40" aria-hidden="true">
          {/* A dark circle slides over the sun and cuts it into a moon. */}
          <mask id={mask}><rect width="40" height="40" fill="#fff" /><circle className="sky-cut" cx="27" cy="14" r="14" fill="#000" /></mask>
          <circle cx="20" cy="20" r="17" mask={`url(#${mask})`} />
        </svg>
      </span>
    </button>
  );
}
