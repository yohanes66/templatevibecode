// Adapted from Pages & Parts: Indonesian words.
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import "./copy-button.css";

type Props = {
  text: string;
  label?: string;
  done?: string;
  /** How long the confirmation stays, in ms. */
  hold?: number;
  /** Replaces the clipboard, for example to copy an image. */
  copy?: (text: string) => unknown;
};

export function CopyButton({ text, label = "Copy link", done = "Copied", hold = 1600, copy = (t) => navigator.clipboard.writeText(t) }: Props) {
  const [state, setState] = useState<"idle" | "done" | "failed">("idle");
  const labels = useRef<HTMLSpanElement>(null);
  const [width, setWidth] = useState<number>();
  const shown = { idle: 0, done: 1, failed: 2 }[state];

  // Animating to the measured width keeps the button snug around each label.
  useLayoutEffect(() => {
    const active = labels.current!.children[shown] as HTMLElement;
    const measure = () => {
      const measured = active.offsetWidth;
      // A hidden or not-yet-laid-out preview must keep its natural width.
      setWidth(measured > 0 ? measured : undefined);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(active);
    return () => observer.disconnect();
  }, [shown, label, done]);
  useEffect(() => {
    if (state === "idle") return;
    const timer = setTimeout(() => setState("idle"), hold);
    return () => clearTimeout(timer);
  }, [state, hold]);

  const run = async () => {
    try {
      await copy(text);
      setState("done");
    } catch {
      setState("failed");
    }
  };

  return (
    <button type="button" className="copy" data-state={state} onClick={run}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path className="copy-back" d="M15 9V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7a2 2 0 002 2h3" />
        <rect className="copy-front" x="9" y="9" width="11" height="11" rx="2" />
        <path className="copy-check" pathLength="1" d="M5 12.5l4.6 4.6L19 7.5" />
      </svg>
      <span className="copy-labels" ref={labels} style={{ width, "--shown": shown } as CSSProperties} aria-live="polite">
        {[label, done, "Coba lagi"].map((text, i) => <span key={i} aria-hidden={i !== shown}>{text}</span>)}
      </span>
    </button>
  );
}
