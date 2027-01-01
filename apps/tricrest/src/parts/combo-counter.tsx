import { useState, type CSSProperties } from "react";
import "./combo-counter.css";

type Props = {
  /** Count of all hits so far. Every time it goes up, the combo grows. */
  hits: number;
  /** From how many hits a word is used, lowest first. */
  grades?: [from: number, word: string, color: string][];
  onEnd?: (combo: number) => void;
  /** Time you have for the next hit, in ms. */
  time?: number;
  /** How hard the number jumps. */
  kick?: number;
};

const words: NonNullable<Props["grades"]> = [[1, "Nice", "#a9d4ff"], [4, "Great", "#9be8c4"], [8, "Wild", "#ffc53d"], [14, "Unreal", "#ff7a59"]];

export function ComboCounter({ hits, grades = words, onEnd, time = 1400, kick = 1.5 }: Props) {
  const [base, setBase] = useState(hits);
  const [best, setBest] = useState(0);
  const combo = hits - base;
  const [, word, color] = grades.findLast(([from]) => combo >= from) ?? grades[0];
  const end = () => { setBest(Math.max(best, combo)); setBase(hits); onEnd?.(combo); };

  return (
    <div className="combo" data-on={combo > 0 || undefined} style={{ "--combo-ms": `${time}ms`, "--kick": kick, "--grade": color, "--tilt": `${hits % 2 ? 7 : -7}deg` } as CSSProperties}>
      <span className="combo-count"><b key={combo}>{combo}</b><small>hits</small></span>
      <span className="combo-side">
        <span className="combo-word">{combo > 0 ? <span key={word}>{word}</span> : <span key="none">{best ? `Best ${best}` : "Ready"}</span>}</span>
        {/* The bar is the clock. When it has run out, the combo is over. */}
        <span className="combo-time">{combo > 0 && <i key={hits} onAnimationEnd={end} />}</span>
      </span>
      <span className="combo-sr" role="status">{combo === 0 && best > 0 && `Combo over. Best ${best}`}</span>
    </div>
  );
}
