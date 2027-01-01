import { useRef, useState, type CSSProperties, type PointerEvent } from "react";
import "./slant-panels.css";

type Panel = { name: string; role: string; note: string; color: string; /** A cut-out with a transparent background, standing on its bottom edge. */ image: string; pattern?: "rays" | "dots" | "rings" };
type Props = {
  label: string;
  panels: Panel[];
  onOpen?: (index: number) => void;
  /** False when the open panel is a choice: it then takes a click and stays, whatever the mouse passes on its way. */
  hover?: boolean;
  /** How many times wider the open panel is. */
  grow?: number;
  /** In degrees. */
  slant?: number;
  /** In ms. */
  duration?: number;
};

export function SlantPanels({ label, panels, onOpen, hover: byHover = true, grow = 2.1, slant = 8, duration = 560 }: Props) {
  const [open, setOpen] = useState(-1);
  const kind = useRef("");
  const mouse = useRef({ x: NaN, y: NaN });
  const lastTouch = useRef(-Infinity);
  const show = (i: number) => {
    if (i === open) return;
    setOpen(i);
    if (i >= 0) onOpen?.(i);
  };
  const hover = (e: PointerEvent, i: number) => {
    // A panel can slide under a mouse that stands still, and a tap also sends mouse events. Neither is a choice.
    const still = mouse.current.x === e.clientX && mouse.current.y === e.clientY;
    mouse.current = { x: e.clientX, y: e.clientY };
    if (!byHover || e.pointerType !== "mouse" || still || performance.now() - lastTouch.current < 800) return;
    show(i);
  };
  const press = (e: PointerEvent) => {
    kind.current = e.pointerType;
    if (e.pointerType === "touch") lastTouch.current = performance.now();
  };
  // The mouse has already opened it by pointing, so there only touch and keys can close a panel again.
  const click = (i: number) => { show(byHover && i === open && kind.current !== "mouse" ? -1 : i); kind.current = ""; };

  return (
    <div className="slants" role="group" aria-label={label} data-open={open >= 0 || undefined} onPointerDownCapture={press} onPointerLeave={(e) => byHover && e.pointerType === "mouse" && show(-1)} style={{ "--slant": `${slant}deg`, "--grow": grow, "--slant-ms": `${duration}ms` } as CSSProperties}>
      {panels.map((p, i) => (
        <button key={p.name} type="button" aria-expanded={i === open} style={{ "--own": p.color } as CSSProperties} onPointerMove={(e) => hover(e, i)} onClick={() => click(i)}>
          <span className="slants-back" data-pattern={p.pattern ?? "rays"} />
          <span className="slants-in">
            <img src={p.image} alt="" draggable={false} />
            <span className="slants-tag">
              <b>{p.name}</b>
              <small>{p.role}</small>
              <span className="slants-note"><span>{p.note}</span></span>
            </span>
          </span>
        </button>
      ))}
    </div>
  );
}
