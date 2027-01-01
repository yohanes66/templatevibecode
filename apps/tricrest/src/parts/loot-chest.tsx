import { useEffect, useState, type CSSProperties } from "react";
import "./loot-chest.css";

type Props = {
  /** Pictures of the same chest, shut and open. */
  closed: string;
  opened: string;
  /** One per chest. After the last one it starts over. */
  rewards: { name: string; rarity: string; image: string; color: string }[];
  onOpen?: (index: number) => void;
  /** How long it shakes before it opens, in ms. */
  tension?: number;
  /** How high the reward rises, in em. */
  rise?: number;
};

export function LootChest({ closed, opened, rewards, onOpen, tension = 900, rise = 10 }: Props) {
  const [state, setState] = useState<"shut" | "shaking" | "open">("shut");
  const [turn, setTurn] = useState(0);
  const index = turn % rewards.length;
  const reward = rewards[index];

  useEffect(() => {
    if (state !== "shaking") return;
    const timer = setTimeout(() => { setState("open"); onOpen?.(index); }, tension);
    return () => clearTimeout(timer);
  }, [state]);

  const press = () => {
    if (state === "shut") setState("shaking");
    if (state === "open") { setState("shut"); setTurn(turn + 1); }
  };

  return (
    <button type="button" className="loot" data-state={state} onClick={press} style={{ "--tension": `${tension}ms`, "--rise": `${rise}em`, "--loot": reward.color } as CSSProperties}>
      <span className="loot-stage" aria-hidden="true">
        <span className="loot-chest"><img src={closed} alt="" draggable={false} /><img src={opened} alt="" draggable={false} /></span>
        {state === "open" && (
          <span className="loot-prize">
            <i className="loot-rays" />
            {Array.from({ length: 14 }, (_, i) => <i key={i} className="loot-spark" style={{ "--turn": `${i * 25.7}deg`, "--far": `${i % 2 ? 4.4 : 6}em` } as CSSProperties} />)}
            <img src={reward.image} alt="" draggable={false} />
          </span>
        )}
      </span>
      <span className="loot-label" role="status">
        {state === "open" ? <span key={turn}><b>{reward.name}</b><small>{reward.rarity}</small></span> : <span key={state}>{state === "shut" ? "Open the chest" : "Something moves"}</span>}
      </span>
    </button>
  );
}
