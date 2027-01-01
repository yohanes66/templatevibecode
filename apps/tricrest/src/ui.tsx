import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";
import { art } from "./art.ts";
import { crestInfo, type Crest, type Effect } from "./content.ts";
import { sfx } from "./sound.ts";

export const gallery = "https://pagesandparts.web.id";
/** Every part of Pages & Parts in this game, and where it is. */
export const parts = [
  ["slant-panels", "Slanted panels", "Choosing your fighter"],
  ["festive-button", "Festive button", "Every big button"],
  ["card-hand", "Hand of cards", "Your hand in the ring"],
  ["health-bar", "Health bar", "Both fighters"],
  ["inventory-grid", "Inventory", "Your bag"],
  ["hold-to-confirm", "Hold to confirm", "Going all in"],
  ["combo-counter", "Combo counter", "Hits of an ultimate"],
  ["loot-chest", "Loot chest", "After a win"],
  ["level-bar", "Level up", "Camp and results"],
  ["elastic-slider", "Elastic slider", "Volume in the settings"],
  ["bot-companion", "Bot companion", "How to play"],
  ["copy-button", "Copy button", "This list"],
] as const;
export type PartSlug = (typeof parts)[number][0];

/** Marks a component of the gallery. With the labels on, it shows its name and links to its page. */
export function Part({ slug, className = "", children }: { slug: PartSlug; className?: string; children: ReactNode }) {
  return (
    <div className={`part ${className}`}>
      {children}
      <a className="part-tag" href={`${gallery}/components/${slug}`} target="_blank" rel="noreferrer">{parts.find(([s]) => s === slug)![1]}</a>
    </div>
  );
}

export const Medal = ({ crest }: { crest: Crest | "hidden" }) => crest === "hidden"
  ? <span className="medal medal-hidden" role="img" aria-label="Hidden crest">?</span>
  : <img className="medal" src={art.crest(crest)} alt={crestInfo[crest].name} draggable={false} />;

/** Blade cuts Spell, Spell slips past Guard, Guard stops Blade. */
export const Triangle = () => (
  <ul className="triangle">
    {([["blade", "spell"], ["spell", "guard"], ["guard", "blade"]] as [Crest, Crest][]).map(([a, b]) => (
      <li key={a}><Medal crest={a} /><span>{crestInfo[a].verb}</span><Medal crest={b} /></li>
    ))}
  </ul>
);

export const effectText = (e?: Effect) => !e ? "Heavy hit" : { armor: `Armour +${e.amount}`, heal: `Heal ${e.amount}`, burn: `Burn ${e.amount} ${e.amount === 1 ? "round" : "rounds"}`, charge: `Charge +${e.amount}`, peek: "See next card" }[e.kind];

export function Sheet({ title, open, onClose, children, wide = false }: { title: string; open: boolean; onClose: () => void; children: ReactNode; wide?: boolean }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const box = ref.current!;
    if (open && !box.open) box.showModal();
    if (!open && box.open) box.close();
  }, [open]);
  return (
    <dialog ref={ref} className="sheet" data-wide={wide || undefined} aria-label={title} onClose={onClose} onClick={(e) => e.target === e.currentTarget && onClose()}>
      {open && (
        <div className="sheet-in">
          <header><h2>{title}</h2><button type="button" className="round" aria-label="Close" onClick={() => { sfx("press"); onClose(); }}><X /></button></header>
          {children}
        </div>
      )}
    </dialog>
  );
}
