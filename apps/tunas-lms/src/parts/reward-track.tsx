// Adapted from Pages & Parts: Indonesian words, and the app remembers what is taken.
import { useState, type CSSProperties } from "react";
import "./reward-track.css";

type Reward = { id: string; goal: number; name: string; image: string };
type Props = {
  /** What is counted, for example "players signed up". */
  label: string;
  value: number;
  /** From the lowest goal to the highest. */
  rewards: Reward[];
  /** Ids that are already taken. */
  claimed: string[];
  onClaim?: (id: string) => void;
  /** Time for the bar to reach a new value, in ms. */
  duration?: number;
  /** How high a reward jumps when it opens, in em. */
  jump?: number;
};

const short = (n: number) => n.toLocaleString("id-ID", { notation: "compact" });

export function RewardTrack({ label, value, rewards, claimed, onClaim, duration = 900, jump = 1 }: Props) {
  const [seen, setSeen] = useState({ value, from: value });
  if (seen.value !== value) setSeen({ value, from: seen.value });

  /** Goals are never evenly spread, cards always are. So every stretch between two nodes has its own scale. */
  const share = (v: number) => {
    const i = rewards.findIndex((r) => v < r.goal), n = rewards.length;
    if (i < 0) return 1;
    const start = i ? rewards[i - 1].goal : 0, left = i ? (i - 0.5) / n : 0;
    return left + ((v - start) / (rewards[i].goal - start)) * ((i + 0.5) / n - left);
  };
  const from = share(seen.from), to = share(value);
  const next = rewards.find((r) => value < r.goal);
  const fresh = rewards.filter((r) => seen.from < r.goal && value >= r.goal);

  return (
    <div className="track" role="group" aria-label={label} style={{ "--count": rewards.length, "--share": to, "--track-ms": `${duration}ms`, "--jump": `${jump}em` } as CSSProperties}>
      <div className="track-head"><b>{value.toLocaleString("id-ID")}</b><span>{label}</span><small>{next ? `${short(next.goal - value)} lagi` : "Semua terbuka"}</small></div>
      <div className="track-bar" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={rewards.at(-1)?.goal} aria-valuenow={Math.min(value, rewards.at(-1)?.goal ?? value)}><i /></div>
      <ul>
        {rewards.map((r, i) => {
          const state = value < r.goal ? "locked" : claimed.includes(r.id) ? "claimed" : "open";
          // The bar moves at one speed, so this is the moment it gets to the node.
          const late = to > from ? Math.max(0, ((i + 0.5) / rewards.length - from) / (to - from)) : 0;
          return (
            <li key={r.id} data-state={state} data-fresh={fresh.includes(r) || undefined} style={{ "--late": `${Math.min(1, late) * duration}ms` } as CSSProperties}>
              <span className="track-goal">{short(r.goal)}</span>
              <span className="track-node" aria-hidden="true" />
              <button type="button" aria-label={`${r.name}, ${state === "locked" ? `terbuka pada ${short(r.goal)}` : state === "open" ? "ambil" : "sudah diambil"}`} disabled={state === "locked"} aria-disabled={state === "claimed" || undefined} onClick={() => { if (state !== "open") return; onClaim?.(r.id); }}>
                <span className="track-art"><img src={r.image} alt="" draggable={false} /></span>
                <b>{r.name}</b>
                <span className="track-do">
                  {state === "locked" ? <svg viewBox="0 0 24 24"><path d="M7 11V8a5 5 0 0110 0v3M5.5 11h13v9h-13z" /></svg> : state === "open" ? <span>Ambil</span> : <svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <span className="track-sr" role="status">{fresh.length > 0 && `${fresh.map((r) => r.name).join(", ")} terbuka`}</span>
    </div>
  );
}
