// Adapted from Pages & Parts: Indonesian words.
import { useState, type CSSProperties } from "react";
import "./heat-map.css";

type Props = {
  label: string;
  /** Oldest first, a multiple of 7. */
  days: number[];
  /** What to call a day, for example "Tue 4 March". */
  name?: (index: number) => string;
  format?: (value: number) => string;
  /** How much the squares near the pointer grow. */
  bump?: number;
  /** Delay between weeks when the numbers change, in ms. */
  stagger?: number;
};

export function HeatMap({ label, days, name = (i) => `Hari ${i + 1}`, format = String, bump = 0.45, stagger = 22 }: Props) {
  const [at, setAt] = useState<number | null>(null);
  const weeks = days.length / 7;
  const top = Math.max(...days, 1);
  const seen = at ?? days.length - 1;
  const go = (to: number) => setAt(Math.max(0, Math.min(days.length - 1, to)));

  return (
    <div className="heat" style={{ "--weeks": weeks, "--step": `${stagger}ms` } as CSSProperties}>
      <div className="heat-head">
        <span>{at === null ? label : name(at)}</span>
        <b>{format(at === null ? days.reduce((a, b) => a + b, 0) : days[at])}</b>
      </div>
      {/* One stop for the Tab key instead of one per day. */}
      <div
        className="heat-days"
        role="slider"
        tabIndex={0}
        aria-label={`${label}, hari`}
        aria-valuemin={1}
        aria-valuemax={days.length}
        aria-valuenow={seen + 1}
        aria-valuetext={`${name(seen)}, ${format(days[seen])}`}
        onPointerMove={(e) => {
          const box = e.currentTarget.getBoundingClientRect();
          const part = (v: number, n: number) => Math.max(0, Math.min(n - 1, Math.floor(v * n)));
          setAt(part((e.clientX - box.left) / box.width, weeks) * 7 + part((e.clientY - box.top) / box.height, 7));
        }}
        onPointerLeave={() => setAt(null)}
        onBlur={() => setAt(null)}
        onKeyDown={(e) => {
          const by = { ArrowLeft: -7, ArrowRight: 7, ArrowUp: -1, ArrowDown: 1 }[e.key];
          if (!by) return;
          e.preventDefault();
          go(seen + (at === null ? 0 : by));
        }}
      >
        {days.map((v, i) => {
          const far = at === null ? 9 : Math.hypot(Math.floor(i / 7) - Math.floor(at / 7), (i % 7) - (at % 7));
          const near = Math.max(0, 1 - far / 2.4);
          return <i key={i} data-level={v && Math.ceil((v / top) * 4)} data-at={i === at || undefined} style={{ "--week": Math.floor(i / 7), scale: near ? (1 + bump * near).toFixed(3) : undefined, zIndex: near ? Math.ceil(near * 9) : undefined } as CSSProperties} />;
        })}
      </div>
      <div className="heat-foot" aria-hidden="true">Sedikit{[0, 1, 2, 3, 4].map((l) => <i key={l} data-level={l} />)}Banyak</div>
    </div>
  );
}
