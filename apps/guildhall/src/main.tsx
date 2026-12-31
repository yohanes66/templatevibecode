import React, { useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDownUp,
  ArrowLeft,
  ArrowRight,
  Backpack,
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  Compass,
  Flag,
  Flame,
  Gem,
  Heart,
  House,
  Map as MapIcon,
  Minus,
  Plus,
  Search,
  Shield,
  Sparkles,
  Swords,
  Users,
  X,
  Zap,
  Target,
  Crown,
  Coins,
  Footprints,
  Lock,
  RefreshCw,
  Menu,
  PanelLeftClose,
  CircleCheck,
  ScrollText,
  Settings2,
  CircleDot,
  Crosshair,
  MapPin,
  Sword,
  Shirt,
  Orbit,
  Hand,
  Wind,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import "@fontsource-variable/inter";
import "@fontsource-variable/alegreya";
import "@fontsource/barlow-condensed/600.css";
import "@fontsource/barlow-condensed/700.css";
import "./styles.css";
import "./field.css";
import { Seal } from "./seals";
import type { SealName } from "./seals";
import { items, slots, slotNames, quests, members, skills } from "./content";
import type { Item, Slot, SkillId } from "./content";

const art = (name: string) =>
  import.meta.env.BASE_URL + "art/" + name + ".webp";
const pages = [
  { id: "camp", name: "Camp", icon: House },
  { id: "loadout", name: "Loadout", icon: Backpack },
  { id: "skills", name: "Skill tree", icon: Sparkles },
  { id: "quests", name: "Quest map", icon: Compass },
  { id: "party", name: "Party", icon: Users },
] as const;
type Page = (typeof pages)[number]["id"];
type State = {
  equipment: Partial<Record<Slot, string>>;
  health: number;
  gold: number;
  xp: number;
  tonics: number;
  skillPoints: number;
  unlocked: SkillId[];
  questSteps: Record<string, number>;
  expeditionBonus: Record<string, { gold: number; xp: number }>;
  claimed: string[];
  tracked: string;
  party: string[];
};
const initial: State = {
  equipment: {
    weapon: "sword",
    offhand: "shield",
    armor: "armor",
    boots: "boots",
  },
  health: 86,
  gold: 1240,
  xp: 680,
  tonics: 3,
  skillPoints: 4,
  unlocked: ["foundation", "strike"],
  questSteps: { beacon: 1, forest: 0, ruins: 0, harbor: 0 },
  expeditionBonus: {},
  claimed: [],
  tracked: "beacon",
  party: ["arven", "torren", "miri"],
};
const KEY = "guildhall:v1";
function readState(): State {
  try {
    const s = localStorage.getItem(KEY);
    if (s) {
      const v = JSON.parse(s);
      return { ...initial, ...v };
    }
  } catch {}
  return initial;
}
const getPage = (): Page => {
  const id = location.hash.slice(1);
  return pages.some((p) => p.id === id) ? (id as Page) : "camp";
};
const fmt = (v: number) => v.toLocaleString("en-US");
const rarityClass = (item: Item) => item.rarity.toLowerCase();
const slotIcon: Record<Slot, LucideIcon> = {
  weapon: Sword,
  offhand: Shield,
  armor: Shirt,
  boots: Footprints,
  cloak: Wind,
  ring: CircleDot,
};
function ArtSeal({ name, size = 32 }: { name: string; size?: number }) {
  return (
    <img
      className="art-seal"
      alt=""
      draggable={false}
      src={art("seal-" + name)}
      width={size}
      height={size}
    />
  );
}
function Glyph({
  icon: Icon,
  size = 18,
  className = "",
}: {
  icon: LucideIcon;
  size?: number;
  className?: string;
}) {
  return (
    <Icon
      size={size}
      strokeWidth={1.7}
      className={className}
      aria-hidden="true"
    />
  );
}
function ItemArt({ item, className = "" }: { item: Item; className?: string }) {
  return (
    <div className={"item-art " + rarityClass(item) + " " + className}>
      <img src={art("item-" + item.art)} alt="" draggable={false} />
    </div>
  );
}
function Portrait({
  index,
  name,
  size = "",
}: {
  index: number;
  name: string;
  size?: string;
}) {
  return (
    <img
      className={"portrait " + size}
      src={art("portrait-" + index)}
      alt={name}
      draggable={false}
    />
  );
}
function Bar({
  value,
  max = 100,
  className = "",
}: {
  value: number;
  max?: number;
  className?: string;
}) {
  return (
    <div
      className={"progress " + className}
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
    >
      <span style={{ width: Math.min(100, (value / max) * 100) + "%" }} />
    </div>
  );
}
function SectionTitle({
  eyebrow,
  title,
  right,
}: {
  eyebrow?: string;
  title: string;
  right?: React.ReactNode;
}) {
  return (
    <div className="section-title">
      <div>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h2>{title}</h2>
      </div>
      {right}
    </div>
  );
}
function App() {
  const [page, setPage] = useState<Page>(getPage),
    [state, setState] = useState<State>(readState),
    [selected, setSelected] = useState("cloak"),
    [filter, setFilter] = useState("All"),
    [query, setQuery] = useState(""),
    [sort, setSort] = useState(false),
    [toast, setToast] = useState(""),
    [skill, setSkill] = useState<SkillId>("edge"),
    [quest, setQuest] = useState(state.tracked),
    [settings, setSettings] = useState(false),
    [slotFilter, setSlotFilter] = useState<Slot | null>(null),
    [dragSlot, setDragSlot] = useState<Slot | null>(null),
    [equipFlash, setEquipFlash] = useState<Slot | null>(null),
    [approach, setApproach] = useState<"power" | "guard" | "agility">("guard"),
    [expedition, setExpedition] = useState<{
      quest: string;
      step: number;
      cost: number;
      style: string;
      gold: number;
      xp: number;
    } | null>(null);
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {}
  }, [state]);
  useEffect(() => {
    let f = () => setPage(getPage());
    addEventListener("hashchange", f);
    return () => removeEventListener("hashchange", f);
  }, []);
  useEffect(() => {
    if (!toast) return;
    let a = setTimeout(() => setToast(""), 2800);
    return () => clearTimeout(a);
  }, [toast]);
  useEffect(() => {
    if (!equipFlash) return;
    const timer = setTimeout(() => setEquipFlash(null), 650);
    return () => clearTimeout(timer);
  }, [equipFlash]);
  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSettings(false);
        setSlotFilter(null);
      }
    };
    addEventListener("keydown", on);
    return () => removeEventListener("keydown", on);
  }, []);
  const navigate = (target: Page) => {
    if (page !== target) {
      setPage(target);
      location.hash = target;
      window.scrollTo(0, 0);
    }
  };
  const orderRequested = useRef(false);
  function focusOrder() {
    if (!window.matchMedia("(max-width: 920px)").matches) return;
    const target = document.querySelector<HTMLElement>(".field-order");
    if (target) {
      target.focus({ preventScroll: true });
      target.scrollIntoView({
        block: "start",
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
    }
  }
  function selectExpedition(id: string, fromCamp = false) {
    setQuest(id);
    if (fromCamp) {
      orderRequested.current = true;
      navigate("quests");
    } else requestAnimationFrame(focusOrder);
  }
  useEffect(() => {
    if (page === "quests" && orderRequested.current) {
      orderRequested.current = false;
      requestAnimationFrame(focusOrder);
    }
  }, [page, quest]);
  const equipped = Object.values(state.equipment);
  const level = 12 + Math.floor(state.xp / 1200),
    levelXP = state.xp % 1200;
  const item = items.find((i) => i.id === selected) ?? items[0];
  const tracked = quests.find((q) => q.id === state.tracked) ?? quests[0];
  const activeQuest = quests.find((q) => q.id === quest) ?? tracked;
  const chosenSkill = skills.find((s) => s.id === skill)!;
  const stats = useMemo(() => {
    const s = { power: 35, guard: 24, agility: 28 };
    Object.values(state.equipment).forEach((id) => {
      const i = items.find((j) => j.id === id);
      if (i?.stat) s[i.stat] += i.value;
    });
    state.unlocked.forEach((id) => {
      if (id === "foundation") s.power += 5;
      if (id === "strike") s.power += 8;
      if (id === "ward") s.guard += 10;
      if (id === "rush") s.agility += 8;
      if (id === "edge") s.power += 12;
      if (id === "bulwark") s.guard += 12;
      if (id === "vigil") s.agility += 6;
      if (id === "oath") {
        s.power += 10;
        s.guard += 10;
      }
    });
    return s;
  }, [state.equipment, state.unlocked]);
  const approaches = [
    {
      id: "power" as const,
      name: "Press on",
      verb: "Fight for +20 gold",
      gold: 20,
      xp: 0,
      bonus: state.party.includes("arven") ? 6 : 0,
    },
    {
      id: "guard" as const,
      name: "Hold formation",
      verb: "Shield the company",
      gold: 0,
      xp: 0,
      bonus: state.party.includes("torren") ? 12 : 0,
    },
    {
      id: "agility" as const,
      name: "Find a detour",
      verb: "Explore for +30 XP",
      gold: 0,
      xp: 30,
      bonus: state.party.includes("miri") ? 12 : 0,
    },
  ];
  function travelCost(q: (typeof quests)[number], key: typeof approach) {
    const a = approaches.find((x) => x.id === key)!;
    const terrain: Record<string, Record<typeof approach, number>> = {
      beacon: { power: 0, guard: -14, agility: 6 },
      forest: { power: 14, guard: 9, agility: -18 },
      ruins: { power: -17, guard: 5, agility: 15 },
      harbor: { power: 16, guard: 0, agility: -13 },
    };
    const obstacle =
      q.level * 5 +
      (state.questSteps[q.id] ?? 0) * 6 +
      terrain[q.id][key] -
      (state.party.includes("sera") ? 4 : 0);
    return Math.max(
      2,
      Math.min(30, Math.round(13 + (obstacle - stats[key] - a.bonus) / 3)),
    );
  }
  function embark(q: (typeof quests)[number]) {
    if (
      expedition ||
      state.claimed.includes(q.id) ||
      (state.questSteps[q.id] ?? 0) >= q.steps.length
    )
      return;
    const cost = travelCost(q, approach);
    if (state.health <= cost) {
      setToast("Rest or use a tonic before departure");
      return;
    }
    const tactic = approaches.find((x) => x.id === approach)!;
    const next = {
      quest: q.id,
      step: state.questSteps[q.id] ?? 0,
      cost,
      style: tactic.name,
      gold: tactic.gold,
      xp: tactic.xp,
    };
    setExpedition(next);
  }
  useEffect(() => {
    if (!expedition) return;
    const timer = setTimeout(
      () => {
        setState((v) => ({
          ...v,
          health: Math.max(1, v.health - expedition.cost),
          questSteps: {
            ...v.questSteps,
            [expedition.quest]: Math.min(
              quests.find((q) => q.id === expedition.quest)!.steps.length,
              expedition.step + 1,
            ),
          },
          expeditionBonus: {
            ...v.expeditionBonus,
            [expedition.quest]: {
              gold:
                (v.expeditionBonus[expedition.quest]?.gold ?? 0) +
                expedition.gold,
              xp:
                (v.expeditionBonus[expedition.quest]?.xp ?? 0) + expedition.xp,
            },
          },
        }));
        setToast(
          `${expedition.style} · Objective reached · −${expedition.cost} HP${expedition.gold ? "; +" + expedition.gold + " gold" : expedition.xp ? "; +" + expedition.xp + " XP" : ""}`,
        );
        setExpedition(null);
      },
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? 100
        : 1100,
    );
    return () => clearTimeout(timer);
  }, [expedition]);
  const comparison = (() => {
    if (!item.slot || !item.stat || equipped.includes(item.id)) return [];
    const current = items.find((i) => i.id === state.equipment[item.slot!]);
    const deltas: Record<string, number> = { [item.stat]: item.value };
    if (current?.stat)
      deltas[current.stat] = (deltas[current.stat] ?? 0) - current.value;
    return Object.entries(deltas).filter(([, delta]) => delta !== 0);
  })();
  function equip(id: string, slot?: Slot) {
    const i = items.find((x) => x.id === id);
    if (!i?.slot || (slot && i.slot !== slot)) {
      setToast("That item does not fit this slot.");
      return;
    }
    setState((v) => ({ ...v, equipment: { ...v.equipment, [i.slot!]: id } }));
    setSelected(id);
    setSlotFilter(null);
    setEquipFlash(i.slot);
    setToast(i.name + " equipped");
  }
  function unequip(i: Item) {
    if (!i.slot) return;
    setState((v) => {
      const e = { ...v.equipment };
      delete e[i.slot!];
      return { ...v, equipment: e };
    });
    setToast(i.name + " unequipped");
  }
  function useTonic() {
    if (state.tonics === 0 || state.health === 100) return;
    setState((v) => ({
      ...v,
      health: Math.min(100, v.health + 35),
      tonics: v.tonics - 1,
    }));
    setToast("Health restored");
  }
  function claim(id: string) {
    const q = quests.find((q) => q.id === id)!;
    if (
      state.claimed.includes(id) ||
      (state.questSteps[id] ?? 0) < q.steps.length
    )
      return;
    setState((v) => ({
      ...v,
      claimed: [...v.claimed, id],
      gold: v.gold + q.reward + (v.expeditionBonus[id]?.gold ?? 0),
      xp: v.xp + 180 + (v.expeditionBonus[id]?.xp ?? 0),
      skillPoints: v.skillPoints + 1,
    }));
    setToast(
      "Reward claimed · +" +
        (q.reward + (state.expeditionBonus[id]?.gold ?? 0)) +
        " gold · +" +
        (180 + (state.expeditionBonus[id]?.xp ?? 0)) +
        " XP",
    );
  }
  function unlock() {
    if (
      state.unlocked.includes(skill) ||
      chosenSkill.cost > state.skillPoints ||
      (chosenSkill.parent && !state.unlocked.includes(chosenSkill.parent))
    )
      return;
    setState((v) => ({
      ...v,
      skillPoints: v.skillPoints - chosenSkill.cost,
      unlocked: [...v.unlocked, skill],
    }));
    setToast(chosenSkill.name + " unlocked");
  }
  const filtered = items
    .filter(
      (i) =>
        (filter === "All" || i.type === filter) &&
        (!slotFilter || i.slot === slotFilter) &&
        i.name.toLowerCase().includes(query.toLowerCase()) &&
        (i.id !== "potion" || state.tonics > 0),
    )
    .sort((a, b) => (sort ? b.value - a.value : a.art - b.art));
  function statRows() {
    return (
      <div className="stat-row">
        {(
          [
            { id: "power", label: "Power", icon: Swords },
            { id: "guard", label: "Guard", icon: Shield },
            { id: "agility", label: "Agility", icon: Zap },
          ] as const
        ).map((s) => (
          <div className="stat" key={s.id}>
            <ArtSeal name={s.id} size={27} />
            <div>
              <span>{s.label}</span>
              <strong>{stats[s.id]}</strong>
            </div>
          </div>
        ))}
      </div>
    );
  }
  useEffect(() => {
    if (filtered.length && !filtered.some((i) => i.id === selected))
      setSelected(filtered[0].id);
  }, [filter, query, slotFilter, state.tonics, selected]);
  function gearSlot(s: Slot) {
    const id = state.equipment[s];
    const i = items.find((x) => x.id === id);
    const Icon = slotIcon[s];
    return (
      <button
        key={s}
        className={
          "gear-slot " +
          (slotFilter === s ? "is-selected " : "") +
          (dragSlot === s ? "drop-ready " : "") +
          (equipFlash === s ? "recently-equipped " : "") +
          (i ? "filled" : "")
        }
        onClick={() => {
          setSlotFilter(slotFilter === s ? null : s);
          setFilter("All");
          setQuery("");
          if (i) setSelected(i.id);
          else {
            const compatible = items.find((item) => item.slot === s);
            if (compatible) setSelected(compatible.id);
          }
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setDragSlot(s);
        }}
        onDragLeave={() => setDragSlot(null)}
        onDrop={(e) => {
          e.preventDefault();
          setDragSlot(null);
          equip(e.dataTransfer.getData("text/plain"), s);
        }}
        aria-label={slotNames[s] + (i ? ": " + i.name : ", empty")}
      >
        <span className="slot-label">{slotNames[s]}</span>
        {i ? (
          <ItemArt item={i} />
        ) : (
          <span className="slot-empty">
            <Glyph icon={Icon} size={24} />
            <Plus size={12} />
          </span>
        )}
        <span className="slot-name">{i?.name ?? "Empty"}</span>
      </button>
    );
  }
  function inventoryCard(i: Item) {
    return (
      <button
        key={i.id}
        className={"inventory-item " + (selected === i.id ? "selected" : "")}
        draggable={i.type === "Gear"}
        onDragStart={(e) => {
          e.dataTransfer.setData("text/plain", i.id);
          e.dataTransfer.effectAllowed = "move";
        }}
        onClick={() => setSelected(i.id)}
        aria-pressed={selected === i.id}
      >
        <ItemArt item={i} />
        {equipped.includes(i.id) && (
          <span className="equipped-dot" title="Equipped">
            <Check size={12} />
          </span>
        )}
        {(i.quantity || i.id === "potion") && (
          <span className="quantity">
            {i.id === "potion" ? state.tonics : i.quantity}
          </span>
        )}
        <span className="inventory-name">{i.name}</span>
      </button>
    );
  }
  function renderAtlas(q: (typeof quests)[number], fromCamp: boolean) {
    const paths: Record<string, string> = {
      beacon: "M14 75 Q20 63 35 62 T52 54 T56 37 T62 20",
      forest: "M14 75 Q10 60 20 51 T22 35",
      ruins: "M14 75 Q35 66 49 66 T66 57 T82 46",
      harbor: "M14 75 Q27 68 37 73 T44 77",
    };
    const path = paths[q.id];
    const progress = ((state.questSteps[q.id] ?? 0) / q.steps.length) * 100;
    const next = Math.min(100, progress + 100 / q.steps.length);

    return (
      <>
        <img
          className="atlas-art"
          src={art("atlas")}
          alt="Engraved atlas of the Ashen Marches"
        />
        <svg
          className="atlas-route"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d={path}
            className="route-dotted"
            strokeWidth=".45"
            pathLength="100"
          />
          <path
            d={path}
            className={
              "route-traveled " +
              (expedition?.quest === q.id ? "traveling" : "")
            }
            pathLength="100"
            strokeWidth=".6"
            style={
              {
                strokeDasharray: `${progress} 100`,
                "--route-end": `${next} 100`,
              } as React.CSSProperties
            }
          />
        </svg>
        {quests.map((loc) => (
          <button
            key={loc.id}
            className={`atlas-marker ${loc.id === q.id ? "active" : ""} ${state.claimed.includes(loc.id) ? "cleared" : ""}`}
            style={{ left: loc.x + "%", top: loc.y + "%" }}
            aria-label={loc.title}
            aria-pressed={loc.id === q.id}
            disabled={!!expedition}
            onClick={() => selectExpedition(loc.id, fromCamp)}
          >
            <span className="map-seal">
              <Seal
                name={
                  state.claimed.includes(loc.id)
                    ? "stamp"
                    : (loc.id as SealName)
                }
                size={24}
              />
            </span>
            <span className="marker-label">{loc.region}</span>
          </button>
        ))}
        <div className="atlas-origin">
          <Seal name="camp" size={19} />
          <span>LODGE</span>
        </div>
        <span className="atlas-scale">0 ─── 10 LEAGUES</span>
      </>
    );
  }
  return (
    <div className="app">
      <header className="game-hud">
        <button
          className="brand"
          onClick={() => navigate("camp")}
          aria-label="Guildhall home"
        >
          <span className="guild-mark">
            <Seal name="quests" size={32} />
          </span>
          <span>
            GUILDHALL<small>THE ASHEN MARCHES</small>
          </span>
        </button>
        <nav className="game-tabs" aria-label="Main navigation">
          {pages.map((p) => (
            <button
              key={p.id}
              className={"nav-link " + (p.id === page ? "active" : "")}
              onClick={() => navigate(p.id)}
              aria-current={p.id === page ? "page" : undefined}
            >
              <ArtSeal name={p.id} size={34} />
              <span>{p.name}</span>
              {p.id === "skills" && state.skillPoints > 0 && (
                <span className="nav-count">{state.skillPoints}</span>
              )}
            </button>
          ))}
        </nav>
        <div className="header-actions">
          <span className="currency" title="Gold">
            <Seal name="coin" size={21} />
            <b>{fmt(state.gold)}</b>
          </span>
          <button
            className="profile"
            aria-label="Arven, open loadout"
            onClick={() => navigate("loadout")}
          >
            <Portrait index={0} name="" />
            <span>
              Arven<small>Lv. {level}</small>
            </span>
          </button>
          <button
            className="settings-button"
            onClick={() => setSettings(true)}
            aria-label="Preferences"
          >
            <Settings2 size={20} />
          </button>
        </div>
      </header>
      <div className="workspace">
        <main className={"main " + page}>
          {page === "camp" && (
            <div className="field-lodge">
              <section className="lodge-brief">
                <div className="lodge-kicker">
                  <Seal name="camp" size={25} />{" "}
                  <span>
                    THE NORTHERN WATCH
                    <br />
                    <b>EMBERWATCH · SAFE HAVEN</b>
                  </span>
                </div>
                <div className="lodge-hero">
                  <span className="hero-plate">WARDEN / 01</span>
                  <img
                    src={art("warden")}
                    alt="Arven, silver-haired vanguard"
                  />
                </div>
                <div className="lodge-ident">
                  <div>
                    <span>VANGUARD · LV {level}</span>
                    <h1>Arven</h1>
                  </div>
                  <button
                    className="field-seal"
                    onClick={() => navigate("loadout")}
                    aria-label="Open loadout"
                  >
                    <ArtSeal name="loadout" size={36} />
                  </button>
                </div>
                <div className="field-health">
                  <Seal name="heart" size={20} />
                  <div>
                    <div className="meter-label">
                      <span>Vitality</span>
                      <b>{state.health}/100</b>
                    </div>
                    <Bar value={state.health} className="health" />
                  </div>
                  <button
                    className="tonic-tab"
                    disabled={state.health === 100 || state.tonics === 0}
                    onClick={useTonic}
                    aria-label="Heal with tonic"
                  >
                    <img src={art("item-5")} alt="" />×{state.tonics}
                  </button>
                </div>
                <div className="field-health">
                  <Seal name="skills" size={20} />
                  <div>
                    <div className="meter-label">
                      <span>Mastery</span>
                      <b>{levelXP}/1200</b>
                    </div>
                    <Bar value={levelXP} max={1200} />
                  </div>
                  <button
                    className="field-seal small-seal"
                    onClick={() => navigate("skills")}
                    aria-label="Open skill tree"
                  >
                    {state.skillPoints}
                  </button>
                </div>
                <button
                  className="field-party"
                  onClick={() => navigate("party")}
                >
                  <div className="party-banners">
                    {members
                      .filter((m) => state.party.includes(m.id))
                      .map((m) => (
                        <Portrait key={m.id} index={m.portrait} name={m.name} />
                      ))}
                  </div>
                  <span>
                    Company
                    <br />
                    <b>{state.party.length} of 4</b>
                  </span>
                  <ArtSeal name="party" size={26} />
                </button>
              </section>
              <section className="field-table">
                <div className="atlas-header">
                  <div>
                    <span className="atlas-index">GUILD ATLAS / CHAPTER I</span>
                    <h2>The Ashen Marches</h2>
                  </div>
                  <div className="atlas-compass">
                    <Seal name="quests" size={46} />
                    <span>N</span>
                  </div>
                </div>
                <div className="atlas-map">{renderAtlas(tracked, true)}</div>
                <div className="atlas-bottom">
                  <div className="atlas-quest">
                    <span className="route-number">
                      {String(quests.indexOf(tracked) + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <span className="atlas-index">
                        {state.claimed.includes(tracked.id)
                          ? "COMPLETED"
                          : "TRACKED EXPEDITION"}
                      </span>
                      <h2>{tracked.title}</h2>
                      <p>
                        {
                          tracked.steps[
                            Math.min(
                              state.questSteps[tracked.id] ?? 0,
                              tracked.steps.length - 1,
                            )
                          ]
                        }
                      </p>
                    </div>
                  </div>
                  <button
                    className="field-action"
                    onClick={() => selectExpedition(tracked.id, true)}
                  >
                    <Seal name="route" size={24} />
                    <span>Plan expedition</span>
                  </button>
                </div>
              </section>
            </div>
          )}
          {page === "loadout" && (
            <>
              <div className="page-heading">
                <div>
                  <span className="eyebrow">CHARACTER / VANGUARD</span>
                  <h1>Loadout</h1>
                  <p>Equip and compare your gear.</p>
                </div>
                <button
                  className="button ghost"
                  onClick={() => navigate("camp")}
                >
                  <ArrowLeft size={16} /> Back to camp
                </button>
              </div>
              <div className="loadout-grid">
                <section className="panel loadout-panel">
                  <SectionTitle
                    eyebrow={`LEVEL ${level} · VANGUARD`}
                    title="Arven’s equipment"
                    right={
                      <span className="muted small">
                        {equipped.length} / 6 equipped
                      </span>
                    }
                  />
                  <div className="paper-doll">
                    <div className="doll-halo" />
                    <div className="doll-platform" />
                    <img
                      className="doll-image"
                      src={art("warden")}
                      alt="Arven wearing the warden’s armor"
                    />
                    <div className="doll-slots left">
                      {slots.slice(0, 3).map(gearSlot)}
                    </div>
                    <div className="doll-slots right">
                      {slots.slice(3).map(gearSlot)}
                    </div>
                  </div>
                  <div className="loadout-stats">{statRows()}</div>
                  <p className="helper">
                    Drag gear into matching slots, or choose an item and select
                    Equip.
                  </p>
                </section>
                <section className="panel inventory-panel" id="inventory">
                  <SectionTitle
                    title="Inventory"
                    right={
                      <span className="muted small">
                        {filtered.length} items
                      </span>
                    }
                  />
                  <div className="inventory-controls">
                    <label className="search">
                      <Search size={17} />
                      <input
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Find an item"
                        aria-label="Find an item"
                      />
                    </label>
                    <button
                      className={"icon-button " + (sort ? "on" : "")}
                      title="Sort by item value"
                      aria-pressed={sort}
                      onClick={() => setSort(!sort)}
                    >
                      <ArrowDownUp size={17} />
                    </button>
                  </div>
                  <div className="filter-row">
                    {["All", "Gear", "Consumables", "Materials"].map((f) => (
                      <button
                        key={f}
                        className={f === filter ? "active" : ""}
                        onClick={() => {
                          setFilter(f);
                          setSlotFilter(null);
                        }}
                      >
                        {f}
                      </button>
                    ))}
                  </div>
                  {slotFilter && (
                    <button
                      className="slot-filter"
                      onClick={() => setSlotFilter(null)}
                    >
                      {slotNames[slotFilter]} <X size={13} />
                    </button>
                  )}
                  <div className="inventory-grid">
                    {filtered.map(inventoryCard)}
                  </div>
                  {!filtered.length && (
                    <div className="empty">No items match your search.</div>
                  )}
                  {filtered.length > 0 && (
                    <>
                      <div className="item-detail">
                        <ItemArt item={item} />
                        <div className="item-desc">
                          <span className={"rarity-label " + rarityClass(item)}>
                            {item.rarity} ·{" "}
                            {item.slot ? slotNames[item.slot] : item.type}
                          </span>
                          <h3>{item.name}</h3>
                          <p>{item.description}</p>
                          {item.stat &&
                            (comparison.length === 0 ||
                              (item.slot && state.equipment[item.slot])) && (
                              <span className="item-bonus">
                                +{item.value} {item.stat}
                              </span>
                            )}
                          {comparison.length > 0 && (
                            <div
                              className="inventory-comparison"
                              aria-label="Equipping preview"
                            >
                              On equip:{" "}
                              {comparison.map(([stat, delta]) => (
                                <span
                                  key={stat}
                                  className={delta < 0 ? "down" : ""}
                                >
                                  {delta > 0 ? "+" : ""}
                                  {delta} {stat}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                      {item.slot ? (
                        <button
                          className={
                            "button " +
                            (equipped.includes(item.id) ? "outline" : "gold") +
                            " full"
                          }
                          onClick={() =>
                            equipped.includes(item.id)
                              ? unequip(item)
                              : equip(item.id)
                          }
                        >
                          {equipped.includes(item.id)
                            ? "Unequip"
                            : "Equip " + item.name}
                        </button>
                      ) : item.id === "potion" ? (
                        <button
                          className="button gold full"
                          disabled={state.health === 100 || state.tonics === 0}
                          onClick={useTonic}
                        >
                          Use tonic · {state.tonics} left <Heart size={17} />
                        </button>
                      ) : (
                        <div className="material-note">
                          <Gem size={16} /> Crafting material · Keep in
                          inventory
                        </div>
                      )}
                    </>
                  )}
                </section>
              </div>
            </>
          )}
          {page === "skills" && (
            <>
              <div className="page-heading">
                <div>
                  <span className="eyebrow">CHARACTER / PROGRESSION</span>
                  <h1>Masteries</h1>
                  <p>Spend mastery points to unlock your path.</p>
                </div>
                <div className="point-badge">
                  <Sparkles size={20} />
                  <div>
                    <b>{state.skillPoints}</b>
                    <small>Skill points available</small>
                  </div>
                </div>
              </div>
              <div className="skill-layout">
                <section className="panel tree-panel">
                  <SectionTitle
                    eyebrow="VANGUARD"
                    title="Warden’s path"
                    right={
                      <span className="small muted">
                        {state.unlocked.length} / {skills.length} unlocked
                      </span>
                    }
                  />
                  <div className="skill-tree">
                    <svg
                      viewBox="0 0 100 100"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                    >
                      {skills
                        .filter((s) => s.parent)
                        .map((s) => {
                          const p = skills.find((a) => a.id === s.parent)!;
                          return (
                            <path
                              key={s.id}
                              d={`M${p.x} ${p.y} C${p.x} ${(p.y + s.y) / 2} ${s.x} ${(p.y + s.y) / 2} ${s.x} ${s.y}`}
                              className={
                                state.unlocked.includes(s.id) ? "learned" : ""
                              }
                              fill="none"
                              strokeWidth=".35"
                            />
                          );
                        })}
                    </svg>
                    {skills.map((s, i) => {
                      const Icon = [
                        Flame,
                        Sword,
                        Shield,
                        Footprints,
                        Swords,
                        Shield,
                        Target,
                        Crown,
                      ][i];
                      const unlocked = state.unlocked.includes(s.id),
                        available =
                          !unlocked &&
                          (!s.parent || state.unlocked.includes(s.parent));
                      return (
                        <button
                          key={s.id}
                          aria-label={
                            s.name +
                            (unlocked
                              ? ", unlocked"
                              : available
                                ? ", available"
                                : ", locked")
                          }
                          aria-pressed={skill === s.id}
                          className={
                            "skill-node " +
                            (unlocked
                              ? "unlocked"
                              : available
                                ? "available"
                                : "locked") +
                            (skill === s.id ? " selected" : "")
                          }
                          style={{ left: s.x + "%", top: s.y + "%" }}
                          onClick={() => setSkill(s.id)}
                        >
                          <span>
                            <img
                              className="skill-art"
                              src={art("skill-" + i)}
                              alt=""
                            />
                            {unlocked ? (
                              <i>
                                <Check size={10} />
                              </i>
                            ) : !available ? (
                              <i>
                                <Lock size={10} />
                              </i>
                            ) : null}
                          </span>
                          <small>{s.name}</small>
                        </button>
                      );
                    })}
                  </div>
                  <div className="legend">
                    <span>
                      <i className="legend-dot learned" /> Learned
                    </span>
                    <span>
                      <i className="legend-dot available" /> Available
                    </span>
                    <span>
                      <i className="legend-dot locked" /> Locked
                    </span>
                  </div>
                </section>
                <section className="panel skill-detail">
                  <span className="eyebrow">SKILL DETAILS</span>
                  <div className="skill-emblem">
                    <img
                      src={art("skill-" + skills.indexOf(chosenSkill))}
                      alt=""
                    />
                  </div>
                  <h2>{chosenSkill.name}</h2>
                  <p>{chosenSkill.desc}</p>
                  <div className="skill-cost">
                    <span>Cost</span>
                    <b>
                      {chosenSkill.cost} skill{" "}
                      {chosenSkill.cost === 1 ? "point" : "points"}
                    </b>
                  </div>
                  {chosenSkill.parent &&
                    !state.unlocked.includes(chosenSkill.parent) && (
                      <p className="locked-note">
                        <Lock size={15} /> Requires{" "}
                        {skills.find((s) => s.id === chosenSkill.parent)?.name}
                      </p>
                    )}
                  <button
                    className="button gold full"
                    disabled={
                      state.unlocked.includes(skill) ||
                      state.skillPoints < chosenSkill.cost ||
                      (!!chosenSkill.parent &&
                        !state.unlocked.includes(chosenSkill.parent))
                    }
                    onClick={unlock}
                  >
                    {state.unlocked.includes(skill)
                      ? "Already learned"
                      : "Unlock skill"}{" "}
                    {state.unlocked.includes(skill) ? (
                      <Check size={16} />
                    ) : (
                      <Sparkles size={16} />
                    )}
                  </button>
                  <hr />
                  <p className="helper">
                    Points are earned by completing quests. Choose a path that
                    fits your playstyle.
                  </p>
                  <button
                    className="text-button"
                    onClick={() => navigate("quests")}
                  >
                    Find quests <ArrowRight size={15} />
                  </button>
                </section>
              </div>
            </>
          )}
          {page === "quests" && (
            <div className="expedition-desk">
              <section className="field-table expedition-atlas">
                <div className="atlas-header">
                  <div>
                    <span className="atlas-index">GUILD ATLAS / CHAPTER I</span>
                    <h1>The Ashen Marches</h1>
                  </div>
                  <div className="atlas-compass">
                    <Seal name="quests" size={46} />
                    <span>N</span>
                  </div>
                </div>
                <div className="atlas-map">
                  {renderAtlas(activeQuest, false)}
                </div>
                <div className="quest-stamps">
                  {quests.map((q) => (
                    <button
                      key={q.id}
                      disabled={!!expedition}
                      onClick={() => selectExpedition(q.id)}
                      aria-pressed={q.id === activeQuest.id}
                      className={q.id === activeQuest.id ? "active" : ""}
                    >
                      <Seal name={q.id as SealName} size={24} />
                      <span>{q.region}</span>
                      <small>
                        {state.questSteps[q.id] ?? 0}/{q.steps.length}
                      </small>
                    </button>
                  ))}
                </div>
              </section>
              <section
                className="field-order"
                tabIndex={-1}
                aria-label="Expedition order"
              >
                <div className="order-head">
                  <Seal name={activeQuest.id as SealName} size={34} />
                  <div>
                    <span className="atlas-index">
                      {activeQuest.kind} / LV {activeQuest.level}
                    </span>
                    <h2>{activeQuest.title}</h2>
                  </div>
                </div>
                <p>{activeQuest.description}</p>
                <div className="route-steps">
                  {activeQuest.steps.map((s, i) => (
                    <div
                      key={s}
                      className={
                        i < (state.questSteps[activeQuest.id] ?? 0)
                          ? "done"
                          : i === (state.questSteps[activeQuest.id] ?? 0)
                            ? "current"
                            : ""
                      }
                    >
                      <span>
                        {i < (state.questSteps[activeQuest.id] ?? 0) ? (
                          <Seal name="stamp" size={22} />
                        ) : (
                          String(i + 1).padStart(2, "0")
                        )}
                      </span>
                      <b>{s}</b>
                    </div>
                  ))}
                </div>
                {(state.questSteps[activeQuest.id] ?? 0) <
                  activeQuest.steps.length &&
                  !state.claimed.includes(activeQuest.id) && (
                    <>
                      <div className="order-label">
                        CHOOSE YOUR APPROACH{" "}
                        <span>{state.health} HP REMAINING</span>
                      </div>
                      <div className="approach-options">
                        {approaches.map((a) => (
                          <button
                            key={a.id}
                            aria-pressed={a.id === approach}
                            className={a.id === approach ? "active" : ""}
                            disabled={!!expedition}
                            onClick={() => setApproach(a.id)}
                          >
                            <ArtSeal name={a.id} size={36} />
                            <span>
                              {a.name}
                              <small>{a.verb}</small>
                            </span>
                            <b>
                              −{travelCost(activeQuest, a.id)}
                              <small>HP</small>
                            </b>
                          </button>
                        ))}
                      </div>
                      <button
                        className={
                          "field-action full " +
                          (expedition?.quest === activeQuest.id
                            ? "departing"
                            : "")
                        }
                        disabled={
                          !!expedition ||
                          state.health <= travelCost(activeQuest, approach)
                        }
                        onClick={() => embark(activeQuest)}
                      >
                        <Seal name="route" size={24} />
                        {expedition
                          ? "On expedition…"
                          : "Depart · " +
                            travelCost(activeQuest, approach) +
                            " HP"}
                      </button>
                      {state.health <= travelCost(activeQuest, approach) && (
                        <button
                          className="text-button"
                          onClick={useTonic}
                          disabled={state.tonics === 0}
                        >
                          Use tonic first · {state.tonics} left
                        </button>
                      )}
                    </>
                  )}
                <div className="order-reward">
                  <Seal name="coin" size={25} />
                  <span>
                    {activeQuest.reward +
                      (state.expeditionBonus[activeQuest.id]?.gold ?? 0)}{" "}
                    gold{" "}
                    <small>
                      +{180 + (state.expeditionBonus[activeQuest.id]?.xp ?? 0)}{" "}
                      XP · +1 mastery
                    </small>
                  </span>
                  {state.claimed.includes(activeQuest.id) ? (
                    <span className="claimed-stamp">
                      <Seal name="stamp" size={27} /> CLAIMED
                    </span>
                  ) : (
                    <button
                      className="field-stamp"
                      disabled={
                        (state.questSteps[activeQuest.id] ?? 0) <
                        activeQuest.steps.length
                      }
                      onClick={() => claim(activeQuest.id)}
                      aria-label={`Claim ${activeQuest.reward + (state.expeditionBonus[activeQuest.id]?.gold ?? 0)} gold`}
                    >
                      CLAIM
                    </button>
                  )}
                </div>
                <button
                  className="track-order"
                  disabled={activeQuest.id === state.tracked}
                  onClick={() => {
                    setState((v) => ({ ...v, tracked: activeQuest.id }));
                    setToast("Now tracking " + activeQuest.title);
                  }}
                >
                  {activeQuest.id === state.tracked ? (
                    <>
                      <Seal name="stamp" size={18} /> Tracking quest
                    </>
                  ) : (
                    <>
                      <Seal name="quests" size={18} /> Track quest
                    </>
                  )}
                </button>
                <div className="order-foot">
                  Terrain, gear, masteries and your company change the cost.
                  Some approaches bring extra loot.
                </div>
              </section>
            </div>
          )}
          {page === "party" && (
            <>
              <div className="page-heading">
                <div>
                  <span className="eyebrow">YOUR FELLOWSHIP</span>
                  <h1>The Northern Watch</h1>
                  <p>
                    Raise a companion’s standard to take them on an expedition.
                  </p>
                </div>
                <div className="point-badge">
                  <Users size={20} />
                  <div>
                    <b>{state.party.length} / 4</b>
                    <small>Party members</small>
                  </div>
                </div>
              </div>
              <div className="party-grid">
                {members.map((m) => {
                  const inParty = state.party.includes(m.id);
                  return (
                    <article
                      className={
                        "panel party-card role-" +
                        m.portrait +
                        " " +
                        (inParty ? "in-party" : "")
                      }
                      key={m.id}
                    >
                      <div className="party-image">
                        <img src={art("portrait-" + m.portrait)} alt={m.name} />
                        <span className="badge">
                          {m.id === "arven"
                            ? "YOU"
                            : inParty
                              ? "ACTIVE"
                              : "AVAILABLE"}
                        </span>
                      </div>
                      <div className="party-content">
                        <span className="role-label">
                          {m.role} <i /> Lv.{" "}
                          {m.id === "arven" ? level : m.level}
                        </span>
                        <h2>{m.name}</h2>
                        <p>{m.detail}</p>
                        <div className="role-perk">
                          <ArtSeal
                            name={
                              m.id === "arven"
                                ? "power"
                                : m.id === "torren"
                                  ? "guard"
                                  : m.id === "miri"
                                    ? "agility"
                                    : "skills"
                            }
                            size={25}
                          />
                          <span>
                            {m.id === "arven"
                              ? "Power +6"
                              : m.id === "torren"
                                ? "Formation +12"
                                : m.id === "miri"
                                  ? "Scouting +12"
                                  : "All approaches +4"}
                          </span>
                        </div>
                        <div className="progress-copy">
                          <span>Health</span>
                          <b>{m.id === "arven" ? state.health : m.health}%</b>
                        </div>
                        <Bar
                          className="health"
                          value={m.id === "arven" ? state.health : m.health}
                        />
                        <button
                          className={
                            "button full " + (inParty ? "outline" : "gold")
                          }
                          disabled={
                            m.id === "arven" ||
                            (!inParty && state.party.length >= 4)
                          }
                          onClick={() => {
                            setState((v) => ({
                              ...v,
                              party: inParty
                                ? v.party.filter((id) => id !== m.id)
                                : [...v.party, m.id],
                            }));
                            setToast(
                              inParty
                                ? m.name + " left your party"
                                : m.name + " joined your party",
                            );
                          }}
                        >
                          {m.id === "arven"
                            ? "Party leader"
                            : inParty
                              ? "Remove from party"
                              : "Invite to party"}{" "}
                          {inParty ? <Minus size={16} /> : <Plus size={16} />}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </>
          )}
          <footer>
            <span>Guildhall · An original RPG companion concept.</span>
            <span>
              <span className="online-dot" /> Local save
            </span>
          </footer>
        </main>
      </div>
      <nav className="mobile-nav" aria-label="Mobile navigation">
        {pages.map((p) => (
          <button
            key={p.id}
            className={page === p.id ? "active" : ""}
            onClick={() => navigate(p.id)}
            aria-current={page === p.id ? "page" : undefined}
          >
            <ArtSeal name={p.id} size={27} />
            <span>{p.name}</span>
          </button>
        ))}
      </nav>
      {toast && (
        <div
          className={
            "toast " +
            (toast.startsWith("Reward claimed") ? "reward-toast" : "")
          }
          role="status"
        >
          {toast.startsWith("Reward claimed") ? (
            <>
              <div className="reward-medallion">
                <Coins size={23} />
              </div>
              <div>
                <b>Quest reward!</b>
                <small>
                  {toast.split("·").slice(1).join(" · ").trim()} · +1 skill
                  point
                </small>
              </div>
            </>
          ) : (
            <>
              <CircleCheck size={19} />
              <span>{toast}</span>
            </>
          )}
          <button onClick={() => setToast("")} aria-label="Dismiss message">
            <X size={16} />
          </button>
        </div>
      )}
      {settings && (
        <div className="modal-backdrop" onClick={() => setSettings(false)}>
          <section
            className="modal panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="settings-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="section-title">
              <h2 id="settings-title">Preferences</h2>
              <button
                className="icon-button"
                onClick={() => setSettings(false)}
                aria-label="Close preferences"
              >
                <X size={19} />
              </button>
            </div>
            <p>
              Guildhall saves your progress on this device. No account or
              connection is required.
            </p>
            <button
              className="button outline full"
              onClick={() => {
                setExpedition(null);
                setState(initial);
                setQuest(initial.tracked);
                setSettings(false);
                setToast("Adventure reset");
              }}
            >
              <RefreshCw size={16} /> Reset local adventure
            </button>
            <button
              className="button gold full"
              onClick={() => setSettings(false)}
            >
              Done
            </button>
          </section>
        </div>
      )}
    </div>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
