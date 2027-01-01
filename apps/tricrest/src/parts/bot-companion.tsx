import { useEffect, useState, type CSSProperties } from "react";
import "./bot-companion.css";

type Pose = "idle" | "blink" | "think" | "talk" | "happy" | "oops" | "sleep";
type Props = {
  name: string;
  /** One picture for every pose, all with the feet in the same place. */
  poses: Record<Pose, string>;
  mood?: Exclude<Pose, "blink" | "talk">;
  /** It moves its mouth for as long as this is appearing. */
  says?: string;
  onPoke?: () => void;
  /** Time for one word, in ms. */
  pace?: number;
  /** How much it stretches when it changes its pose. */
  bounce?: number;
};

export function BotCompanion({ name, poses, mood = "idle", says = "", onPoke, pace = 130, bounce = 0.14 }: Props) {
  const words = says ? says.split(" ") : [];
  const [seen, setSeen] = useState({ says, count: 0 });
  const [blink, setBlink] = useState(false);
  if (seen.says !== says) setSeen({ says, count: 0 });
  const talking = seen.count < words.length;

  useEffect(() => {
    if (!talking) return;
    const timer = setTimeout(() => setSeen((s) => ({ ...s, count: s.count + 1 })), pace);
    return () => clearTimeout(timer);
  }, [seen, talking, pace]);

  // Never at the same beat, otherwise it looks like a machine.
  useEffect(() => {
    if (mood !== "idle" || talking) return setBlink(false);
    const timer = setTimeout(() => setBlink(!blink), blink ? 130 : 1800 + Math.random() * 2600);
    return () => clearTimeout(timer);
  }, [blink, mood, talking]);

  const base = talking ? "talk" : mood;
  const pose: Pose = talking ? (seen.count % 2 ? "idle" : "talk") : blink ? "blink" : mood;

  return (
    <div className="pal" data-mood={base} style={{ "--bounce": bounce } as CSSProperties}>
      <button type="button" aria-label={`Poke ${name}`} onClick={onPoke}>
        {/* The key starts the stretch again for every new mood, but not for a blink or a word. */}
        <span key={base}>{(Object.keys(poses) as Pose[]).map((p) => <img key={p} src={poses[p]} alt="" data-on={p === pose || undefined} draggable={false} />)}</span>
      </button>
      <div className="pal-bubble" key={says} data-empty={!says || undefined}>
        <p aria-hidden="true">{words.map((word, i) => <span key={i} data-on={i < seen.count || undefined}>{word} </span>)}</p>
      </div>
      {mood === "sleep" && !talking && <span className="pal-snore" aria-hidden="true"><b>z</b><b>z</b><b>z</b></span>}
      <span className="pal-sr" role="status">{says}</span>
    </div>
  );
}
