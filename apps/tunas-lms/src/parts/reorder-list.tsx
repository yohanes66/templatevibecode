// Adapted from Pages & Parts: Indonesian words.
import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import "./reorder-list.css";

type Item = { id: string; label: string; icon: ReactNode; color: string };
type Props = {
  items: Item[];
  onChange?: (ids: string[]) => void;
  /** How big the held row gets. */
  lift?: number;
  /** Tilt of the held row, in degrees. */
  tilt?: number;
};

export function ReorderList({ items, onChange, lift = 1.05, tilt = -2 }: Props) {
  const [order, setOrder] = useState(() => items.map((i) => i.id));
  const [held, setHeld] = useState<{ id: string; y: number } | null>(null);
  const [said, setSaid] = useState("");
  const contact = useRef<number | null>(null);
  const from = useRef({ y: 0, index: 0, row: 1 });

  const place = (id: string, to: number) => {
    to = Math.max(0, Math.min(order.length - 1, to));
    if (order[to] === id) return;
    const next = order.filter((x) => x !== id);
    next.splice(to, 0, id);
    setOrder(next);
    onChange?.(next);
  };
  const down = (e: PointerEvent<HTMLElement>, id: string) => {
    if (e.button || (e.isTrusted && !e.isPrimary)) return;
    contact.current = e.pointerId;
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* The native touch may already be implicitly captured. */ }
    from.current = { y: e.clientY, index: order.indexOf(id), row: e.currentTarget.offsetHeight };
    setHeld({ id, y: 0 });
  };
  const move = (e: PointerEvent) => {
    if (!held || contact.current !== e.pointerId) return;
    const y = e.clientY - from.current.y;
    setHeld({ ...held, y });
    place(held.id, from.current.index + Math.round(y / from.current.row));
  };
  const release = (e: PointerEvent) => { if (contact.current === e.pointerId) { contact.current = null; setHeld(null); } };
  const key = (e: KeyboardEvent, item: Item) => {
    const by = { ArrowUp: -1, ArrowDown: 1 }[e.key];
    if (!by) return;
    e.preventDefault();
    const to = Math.max(0, Math.min(order.length - 1, order.indexOf(item.id) + by));
    place(item.id, to);
    setSaid(`${item.label}, urutan ${to + 1} dari ${order.length}`);
  };

  return (
    <div className="reorder" style={{ "--rows": items.length, "--lift": lift, "--turn": `${tilt}deg` } as CSSProperties}>
      <ul>
        {items.map((item) => {
          const on = held?.id === item.id;
          const index = order.indexOf(item.id);
          return (
            <li
              key={item.id}
              data-held={on || undefined}
              // The held row follows the pointer from where it was picked up, whatever its place is now.
              style={{ "--at": on ? from.current.index : index, "--drag": `${on ? held.y : 0}px` } as CSSProperties}
              onPointerDown={(e) => down(e, item.id)}
              onPointerMove={move}
              onPointerUp={release}
              onPointerCancel={release}
              onLostPointerCapture={e => { if (e.target === e.currentTarget) release(e); }}
            >
              <div>
                <i style={{ background: item.color }} aria-hidden="true">{item.icon}</i>
                {item.label}
                <button type="button" aria-label={`Pindahkan ${item.label} dengan tombol panah atas dan bawah`} onKeyDown={(e) => key(e, item)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9h14M5 15h14" /></svg></button>
              </div>
            </li>
          );
        })}
      </ul>
      <span className="reorder-sr" role="status">{said}</span>
    </div>
  );
}
