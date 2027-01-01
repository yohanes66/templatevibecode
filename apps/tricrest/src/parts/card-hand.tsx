// Adapted from Pages & Parts: the number is power instead of cost, a card has a crest, and the hand can be locked.
import { useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import "./card-hand.css";

type Card = { id: string; name: string; power: number; text: string; image: string; color: string; /** Sits in the corner of the picture. */ crest: ReactNode; crestName: string };
type Props = {
  cards: Card[];
  onPlay?: (id: string) => void;
  /** Angle between two cards, in degrees. */
  fan?: number;
  /** How far the chosen card comes up, in em. */
  lift?: number;
  /** Nothing can be played for now. */
  locked?: boolean;
  hint?: string;
};

export function CardHand({ cards, onPlay, fan = 8, lift = 2.6, locked = false, hint = "Play a card" }: Props) {
  const [played, setPlayed] = useState<string[]>([]);
  const [over, setOver] = useState<string | null>(null);
  const [held, setHeld] = useState<{ id: string; x: number; y: number; ready: boolean } | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const table = useRef<HTMLDivElement>(null);
  const lastTouch = useRef(-Infinity);
  const contact = useRef<number | null>(null);
  const from = useRef({ x: 0, y: 0, em: 16, moved: false, touch: false });
  const hand = cards.filter((c) => !played.includes(c.id));
  const activeCard = held && (!from.current.touch || from.current.moved) ? held.id : over;
  const focus = locked ? -1 : hand.findIndex((c) => c.id === activeCard);
  // Only desktop hover fans neighbouring cards apart. Touch shouldn't move
  // the hit targets under the finger or leave a raised card after release.
  const fanNeighbours = !held || !from.current.touch;
  const qualifies = (x: number, y: number, dy: number) => {
    if (dy >= -4) return false;
    if (!from.current.touch) return true;
    const bounds = table.current?.getBoundingClientRect();
    if (!bounds) return false;
    const margin = from.current.em * 1.1;
    return x >= bounds.left - margin && x <= bounds.right + margin
      && y >= bounds.top - margin && y <= bounds.bottom + margin;
  };

  const play = (id: string) => { setPlayed((list) => [...list, id]); setOver(null); setHeld(null); onPlay?.(id); };
  /** The button you pressed is about to go. If it had the focus, the next one gets it. */
  const passFocus = (from: Element) => { if (document.activeElement === from) requestAnimationFrame(() => root.current?.querySelector<HTMLElement>("button:enabled")?.focus({ preventScroll: true })); };
  const down = (e: PointerEvent<HTMLElement>, id: string) => {
    if (e.button || (e.isTrusted && !e.isPrimary)) return;
    contact.current = e.pointerId;
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* The native touch may already be implicitly captured. */ }
    const touch = e.pointerType === "touch";
    if (touch) {
      lastTouch.current = performance.now();
      setOver(null);
    }
    from.current = { x: e.clientX, y: e.clientY, em: parseFloat(getComputedStyle(e.currentTarget).fontSize), moved: false, touch };
    setHeld({ id, x: 0, y: 0, ready: false });
  };
  const move = (e: PointerEvent) => {
    if (!held || contact.current !== e.pointerId) return;
    const x = (e.clientX - from.current.x) / from.current.em, y = (e.clientY - from.current.y) / from.current.em;
    if (from.current.touch ? Math.hypot(e.clientX - from.current.x, e.clientY - from.current.y) > 7 : Math.hypot(x, y) > 0.4) from.current.moved = true;
    setHeld({ ...held, x, y, ready: qualifies(e.clientX, e.clientY, y) });
  };
  // Let go high enough and it is played, otherwise it goes back into the hand.
  const up = (e: PointerEvent) => {
    if (contact.current !== e.pointerId) return;
    contact.current = null;
    const dy = (e.clientY - from.current.y) / from.current.em;
    if (from.current.touch) {
      lastTouch.current = performance.now();
      setOver(null);
    }
    if (held && qualifies(e.clientX, e.clientY, dy)) {
      from.current.moved = true;
      play(held.id);
    } else setHeld(null);
  };
  const cancel = (e: PointerEvent) => {
    if (contact.current !== e.pointerId) return;
    contact.current = null;
    from.current.moved = true;
    if (from.current.touch) lastTouch.current = performance.now();
    setHeld(null);
    setOver(null);
  };

  return (
    <div className="hand" ref={root} style={{ "--lift": `${lift}em` } as CSSProperties}>
      <div className="hand-table" ref={table} data-ready={held?.ready || undefined} aria-hidden="true">{played.length ? "" : hint}</div>
      {cards.map((card) => {
        const at = hand.indexOf(card), out = at < 0, on = held?.id === card.id;
        const place = at - (hand.length - 1) / 2;
        // The neighbours make room for the one you look at, the closest ones the most.
        const push = !fanNeighbours || focus < 0 || at === focus ? 0 : Math.sign(at - focus) * (1.7 / Math.abs(at - focus));
        const turn = played.indexOf(card.id);
        return (
          <button
            key={card.id}
            type="button"
            disabled={out || locked}
            aria-label={`Play ${card.name}. ${card.crestName}, power ${card.power}. ${card.text}`}
            data-card={card.id}
            data-out={out || undefined}
            data-up={(at === focus && !out) || undefined}
            data-held={(on && from.current.moved) || undefined}
            style={{
              "--turn": out ? `${(turn % 3 - 1) * 5}deg` : `${place * fan}deg`,
              "--push": `${push}em`, "--x": `${on ? held.x : 0}em`, "--y": `${on ? held.y : 0}em`,
              "--card": card.color, zIndex: out ? turn : (on && (!from.current.touch || from.current.moved)) || at === focus ? 30 : 10 + at,
            } as CSSProperties}
            onPointerEnter={e => {
              // Some touch browsers emit compatibility mouse hover after a
              // tap. Ignore it without removing real desktop hovering.
              if (!held && e.pointerType === "mouse" && (!e.isTrusted || performance.now() - lastTouch.current > 700)) setOver(card.id);
            }}
            onPointerLeave={e => { if (e.pointerType === "mouse") setOver(null); }}
            onFocus={e => { if (e.currentTarget.matches(":focus-visible")) setOver(card.id); }}
            onBlur={() => setOver(null)}
            onPointerDown={(e) => down(e, card.id)}
            onPointerMove={move}
            onPointerUp={up}
            onPointerCancel={cancel}
            onLostPointerCapture={e => { if (e.target === e.currentTarget) cancel(e); }}
            // A click also follows a drag, and that one does not count. From the keyboard detail is 0.
            onClick={(e) => { if ((!from.current.moved || !e.detail) && !out) { if (!e.detail && e.nativeEvent.isTrusted) passFocus(e.currentTarget); play(card.id); } from.current.moved = false; }}
          >
            <span className="hand-card"><i>{card.power}</i><span className="hand-crest">{card.crest}</span><img src={card.image} alt="" draggable={false} /><b>{card.name}</b><small>{card.text}</small></span>
          </button>
        );
      })}
      <span className="hand-sr" role="status">{played.length > 0 && `${cards.find((c) => c.id === played.at(-1))!.name} played, ${hand.length} left`}</span>
    </div>
  );
}
