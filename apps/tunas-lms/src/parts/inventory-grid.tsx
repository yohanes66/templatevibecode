// Adapted from Pages & Parts: Indonesian words.
import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import "./inventory-grid.css";

type Item = { id: string; name: string; note: string; image: string; color: string; count?: number };
type Props = {
  label: string;
  items: Item[];
  columns?: number;
  rows?: number;
  onChange?: (slots: (string | null)[]) => void;
  /** How big the held item gets. */
  lift?: number;
  /** Time to settle in a slot, in ms. */
  duration?: number;
};

export function InventoryGrid({ label, items, columns = 4, rows = 3, onChange, lift = 1.25, duration = 380 }: Props) {
  const total = columns * rows;
  const [slots, setSlots] = useState<(string | null)[]>(() => Array.from({ length: total }, (_, i) => items[i]?.id ?? null));
  const [held, setHeld] = useState<{ id: string; x: number; y: number } | null>(null);
  const [picked, setPicked] = useState(items[0]?.id);
  const [said, setSaid] = useState("");
  const contact = useRef<number | null>(null);
  const from = useRef({ x: 0, y: 0, cell: 1 });

  /** The slot at some distance in slots from another one, or nothing when that is outside the bag. */
  const near = (slot: number, dx: number, dy: number) => {
    const x = (slot % columns) + dx, y = Math.floor(slot / columns) + dy;
    return x < 0 || y < 0 || x >= columns || y >= rows ? -1 : y * columns + x;
  };
  const move = (id: string, to: number) => {
    const at = slots.indexOf(id);
    if (to < 0 || to === at) return;
    const next = [...slots];
    [next[at], next[to]] = [next[to], next[at]];
    setSlots(next);
    onChange?.(next);
    setSaid(`${items.find((i) => i.id === id)!.name}, baris ${Math.floor(to / columns) + 1}, kolom ${(to % columns) + 1}`);
  };

  const target = held ? near(slots.indexOf(held.id), Math.round(held.x / from.current.cell), Math.round(held.y / from.current.cell)) : -1;
  const down = (e: PointerEvent<HTMLElement>, id: string) => {
    if (e.button || (e.isTrusted && !e.isPrimary)) return;
    contact.current = e.pointerId;
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* The native touch may already be implicitly captured. */ }
    from.current = { x: e.clientX, y: e.clientY, cell: e.currentTarget.parentElement!.offsetWidth / columns };
    setPicked(id);
    setHeld({ id, x: 0, y: 0 });
  };
  const cancel = (e: PointerEvent) => { if (contact.current === e.pointerId) { contact.current = null; setHeld(null); } };
  const drop = (e: PointerEvent) => { if (contact.current !== e.pointerId) return; contact.current = null; if (held) move(held.id, target); setHeld(null); };
  const key = (e: KeyboardEvent, id: string) => {
    const way = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (!way) return;
    e.preventDefault();
    move(id, near(slots.indexOf(id), way[0], way[1]));
  };
  const info = items.find((i) => i.id === picked);

  return (
    <div className="bag" role="group" aria-label={`${label}. Pindahkan dengan tombol panah`} style={{ "--cols": columns, "--rows": rows, "--lift": lift, "--bag-ms": `${duration}ms` } as CSSProperties}>
      <div className="bag-head"><b>{label}</b><span>{items.length} / {total}</span></div>
      <div className="bag-grid">
        {slots.map((_, i) => <i key={i} data-over={i === target || undefined} />)}
        {items.map((item) => {
          const on = held?.id === item.id, slot = slots.indexOf(item.id);
          return (
            <button
              key={item.id}
              type="button"
              aria-label={item.name}
              data-held={on || undefined}
              data-picked={picked === item.id || undefined}
              style={{ "--col": slot % columns, "--row": Math.floor(slot / columns), "--x": `${on ? held.x : 0}px`, "--y": `${on ? held.y : 0}px`, "--rare": item.color } as CSSProperties}
              onFocus={() => setPicked(item.id)}
              onPointerDown={(e) => down(e, item.id)}
              onPointerMove={(e) => on && contact.current === e.pointerId && setHeld({ id: item.id, x: e.clientX - from.current.x, y: e.clientY - from.current.y })}
              onPointerUp={drop}
              onPointerCancel={cancel}
              onLostPointerCapture={e => { if (e.target === e.currentTarget) cancel(e); }}
              onKeyDown={(e) => key(e, item.id)}
            >
              <span><img src={item.image} alt="" draggable={false} />{item.count && <b>{item.count}</b>}</span>
            </button>
          );
        })}
      </div>
      {info && <p className="bag-info" key={info.id}><i style={{ background: info.color }} /><b>{info.name}</b>{info.note}</p>}
      <span className="bag-sr" role="status">{said}</span>
    </div>
  );
}
