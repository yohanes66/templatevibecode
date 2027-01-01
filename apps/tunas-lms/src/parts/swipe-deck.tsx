// Adapted from Pages & Parts: Indonesian words, and every card comes by once.
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import "./swipe-deck.css";

export type Card = { photo: string; title: string; text: string };
type Props = {
  cards: Card[];
  /** How far to drag before the card leaves, in px. A quick flick needs less. */
  threshold?: number;
  /** Rotation at the threshold, in degrees. */
  tilt?: number;
  onSwipe?: (card: Card, liked: boolean) => void;
};

export function SwipeDeck({ cards, threshold = 90, tilt = 9, onSwipe }: Props) {
  const [top, setTop] = useState(0);
  const [drag, setDrag] = useState<number | null>(null);
  const [out, setOut] = useState<1 | -1 | null>(null);
  const contact = useRef<number | null>(null);
  const leaving = useRef(false);
  const from = useRef({ x: 0, last: 0, at: 0, speed: 0 });

  const leave = (side: 1 | -1) => {
    if (leaving.current || !cards[top]) return;
    leaving.current = true;
    setOut(side);
    onSwipe?.(cards[top], side === 1);
  };
  const next = () => {
    if (!leaving.current) return;
    leaving.current = false;
    setTop((value) => value + 1);
    setOut(null);
    setDrag(null);
  };
  // Transition events can be skipped if the preview is hidden or the
  // browser suspends a layer. Always finish a committed swipe.
  useEffect(() => {
    if (!out) return;
    const fallback = window.setTimeout(next, 700);
    return () => window.clearTimeout(fallback);
  }, [out]);
  const down = (e: PointerEvent<HTMLElement>) => {
    if (out || e.button || (e.isTrusted && !e.isPrimary)) return;
    contact.current = e.pointerId;
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* The native touch may already be implicitly captured. */ }
    from.current = { x: e.clientX, last: e.clientX, at: e.timeStamp, speed: 0 };
    setDrag(0);
  };
  const move = (e: PointerEvent) => {
    if (drag === null || out || contact.current !== e.pointerId) return;
    const f = from.current;
    f.speed = (e.clientX - f.last) / Math.max(1, e.timeStamp - f.at);
    f.last = e.clientX;
    f.at = e.timeStamp;
    setDrag(e.clientX - f.x);
  };
  const up = (e: PointerEvent) => {
    if (contact.current !== e.pointerId) return;
    contact.current = null;
    if (drag === null || out) return;
    const push = drag + from.current.speed * 160;
    if (Math.abs(push) > threshold) leave(push > 0 ? 1 : -1);
    else setDrag(null);
  };

  const cancel = (e: PointerEvent) => { if (contact.current === e.pointerId) { contact.current = null; setDrag(null); } };
  const pull = (drag ?? 0) / threshold;
  return (
    <div className="deck">
      <div className="deck-stack">
        {[2, 1, 0].map((depth) => {
          const card = cards[top + depth];
          if (!card) return null;
          const first = depth === 0;
          const x = out ? `${out * 150}%` : `${drag ?? 0}px`;
          return (
            <article
              key={top + depth}
              className="deck-card"
              data-held={(first && drag !== null && !out) || undefined}
              aria-hidden={!first}
              // The cards behind move up while the top one leaves.
              style={{ "--depth": out ? depth - 1 : depth, transform: first ? `translateX(${x}) rotate(${(out ? out * 1.8 : pull) * tilt}deg)` : undefined } as CSSProperties}
              {...(first && { onPointerDown: down, onPointerMove: move, onPointerUp: up, onPointerCancel: cancel, onLostPointerCapture: (e: PointerEvent<HTMLElement>) => { if (e.target === e.currentTarget) cancel(e); } })}
              onTransitionEnd={(e) => first && out && e.propertyName === "transform" && e.target === e.currentTarget && next()}
            >
              <img src={card.photo} alt="" draggable={false} />
              <div className="deck-text"><b>{card.title}</b>{card.text}</div>
              {first && <span className="deck-stamp" style={{ opacity: out === 1 ? 1 : pull }}>Benar</span>}
              {first && <span className="deck-stamp deck-stamp-no" style={{ opacity: out === -1 ? 1 : -pull }}>Salah</span>}
            </article>
          );
        })}
      </div>
      <div className="deck-actions">
        <button type="button" aria-label="Salah" onClick={() => leave(-1)}><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" /></svg></button>
        <button type="button" aria-label="Benar" onClick={() => leave(1)}><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></button>
      </div>
    </div>
  );
}
