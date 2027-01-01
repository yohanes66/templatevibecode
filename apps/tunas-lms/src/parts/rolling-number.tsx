import type { CSSProperties } from "react";
import "./rolling-number.css";

type Props = {
  value: number;
  /** Anything Intl.NumberFormat accepts. */
  format?: Intl.NumberFormatOptions;
  /** How long one column takes, in ms. */
  duration?: number;
  /** Extra delay for each column to the right, in ms. */
  stagger?: number;
};

export function RollingNumber({ value, format = { style: "currency", currency: "USD" }, duration = 900, stagger = 45 }: Props) {
  const text = new Intl.NumberFormat("en-US", format).format(value);

  return (
    <span className="rolling" style={{ "--rolling-ms": `${duration}ms`, "--rolling-step": `${stagger}ms` } as CSSProperties}>
      <span className="rolling-sr">{text}</span>
      {/* Keys count from the right, so the cents stay the cents when the number grows a digit. */}
      {[...text].map((char, i) =>
        /\d/.test(char) ? (
          <span className="rolling-digit" key={text.length - i} aria-hidden="true" style={{ "--n": +char, "--i": i } as CSSProperties}>
            <span>{[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => <span key={d}>{d}</span>)}</span>
          </span>
        ) : (
          <span key={text.length - i} aria-hidden="true">{char}</span>
        ),
      )}
    </span>
  );
}
