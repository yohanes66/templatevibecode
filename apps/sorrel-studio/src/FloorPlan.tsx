const labels: [number, number, string][] = [
  [445, 505, "Lobby"],
  [455, 270, "Garden court"],
  [155, 150, "Guest rooms"],
  [210, 335, "Guest rooms"],
  [455, 90, "Restaurant"],
  [790, 445, "Reception"],
  [675, 130, "Kitchen"],
  [820, 255, "Stores"],
  [75, 445, "Spa"],
  [215, 450, "Bath suite"],
];
/** Camera positions, numbered like `kaia.rooms`. */
const pins = [
  [368, 452],
  [735, 480],
  [310, 325],
  [262, 62],
  [170, 410],
];
const columns = [330, 430, 530].flatMap((x) => [
  [x, 425],
  [x, 480],
]);

/** Ground floor of Kaia House Hotel. On small screens CSS hides the labels and enlarges the pins. */
export function FloorPlan() {
  return (
    <svg
      className="floor"
      viewBox="0 0 900 540"
      role="img"
      aria-label="Ground floor plan. Guests go from the lobby around the garden court to the restaurant and rooms. Staff enter on the right and reach the kitchen and stores without passing the lobby."
    >
      <rect x="20" y="20" width="860" height="500" className="ground" />
      <rect x="330" y="190" width="250" height="150" className="water" />
      <path
        className="ripple"
        d="M350 210h20M350 225h30M540 320h20M530 305h30"
      />
      <path
        className="wall"
        d="M20 20h860v500H620M520 520H20V20M290 20v210M290 290v230M20 200h180M250 200h40M330 380h250M290 150h90M440 150h180M620 20v90M620 160v260M620 470v50M620 360h260M620 270h100M770 270h110M750 20v70M750 140v130M20 360h110M180 360h110M130 360v160"
      />
      {columns.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="7" className="column" />
      ))}
      <g className="furniture">
        <path d="M390 455a55 28 0 0 1 110 0" />
        <circle cx="445" cy="462" r="12" />
        <rect x="665" y="395" width="24" height="90" rx="4" />
        <rect x="50" y="50" width="70" height="60" rx="4" />
        <rect x="50" y="250" width="70" height="60" rx="4" />
        <rect x="170" y="50" width="70" height="60" rx="4" />
        <path d="M660 50h60v22h-60zM790 60h60v170h-60z" />
      </g>
      <path
        className="guest"
        d="M580 520V403H605V170H408V115M582 403H310V265H225V178"
      />
      <path className="staff" d="M880 320H740V60" />
      {labels.map(([x, y, text]) => (
        <text key={`${x}${y}`} x={x} y={y}>
          {text}
        </text>
      ))}
      {pins.map(([x, y], i) => (
        <g key={i} className="pin" transform={`translate(${x} ${y})`}>
          <circle r="15" />
          <text y="5">{i + 1}</text>
        </g>
      ))}
    </svg>
  );
}
