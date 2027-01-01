import { useState, type ButtonHTMLAttributes, type CSSProperties, type ReactNode } from "react";
import "./festive-button.css";

type Props = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "color"> & {
  /** The face of the button. */
  color?: string;
  /** The label, so pick one that reads well on the face. */
  textColor?: string;
  /** Goes in the middle of the medal. */
  emblem?: ReactNode;
  /** How far the button drops when you press it, in em. */
  depth?: number;
  /** Pieces that fly out of the medal on a click. */
  sparks?: number;
  /** One turn of the medal, in ms. */
  duration?: number;
};

export function FestiveButton({ color = "#ffd400", textColor = "#160b2e", emblem, depth = 0.35, sparks = 12, duration = 620, children, onClick, className = "", style, ...rest }: Props) {
  const [bursts, setBursts] = useState(0);
  return (
    <button
      type="button"
      {...rest}
      className={`festive ${className}`}
      style={{ "--face": color, "--label": textColor, "--depth": `${depth}em`, "--festive-ms": `${duration}ms`, ...style } as CSSProperties}
      onClick={(e) => { setBursts((n) => n + 1); onClick?.(e); }}
    >
      <span className="festive-slab" aria-hidden="true" />
      <span className="festive-top">
        <span className="festive-rim" aria-hidden="true"><span className="festive-face" /></span>
        <span className="festive-medal" aria-hidden="true">
          {/* A new key starts the burst again, also when the last one is still in the air. */}
          {bursts > 0 && <span className="festive-sparks" key={bursts}>{Array.from({ length: sparks }, (_, i) => <i key={i} style={{ "--turn": `${(i / sparks) * 360}deg`, "--far": `${i % 2 ? 3.1 : 4.3}em` } as CSSProperties} />)}</span>}
          <span className="festive-ring" />
          <span className="festive-emblem">{emblem ?? <svg viewBox="0 0 24 24"><path d="M12 1l2.6 4.8 5.2-1.6-1.6 5.2L23 12l-4.8 2.6 1.6 5.2-5.2-1.6L12 23l-2.6-4.8-5.2 1.6 1.6-5.2L1 12l4.8-2.6-1.6-5.2 5.2 1.6z" /></svg>}</span>
        </span>
        <span className="festive-label">{children}</span>
      </span>
    </button>
  );
}
