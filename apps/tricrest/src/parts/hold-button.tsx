import { useState, type CSSProperties } from "react";
import "./hold-button.css";

type Props = {
  children?: string;
  /** Label while it is being held. */
  holding?: string;
  /** Label once it is confirmed. */
  done?: string;
  /** How long to hold, in ms. */
  duration?: number;
  /** How fast it empties when let go, in ms. */
  springBack?: number;
  /** Corner radius in px. */
  radius?: number;
  onConfirm?: () => void;
};

export function HoldButton({
  children = "Hold to buy",
  holding = "Keep holding",
  done = "Order placed",
  duration = 900,
  springBack = 240,
  radius = 48,
  onConfirm,
}: Props) {
  const [state, setState] = useState<"idle" | "holding" | "done">("idle");
  const press = () => setState((s) => (s === "idle" ? "holding" : s));
  const release = () => setState((s) => (s === "holding" ? "idle" : s));
  const label = { idle: children, holding, done }[state];

  return (
    <button
      type="button"
      className="hold"
      data-state={state}
      style={{ "--hold": `${duration}ms`, "--hold-back": `${springBack}ms`, "--hold-radius": `${radius}px` } as CSSProperties}
      onPointerDown={(e) => e.button === 0 && press()}
      onPointerUp={release}
      onPointerLeave={release}
      onPointerCancel={release}
      onLostPointerCapture={e => { if (e.target === e.currentTarget) release(); }}
      onBlur={release}
      onKeyDown={(e) => {
        if (e.key !== " " && e.key !== "Enter") return;
        e.preventDefault();
        press();
      }}
      onKeyUp={release}
      onContextMenu={(e) => e.preventDefault()}
    >
      {label}
      {/* The same label again in the fill colour, revealed as the fill wipes across. */}
      <span
        className="hold-fill"
        aria-hidden="true"
        onTransitionEnd={() => {
          if (state !== "holding") return;
          setState("done");
          onConfirm?.();
        }}
      >
        {label}
      </span>
    </button>
  );
}
