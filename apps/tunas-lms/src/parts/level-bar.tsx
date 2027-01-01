// Adapted from Pages & Parts: Indonesian words, and a flower for the level instead of a shield.
import { useEffect, useRef, useState, type CSSProperties } from "react";
import "./level-bar.css";

type Props = {
  /** All points so far, not only those of this level. */
  xp: number;
  /** Points needed for one level. */
  perLevel?: number;
  onLevel?: (level: number) => void;
  /** Time to fill, in ms. */
  duration?: number;
  /** Pieces that fly out at a new level. */
  pieces?: number;
};

export function LevelBar({ xp, perLevel = 1000, onLevel, duration = 700, pieces = 16 }: Props) {
  const level = Math.floor(xp / perLevel) + 1;
  const points = xp % perLevel;
  // What you see runs behind the numbers: first it fills up, then the level turns, then the rest comes in.
  const [seen, setSeen] = useState({ level, share: points / perLevel, still: false });
  const [last, setLast] = useState({ xp, by: 0 });
  if (last.xp !== xp) setLast({ xp, by: xp - last.xp });
  const first = useRef(true);

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const end = { level, share: points / perLevel, still: false };
    if (level <= seen.level) return setSeen(end);
    setSeen({ level: seen.level, share: 1, still: false });
    const timers = [
      setTimeout(() => { setSeen({ level, share: 0, still: true }); onLevel?.(level); }, duration),
      setTimeout(() => setSeen(end), duration + 350),
    ];
    return () => timers.forEach(clearTimeout);
  }, [xp]);

  return (
    <div className="xp" style={{ "--xp-ms": `${duration}ms`, "--share": seen.share } as CSSProperties}>
      <span className="xp-badge" key={seen.level} data-new={seen.still || undefined}>
        {seen.still && Array.from({ length: pieces }, (_, i) => <i key={i} style={{ "--turn": `${(i / pieces) * 360}deg`, "--far": `${i % 2 ? 3.8 : 5.4}em`, background: ["#ffc53d", "#ff7a59", "#2b3bff"][i % 3] } as CSSProperties} />)}
        <svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32.0 7.0A9.8 9.8 0 0 1 49.7 14.3A9.8 9.8 0 0 1 57.0 32.0A9.8 9.8 0 0 1 49.7 49.7A9.8 9.8 0 0 1 32.0 57.0A9.8 9.8 0 0 1 14.3 49.7A9.8 9.8 0 0 1 7.0 32.0A9.8 9.8 0 0 1 14.3 14.3A9.8 9.8 0 0 1 32.0 7.0z" /></svg>
        <b>{seen.level}</b>
      </span>
      <div>
        <span className="xp-head"><b>Level {seen.level}</b>{last.by > 0 && <span key={xp}>+{last.by.toLocaleString("id-ID")} XP</span>}</span>
        <span className="xp-bar" role="progressbar" aria-label={`Level ${level}`} aria-valuenow={points} aria-valuemin={0} aria-valuemax={perLevel}><i data-still={seen.still || undefined} /></span>
        <small>{(perLevel - points).toLocaleString("id-ID")} XP lagi ke level {level + 1}</small>
      </div>
      <span className="xp-sr" role="status">{seen.still && `Naik ke level ${seen.level}`}</span>
    </div>
  );
}
