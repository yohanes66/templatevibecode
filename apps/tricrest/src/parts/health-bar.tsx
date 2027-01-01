import { useEffect, useRef, useState, type CSSProperties } from "react";
import "./health-bar.css";

type Props = {
  name: string;
  value: number;
  max?: number;
  image?: string;
  /** How long the lost part stays visible, in ms. */
  trail?: number;
  /** Shake on a hit, in em. A bigger hit shakes harder. */
  shake?: number;
  /** Below this share it starts to beat, in percent. */
  low?: number;
};

export function HealthBar({ name, value, max = 100, image, trail = 450, shake = 0.7, low = 30 }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const [now, setNow] = useState({ value, by: 0, turn: 0 });
  if (now.value !== value) setNow({ value, by: value - now.value, turn: now.turn + 1 });

  useEffect(() => {
    if (now.by >= 0 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const far = shake * Math.min(1, (-now.by / max) * 3);
    root.current!.animate({ translate: [-1, 0.8, -0.55, 0.3, 0].map((n) => `${n * far}em ${n * far * 0.35}em`) }, { duration: 380, easing: "ease-out" });
  }, [now.turn]);

  const share = value / max;
  return (
    <div
      ref={root}
      className="vital"
      role="meter"
      aria-label={`Health of ${name}`}
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
      data-way={now.by < 0 ? "down" : "up"}
      data-low={share * 100 <= low || undefined}
      data-out={!value || undefined}
      style={{ "--share": share, "--trail": `${trail}ms`, "--life": share > 0.6 ? "#4fd39a" : share * 100 > low ? "#ffc53d" : "#ff5c45" } as CSSProperties}
    >
      {image && <span className="vital-face"><img src={image} alt="" /></span>}
      <div>
        <span className="vital-head"><b>{name}</b><span><b>{value}</b> / {max}</span></span>
        {/* The pale bar is what you just lost, or what you are about to get back. */}
        <span className="vital-bar"><i /><i /></span>
      </div>
      {now.by !== 0 && <span className="vital-by" key={now.turn} aria-hidden="true">{now.by > 0 ? "+" : "−"}{Math.abs(now.by)}</span>}
    </div>
  );
}
