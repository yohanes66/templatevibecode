import React from "react";
export type SealName =
  | "camp"
  | "loadout"
  | "skills"
  | "quests"
  | "party"
  | "coin"
  | "heart"
  | "guard"
  | "power"
  | "agility"
  | "route"
  | "stamp"
  | "beacon"
  | "forest"
  | "ruins"
  | "harbor";
const shape: Record<SealName, React.ReactNode> = {
  camp: (
    <>
      <path d="M3 20h18M6 19 12 4l6 15M8 13h8M12 13v6" />
      <path d="M12 2v3l6 1-6 3" fill="currentColor" stroke="none" />
    </>
  ),
  loadout: (
    <>
      <path d="M9 4h6l1.5 3H19l2 6-5 3v5H8v-5l-5-3 2-6h2.5L9 4Z" />
      <path d="m9 4 3 6 3-6M12 10v11M8 15l4-2 4 2" />
    </>
  ),
  skills: (
    <>
      <path d="M12 2 16 8 22 12 16 16 12 22 8 16 2 12 8 8Z" />
      <path
        d="m12 7 2 3 3 2-3 2-2 3-2-3-3-2 3-2Z"
        fill="currentColor"
        stroke="none"
      />
    </>
  ),
  quests: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path
        d="M12 1v4m0 14v4M1 12h4m14 0h4M8 16l2.5-5.5L16 8l-2.5 5.5Z"
        fill="currentColor"
      />
    </>
  ),
  party: (
    <>
      <path d="M12 3 22 11 12 21 2 11Z" />
      <path d="M5 11 12 5l7 6-7 7Z" strokeDasharray="2 3" />
      <circle cx="12" cy="11" r="3" fill="currentColor" />
      <circle cx="6" cy="11" r="1.2" fill="currentColor" />
      <circle cx="18" cy="11" r="1.2" fill="currentColor" />
    </>
  ),
  coin: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="6.3" />
      <path d="m12 8 4 4-4 4-4-4Z" fill="currentColor" />
    </>
  ),
  heart: (
    <>
      <path d="M12 20 3 11c-4-6 4-10 9-4 5-6 13-2 9 4Z" />
      <path d="M6 12h4l2-4 2 7 2-3h3" />
    </>
  ),
  guard: (
    <>
      <path d="M12 2 21 5v8c0 4-6 7-9 9-3-2-9-5-9-9V5Z" />
      <path d="M12 5v13m-6-7h12" />
    </>
  ),
  power: (
    <>
      <path d="m19 2 2 2-8 11-4 1-2-2 1-4L19 2ZM4 13l7 7m-4-3-4 4" />
      <path d="m19 7-5 5" />
    </>
  ),
  agility: (
    <>
      <path
        d="M2 5h14l-6 7h12l-12 10 4-8H3l6-6H2Z"
        fill="currentColor"
        stroke="none"
      />
    </>
  ),
  route: (
    <>
      <circle cx="5" cy="19" r="2" />
      <path d="M7 19h4l4-4-4-4 5-5h4" strokeDasharray="2 3" />
      <path d="m17 3 4 3-4 3" />
    </>
  ),
  stamp: (
    <>
      <path d="m12 1 4 3 5 1 1 5-2 4 1 5-5 1-4 3-4-3-5-1 1-5-2-4 1-5 5-1Z" />
      <path d="m7 12 3 3 7-7" strokeWidth="2.5" />
    </>
  ),
  beacon: (
    <>
      <path d="M7 21h10L15 7H9ZM5 21h14M12 3V1M8 4 5 2m11 2 3-2M7 7h10l-2-4H9Z" />
      <path d="M11 11h2v4h-2Z" fill="currentColor" />
    </>
  ),
  forest: (
    <>
      <path d="M12 2 6 9h3l-6 7h7v6h4v-6h7l-6-7h3Z" />
    </>
  ),
  ruins: (
    <>
      <path d="M2 21h20M4 18h16M6 9v9m6-9v9m6-9v9M2 7 12 2l10 5Z" />
    </>
  ),
  harbor: (
    <>
      <path d="M12 2v17m-7-4v3l7 4 7-4v-3M3 16l2-3 2 3m10 0 2-3 2 3M8 6h8" />
      <circle cx="12" cy="4" r="2" />
    </>
  ),
};
export function Seal({
  name,
  size = 24,
  className = "",
}: {
  name: SealName;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.45"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {shape[name]}
    </svg>
  );
}
