// Adapted from Pages & Parts: Indonesian words, and without a clock. Children get all the time they need, so the lesson says when the row is broken.
import type { CSSProperties } from "react";
import "./combo-counter.css";

type Props = {
  /** Right answers in a row. Set it to 0 to start over. */
  hits: number;
  /** From how many hits a word is used, lowest first. */
  grades?: [from: number, word: string, color: string][];
  /** How hard the number jumps. */
  kick?: number;
};

const words: NonNullable<Props["grades"]> = [[1, "Bagus", "#a9d4ff"], [3, "Hebat", "#9be8c4"], [4, "Luar biasa", "#ffc53d"]];

export function ComboCounter({ hits, grades = words, kick = 1.5 }: Props) {
  const [, word, color] = grades.findLast(([from]) => hits >= from) ?? grades[0];
  return (
    <div className="combo" data-on={hits > 0 || undefined} role="status" style={{ "--kick": kick, "--grade": color, "--tilt": `${hits % 2 ? 7 : -7}deg` } as CSSProperties}>
      <span className="combo-count"><b key={hits}>{hits}</b><small>beruntun</small></span>
      <span className="combo-word"><span key={word}>{word}</span></span>
    </div>
  );
}
