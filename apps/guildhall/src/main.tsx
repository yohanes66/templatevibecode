import React, { useEffect, useMemo, useState } from "react";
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
import "@fontsource-variable/bricolage-grotesque";
import "./styles.css";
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
    [equipFlash, setEquipFlash] = useState<Slot | null>(null);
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
  function completeStep(id: string) {
    const q = quests.find((q) => q.id === id)!;
    if (state.claimed.includes(id)) return;
    setState((v) => ({
      ...v,
      questSteps: {
        ...v.questSteps,
        [id]: Math.min(q.steps.length, (v.questSteps[id] ?? 0) + 1),
      },
    }));
    setToast("Objective completed");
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
      gold: v.gold + q.reward,
      xp: v.xp + 180,
      skillPoints: v.skillPoints + 1,
    }));
    setToast("Reward claimed · +" + q.reward + " gold");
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
            <Glyph icon={s.icon} />
            <div>
              <span>{s.label}</span>
              <strong>{stats[s.id]}</strong>
            </div>
          </div>
        ))}
      </div>
    );
  }
  function questProgress(q: (typeof quests)[number]) {
    return (
      <>
        <div className="progress-copy">
          <span>Objectives</span>
          <b>
            {state.questSteps[q.id] ?? 0} / {q.steps.length}
          </b>
        </div>
        <Bar value={state.questSteps[q.id] ?? 0} max={q.steps.length} />
      </>
    );
  }
  function questAction(q: (typeof quests)[number]) {
    let done = (state.questSteps[q.id] ?? 0) >= q.steps.length;
    return state.claimed.includes(q.id) ? (
      <button className="button soft" disabled>
        <Check size={16} /> Reward claimed
      </button>
    ) : done ? (
      <button className="button gold" onClick={() => claim(q.id)}>
        <Gem size={16} /> Claim {q.reward} gold
      </button>
    ) : (
      <button className="button gold" onClick={() => completeStep(q.id)}>
        Complete next objective
      </button>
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
  return (
    <div className="app">
      <header className="game-hud">
        <button
          className="brand"
          onClick={() => navigate("camp")}
          aria-label="Guildhall home"
        >
          <img src={import.meta.env.BASE_URL + "mark.svg"} alt="" />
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
              <Glyph icon={p.icon} size={19} />
              <span>{p.name}</span>
              {p.id === "skills" && state.skillPoints > 0 && (
                <span className="nav-count">{state.skillPoints}</span>
              )}
            </button>
          ))}
        </nav>
        <div className="header-actions">
          <span className="currency" title="Gold">
            <Coins size={18} />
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
            <>
              <div className="camp-location">
                <span className="location-medal">
                  <Flame size={20} />
                </span>
                <div>
                  <b>Emberwatch</b>
                  <small>Safe zone · Lantern Festival</small>
                </div>
                <button
                  className="button ghost"
                  onClick={() => navigate("quests")}
                >
                  <MapIcon size={17} /> World map
                </button>
              </div>
              <section className="camp-stage">
                <img
                  className="camp-scenery"
                  src={art("camp")}
                  alt="A colorful mountain guild during the lantern festival"
                />
                <div className="stage-shade" />
                <div className="camp-title">
                  <span className="season-ticket">
                    <span className="season-star">✦</span> SEASON 01{" "}
                    <span> / </span> THE NORTHERN WATCH
                  </span>
                  <h1>
                    Ready, <span>Arven?</span>
                  </h1>
                  <p>The Marches are yours to explore.</p>
                  <div className="hero-ident">
                    <span className="level-crest">
                      <small>LV</small>
                      <b>{level}</b>
                    </span>
                    <div>
                      <strong>Arven</strong>
                      <span>
                        <Swords size={15} /> Vanguard
                      </span>
                    </div>
                  </div>
                  <div className="hero-meter">
                    <div className="progress-copy">
                      <span>EXP</span>
                      <b>{levelXP} / 1,200</b>
                    </div>
                    <Bar value={levelXP} max={1200} />
                  </div>
                  <div className="hero-meter">
                    <div className="progress-copy">
                      <span>
                        <Heart size={13} /> HP
                      </span>
                      <b>{state.health} / 100</b>
                    </div>
                    <Bar value={state.health} className="health" />
                  </div>
                  <div className="stage-actions">
                    <button
                      className="button gold"
                      onClick={() => navigate("loadout")}
                    >
                      <Backpack size={19} /> Manage loadout
                    </button>
                    <button
                      className="mini-button heal-chip"
                      disabled={state.health === 100 || state.tonics === 0}
                      onClick={useTonic}
                      title="Use an amber tonic"
                    >
                      <img src={art("item-5")} alt="" />
                      Heal <small>×{state.tonics}</small>
                    </button>
                  </div>
                </div>
                <div className="stage-hero">
                  <div className="stage-ring" />
                  <img
                    className="hero-art"
                    src={art("character")}
                    alt="Arven, silver-haired vanguard"
                  />
                  <span className="stage-character-label">
                    VANGUARD <span>01</span>
                  </span>
                </div>
                <div className="quest-ticket">
                  <div className="ticket-top">
                    <Flag size={17} />
                    <span>ACTIVE QUEST</span>
                    <span className="ticket-dot" />
                  </div>
                  <div className="quest-preview">
                    <img src={art("world")} alt="Map of the Ashen Marches" />
                    <span>
                      <MapPin size={13} />
                      {tracked.region}
                    </span>
                  </div>
                  <div className="ticket-body">
                    <span className="eyebrow">
                      {tracked.kind} · LVL {tracked.level}
                    </span>
                    <h2>{tracked.title}</h2>
                    <p>{tracked.description}</p>
                    <div className="quest-chips" aria-label="Objectives">
                      {tracked.steps.map((step, i) => (
                        <span
                          key={step}
                          className={
                            i < (state.questSteps[tracked.id] ?? 0)
                              ? "done"
                              : ""
                          }
                        >
                          {i < (state.questSteps[tracked.id] ?? 0) ? (
                            <Check size={14} />
                          ) : (
                            <Flag size={13} />
                          )}
                        </span>
                      ))}
                      <b>
                        {state.questSteps[tracked.id] ?? 0}/
                        {tracked.steps.length}
                      </b>
                    </div>
                    <div className="ticket-reward">
                      <Coins size={17} /> <b>{tracked.reward}</b>
                      <small>gold reward</small>
                    </div>
                    <button
                      className="button blue full"
                      onClick={() => {
                        setQuest(tracked.id);
                        navigate("quests");
                      }}
                    >
                      View quest <ChevronRight size={17} />
                    </button>
                  </div>
                </div>
              </section>
              <div className="camp-lower">
                <section className="game-sheet stash">
                  <SectionTitle
                    eyebrow="GEAR & LOOT"
                    title="Your bag"
                    right={
                      <button
                        className="text-button"
                        onClick={() => navigate("loadout")}
                      >
                        Inventory <ChevronRight size={16} />
                      </button>
                    }
                  />
                  <div className="stash-grid">
                    {items
                      .filter(
                        (i) =>
                          [
                            "cloak",
                            "potion",
                            "crystal",
                            "key",
                            "ring",
                            "lantern",
                          ].includes(i.id) &&
                          (i.id !== "potion" || state.tonics > 0),
                      )
                      .map((i) => (
                        <button
                          key={i.id}
                          className="stash-item"
                          onClick={() => {
                            setSelected(i.id);
                            setSlotFilter(null);
                            setFilter("All");
                            setQuery("");
                            navigate("loadout");
                          }}
                        >
                          <ItemArt item={i} />
                          <span>{i.name}</span>
                          <small>{i.rarity}</small>
                        </button>
                      ))}
                  </div>
                </section>
                <section className="game-sheet party-short">
                  <SectionTitle
                    eyebrow="FORMATION"
                    title="Your party"
                    right={
                      <button
                        className="text-button"
                        onClick={() => navigate("party")}
                      >
                        Manage <ChevronRight size={16} />
                      </button>
                    }
                  />
                  <div className="party-roster">
                    {members
                      .filter((m) => state.party.includes(m.id))
                      .map((m) => (
                        <button
                          key={m.id}
                          className={"roster-card role-" + m.portrait}
                          onClick={() => navigate("party")}
                        >
                          <Portrait index={m.portrait} name={m.name} />
                          <span>
                            {m.name}
                            <small>
                              Lv. {m.id === "arven" ? level : m.level}
                            </small>
                          </span>
                        </button>
                      ))}
                    {state.party.length < 4 && (
                      <button
                        className="roster-empty"
                        onClick={() => navigate("party")}
                      >
                        <Plus size={24} />
                        <span>Invite</span>
                      </button>
                    )}
                  </div>
                  <div className="party-caption">
                    <Users size={14} /> {state.party.length} / 4 members
                  </div>
                </section>
              </div>
            </>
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
                      src={art("character")}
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
            <>
              <div className="page-heading">
                <div>
                  <span className="eyebrow">THE ASHEN MARCHES</span>
                  <h1>Quest journal</h1>
                  <p>
                    Follow a quest, explore the map, and collect your rewards.
                  </p>
                </div>
                <div className="point-badge">
                  <Flag size={20} />
                  <div>
                    <b>
                      {state.claimed.length} / {quests.length}
                    </b>
                    <small>Quests completed</small>
                  </div>
                </div>
              </div>
              <div className="quest-layout">
                <section className="panel map-panel">
                  <SectionTitle
                    eyebrow="WORLD MAP"
                    title="The northern territories"
                    right={
                      <span className="map-compass">
                        <Compass size={22} />
                      </span>
                    }
                  />
                  <div className="world-map">
                    <img
                      src={art("world")}
                      alt="Illustrated regional map with mountains, villages and a river"
                    />
                    {quests.map((q) => (
                      <button
                        key={q.id}
                        aria-label={q.title}
                        className={
                          "map-pin " +
                          (q.id === activeQuest.id ? "active " : "") +
                          (state.claimed.includes(q.id) ? "complete" : "")
                        }
                        style={{ left: q.x + "%", top: q.y + "%" }}
                        onClick={() => setQuest(q.id)}
                      >
                        <span>
                          {state.claimed.includes(q.id) ? (
                            <Check size={18} />
                          ) : (
                            <Flag size={18} />
                          )}
                        </span>
                        <small>{q.region}</small>
                      </button>
                    ))}
                    <span className="map-north">N</span>
                    <div className="map-credit">THE ASHEN MARCHES · I</div>
                  </div>
                  <div className="quest-list">
                    {quests.map((q) => (
                      <button
                        key={q.id}
                        className={q.id === activeQuest.id ? "active" : ""}
                        onClick={() => setQuest(q.id)}
                      >
                        <span className="quest-list-icon">
                          {state.claimed.includes(q.id) ? (
                            <Check size={18} />
                          ) : (
                            <Flag size={18} />
                          )}
                        </span>
                        <span>
                          <b>{q.title}</b>
                          <small>
                            {q.region} · LVL {q.level}
                          </small>
                        </span>
                        <span className="small muted">
                          {state.questSteps[q.id] ?? 0}/{q.steps.length}
                        </span>
                        <ChevronRight size={16} />
                      </button>
                    ))}
                  </div>
                </section>
                <section className="panel journal">
                  <span className="badge">{activeQuest.kind}</span>
                  <h2>{activeQuest.title}</h2>
                  <span className="eyebrow">
                    <MapPin size={13} /> {activeQuest.region} · LVL{" "}
                    {activeQuest.level}
                  </span>
                  <p>{activeQuest.description}</p>
                  {questProgress(activeQuest)}
                  <div className="objective-list">
                    {activeQuest.steps.map((s, i) => (
                      <div
                        key={s}
                        className={
                          i < (state.questSteps[activeQuest.id] ?? 0)
                            ? "done"
                            : ""
                        }
                      >
                        <span>
                          {i < (state.questSteps[activeQuest.id] ?? 0) ? (
                            <Check size={14} />
                          ) : (
                            i + 1
                          )}
                        </span>
                        {s}
                      </div>
                    ))}
                  </div>
                  <div className="reward">
                    <Coins size={20} />
                    <div>
                      <span>Quest reward</span>
                      <b>{activeQuest.reward} gold · 180 XP</b>
                    </div>
                  </div>
                  {questAction(activeQuest)}
                  <button
                    className="button outline full"
                    disabled={activeQuest.id === state.tracked}
                    onClick={() => {
                      setState((v) => ({ ...v, tracked: activeQuest.id }));
                      setToast("Now tracking " + activeQuest.title);
                    }}
                  >
                    {activeQuest.id === state.tracked ? (
                      <>
                        <Check size={16} /> Tracking quest
                      </>
                    ) : (
                      <>
                        <Flag size={16} /> Track quest
                      </>
                    )}
                  </button>
                </section>
              </div>
            </>
          )}
          {page === "party" && (
            <>
              <div className="page-heading">
                <div>
                  <span className="eyebrow">YOUR FELLOWSHIP</span>
                  <h1>Party formation</h1>
                  <p>Choose the adventurers you want at your side.</p>
                </div>
                <div className="point-badge">
                  <Users size={20} />
                  <div>
                    <b>{state.party.length} / 4</b>
                    <small>Party members</small>
                  </div>
                </div>
              </div>
              <div className="party-banner">
                <div>
                  <span className="eyebrow">THE NORTHERN WATCH</span>
                  <h2>Northern Watch</h2>
                  <p>Balance your party with four distinct roles.</p>
                </div>
                <div className="party-banner-avatars">
                  {members
                    .filter((m) => state.party.includes(m.id))
                    .map((m) => (
                      <Portrait key={m.id} index={m.portrait} name={m.name} />
                    ))}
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
            <Glyph icon={p.icon} size={20} />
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
                  {toast.split("·")[1]?.trim()} · +180 XP · +1 skill point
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
                setState(initial);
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
