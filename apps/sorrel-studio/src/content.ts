export const HERO_RESULT = 38;

export type Project = {
  slug: string;
  name: string;
  summary: string;
  lede: string;
  metric: string;
  result: string;
  city: string;
  year: string;
  sector: string;
  image: string;
  before: string;
  /** Where the divider starts, in percent. */
  start: number;
  facts: [string, string][];
  brief: string;
  approach: string;
};

export const projects: Project[] = [
  {
    slug: "kaia-house-hotel",
    name: "Kaia House Hotel",
    summary:
      "We refitted all 64 rooms, the lobby and the rooftop bar, then stayed through opening week.",
    lede: "A tired boutique hotel got a new sense of place, without losing the warmth that brought guests back.",
    metric: "+38%",
    result: "RevPAR within six months of reopening",
    city: "Seminyak",
    year: "2025",
    sector: "Hotels and resorts",
    image: "kaia-lobby",
    before: "kaia-lobby-before",
    start: 50,
    facts: [
      ["Where", "Seminyak, Bali"],
      ["When", "2024 to 2025"],
      ["Size", "64 keys, 4,200 m²"],
      ["Lead", "Mei Lin Tan"],
      ["Package", "Full Service"],
    ],
    brief:
      "Guests liked the staff and forgot the rooms. The owner wanted a hotel people could describe to a friend, on a budget that left the structure alone.",
    approach:
      "We kept the double-height lobby and changed everything you touch in it. Local stone, woven lamps and custom timber set the tone, and one deep blue runs through every floor.",
  },
  {
    slug: "teduh-dining-room",
    name: "Teduh Dining Room",
    summary: "A 90-cover restaurant built around one long table.",
    lede: "A neighbourhood dining room that feels private at lunch and comes alive after sunset.",
    metric: "4.9",
    result: "average guest rating",
    city: "Kemang",
    year: "2025",
    sector: "Restaurants and bars",
    image: "c8660",
    before: "teduh-before",
    start: 50,
    facts: [
      ["Where", "Kemang, Jakarta"],
      ["When", "2025"],
      ["Size", "90 covers, 310 m²"],
      ["Lead", "Anindya Kusuma"],
      ["Package", "Design & Build"],
    ],
    brief:
      "The old room had one kind of seat and one kind of light. The owner wanted a place that works for a quick lunch and a slow dinner.",
    approach:
      "A long navy banquette, warm timber tables and soft plaster walls give the room many ways to sit. A lattice screen adds privacy without blocking the daylight, and every table has its own pool of light.",
  },
  {
    slug: "lantai-tiga-offices",
    name: "Lantai Tiga Offices",
    summary: "Workplace for a 200-person fintech team.",
    lede: "An office a distributed team chooses to spend time in.",
    metric: "+27%",
    result: "weekly attendance",
    city: "SCBD",
    year: "2024",
    sector: "Workplaces",
    image: "f2889",
    before: "lantai-before",
    start: 38,
    facts: [
      ["Where", "SCBD, Jakarta"],
      ["When", "2024"],
      ["Size", "200 desks, 1,900 m²"],
      ["Lead", "Rafi Hartono"],
      ["Package", "Design & Build"],
    ],
    brief:
      "Half the desks sat empty most days. The team asked for a reason to come in, not a rule that says they must.",
    approach:
      "Shared oak tables moved to the windows, meeting rooms got proper doors, and a soft blue booth gives calls a place to go. The furniture moves, so the next change will not need another fit-out.",
  },
  {
    slug: "rumah-kebun",
    name: "Rumah Kebun",
    summary: "A family residence opened to its garden.",
    lede: "A living room that finally faces the garden the family built the house around.",
    metric: "14 wks",
    result: "design to handover",
    city: "Ubud",
    year: "2024",
    sector: "Residences",
    image: "b6391",
    before: "rumah-before",
    start: 62,
    facts: [
      ["Where", "Ubud, Bali"],
      ["When", "2024"],
      ["Size", "4 bedrooms, 320 m²"],
      ["Lead", "Sekar Ayudia"],
      ["Package", "Refresh Sprint"],
    ],
    brief:
      "The best room in the house had its back to the garden. The family wanted to sit together without turning on a light at noon.",
    approach:
      "Full-height openings frame the green outside. A curved blue sofa, a stone table and a timber chair made nearby face each other, and every surface can take muddy feet.",
  },
];

/** Extra chapters for the full Kaia case study. */
export const kaia = {
  photos: [
    [
      "kaia-reception",
      "Check-in happens at a single carved block of travertine.",
    ],
    ["kaia-corridor", "Teak screens turn a hot corridor into shade."],
    ["kaia-bathroom", "Every bathroom opens to a planted light well."],
    ["kaia-detail", "The lounge chair was prototyped four times."],
    ["e738f", "Rooms are quiet on purpose. The garden does the talking."],
  ],
  materials: [
    [
      "velvet",
      "Navy velvet",
      "Lobby and bar seating",
      "Hides wear and calms a bright room.",
    ],
    [
      "travertine",
      "Travertine",
      "Tables, reception desk",
      "Cut from one block, 90 minutes from site.",
    ],
    [
      "teak",
      "Reclaimed teak",
      "Screens, joinery",
      "Saved from the old lobby ceiling.",
    ],
    [
      "rattan",
      "Woven rattan",
      "Lounge chairs",
      "Lets air through, so seats stay cool.",
    ],
    [
      "plaster",
      "Lime plaster",
      "Corridors, bathrooms",
      "Breathes in humid months and patches easily.",
    ],
    [
      "shade",
      "Hand-woven shades",
      "Lobby, rooftop",
      "Forty-one lamps by one family workshop.",
    ],
  ],
  rooms: ["Lobby", "Reception", "Corridor", "Guest room", "Bath suite"],
  quote:
    "They understood the guest before we briefed them, and the hotel reopened with a character people now travel for.",
};

/** Hero hotspots. x and y are percentages of the full 3:2 photo. */
export const hotspots = [
  {
    id: "lamp",
    x: 47.3,
    y: 31.5,
    swatch: "shade",
    name: "Hand-woven shades",
    copy: "Two lamps bring a double-height ceiling down to human size. Woven by one family workshop.",
  },
  {
    id: "sofa",
    x: 58,
    y: 58.3,
    swatch: "velvet",
    name: "Navy velvet sofa",
    copy: "Curved so ten guests can wait without lining up. Rated for 100,000 rubs, made in Gianyar.",
  },
  {
    id: "stone",
    x: 52,
    y: 67.2,
    swatch: "travertine",
    name: "Travertine table",
    copy: "Round, heavy and hard to stain. Cut from the same block as the reception desk.",
  },
];

export const numbers = [
  ["2014", "founded in Jakarta"],
  ["70", "projects delivered"],
  ["39", "hotels, restaurants and workplaces"],
  ["28", "designers, architects and makers"],
];

export const phases = [
  ["Discovery", "1 week"],
  ["Design", "6 to 16 weeks"],
  ["Build", "2 to 12 months"],
  ["Opening", "4 weeks"],
];

/** from = first phase (0-based), span = number of phases. */
export const services = [
  {
    name: "Interior architecture",
    copy: "Layouts, joinery and material palettes that work before they look good.",
    from: 0,
    span: 3,
    bar: "Space planning, joinery",
    tone: "ink",
  },
  {
    name: "Hospitality concepts",
    copy: "Hotel, restaurant and bar concepts shaped by how guests move and linger.",
    from: 0,
    span: 2,
    bar: "Guest journey",
    tone: "blue",
  },
  {
    name: "Furniture and objects",
    copy: "Custom pieces, made within a two-hour drive of site.",
    from: 1,
    span: 2,
    bar: "Prototypes to pieces",
    tone: "pale",
  },
  {
    name: "Brand environments",
    copy: "Signage, uniforms and tableware that match the room.",
    from: 1,
    span: 3,
    bar: "Retail, workplace, wayfinding",
    tone: "blue",
  },
  {
    name: "Project management",
    copy: "One budget and one timeline, with every contractor managed by us.",
    from: 0,
    span: 4,
    bar: "Cost control, site supervision",
    tone: "ink",
  },
  {
    name: "Styling and art direction",
    copy: "Art, textiles and the launch-day photo shoot.",
    from: 2,
    span: 2,
    bar: "Art and photo shoot",
    tone: "pale",
  },
];

export const models = [
  {
    name: "Full Service",
    duration: "6–18 months",
    price: "from $1,400 per m²",
  },
  { name: "Design & Build", duration: "3–9 months", price: "from $900 per m²" },
  { name: "Refresh Sprint", duration: "4–10 weeks", price: "from $280 per m²" },
  { name: "Space Audit", duration: "1–3 weeks", price: "$3,500 flat" },
];

export const spaces = [
  "Hotel",
  "Restaurant or bar",
  "Workplace",
  "Home",
  "Shop",
] as const;
export const conditions = [
  "Empty shell",
  "Open, but tired",
  "Designed, needs building",
  "Not bought yet",
] as const;
export type Space = (typeof spaces)[number];
export type Condition = (typeof conditions)[number];

/** Slider position (0-100) to square metres: fine steps for small spaces, big steps for hotels. */
export function sizeFrom(position: number) {
  const raw = 40 + 4960 * (position / 100) ** 2;
  const step = raw < 500 ? 10 : 50;
  return Math.round(raw / step) * step;
}

export function recommend(space: Space, size: number, condition: Condition) {
  const noun = {
    Hotel: "hotel",
    "Restaurant or bar": "restaurant",
    Workplace: "workplace",
    Home: "home",
    Shop: "shop",
  }[space];
  const pick = (index: number, why: string) => ({
    ...models[index],
    index,
    why,
  });
  if (condition === "Not bought yet")
    return pick(
      3,
      "Check the building before you sign. We look at layout, services and cost, then tell you if it works.",
    );
  if (condition === "Designed, needs building")
    return pick(
      1,
      "You already have drawings. We check them, price them and get them built.",
    );
  if (condition === "Empty shell")
    return size <= 400
      ? pick(
          1,
          `A small ${noun} moves fast. We design it and build it in one go.`,
        )
      : pick(
          0,
          `An empty ${noun} has no limits yet, so decisions pile up quickly. One team keeps them in order.`,
        );
  if (size <= 400)
    return pick(
      2,
      "The layout already works. New finishes, lighting and furniture will do more than knocking down walls.",
    );
  if (space === "Hotel")
    return pick(
      0,
      "A hotel this size that has to keep some rooms open needs one team from concept to opening night.",
    );
  return size <= 1500
    ? pick(
        1,
        `This ${noun} is worth keeping, but some walls and services need to move. One team can draw it and build it.`,
      )
    : pick(
        0,
        `A ${noun} this size needs one team from concept to opening night.`,
      );
}

export const sectors = [
  {
    name: "Hotels and resorts",
    short: "Hotels",
    count: 12,
    rows: [
      [
        "Kaia House Hotel",
        "64-key boutique hotel, full interior refit",
        "2025",
      ],
      [
        "Arunika Villas",
        "Eight private pool villas and a shared clubhouse",
        "2024",
      ],
      [
        "Hotel Senja",
        "Lobby, bar and rooftop for a city business hotel",
        "2023",
      ],
      ["Pondok Lereng", "Mountain retreat with 22 cabins", "2023"],
    ],
  },
  {
    name: "Restaurants and bars",
    short: "Restaurants",
    count: 18,
    rows: [
      ["Teduh Dining Room", "A 90-cover neighbourhood restaurant", "2025"],
      [
        "Bar Selatan",
        "Listening bar with 34 seats and one long counter",
        "2024",
      ],
      ["Warung Laut", "Open kitchen and terrace by the harbour", "2022"],
    ],
  },
  {
    name: "Workplaces",
    short: "Workplaces",
    count: 9,
    rows: [
      [
        "Lantai Tiga Offices",
        "A flexible workplace for a 200-person team",
        "2024",
      ],
      [
        "Meridian House",
        "Two floors of client rooms and a quiet library",
        "2023",
      ],
    ],
  },
  {
    name: "Residences",
    short: "Residences",
    count: 24,
    rows: [
      ["Rumah Kebun", "A family residence opened to its garden", "2024"],
      ["Rumah Panggung", "Raised timber house for a family of five", "2022"],
    ],
  },
  {
    name: "Retail and showrooms",
    short: "Retail",
    count: 7,
    rows: [
      [
        "Seraya Flagship",
        "Jewellery shop with a workshop behind glass",
        "2024",
      ],
      ["Tanah Ceramics", "Showroom with a kiln at the centre", "2021"],
    ],
  },
];

export const team = [
  {
    name: "Anindya Kusuma",
    role: "Founder, creative direction",
    image: "ca77f",
  },
  { name: "Rafi Hartono", role: "Architecture", image: "36009" },
  { name: "Mei Lin Tan", role: "Hospitality", image: "ed92c" },
  { name: "Sekar Ayudia", role: "Furniture and objects", image: "b35a5" },
];

export const articles = [
  {
    slug: "one-strange-chair",
    title: "Why every lobby needs one slightly strange chair",
    category: "Column",
    author: "Anindya Kusuma",
    time: "4 min read",
    image: "9c40e",
    date: "12 September 2026",
    paragraphs: [
      "A hotel lobby has a difficult job. It needs to welcome everyone, make arrivals feel effortless, and say something particular about the place. A room where every object is agreeable can do the first two things and still be forgotten.",
      "One slightly strange chair changes the conversation. Perhaps it has an unexpected curve, an unusually deep blue, or a proportion that makes you stop for a second. It gives the room a point of view without asking the whole room to shout.",
      "The important word is slightly. A chair still needs to be a good place to sit. We test the seat, the fabric and the way it wears before we fall in love with the silhouette. Character should make a place more inviting.",
      "At Sorrel, we often begin with a calm material palette and leave room for one piece that surprises us. Local makers help turn that small moment into something specific to the project. It becomes the seat a guest remembers, and sometimes the reason they take a photograph.",
    ],
  },
  {
    slug: "living-with-lime-plaster",
    title: "Living with lime plaster in a tropical climate",
    category: "Materials",
    author: "Rafi Hartono",
    time: "6 min read",
    image: "08dab",
    date: "4 September 2026",
    paragraphs: [
      "Lime plaster makes daylight visible. Its subtle surface variation gives a quiet wall depth, especially when light falls across it from a garden or courtyard.",
      "In the tropics, specification begins with the substrate, exposure and ventilation. We work with applicators on samples on site, rather than choosing a finish from a small square in the studio.",
      "The beauty of the material comes from variation. We discuss that with clients before work begins, and agree on maintenance and touch-up procedures with the contractor. A material that needs care should come with a clear plan for that care.",
    ],
  },
  {
    slug: "what-guests-remember",
    title: "What guests remember from a hotel room after one night",
    category: "Hospitality",
    author: "Mei Lin Tan",
    time: "8 min read",
    image: "e738f",
    date: "28 August 2026",
    paragraphs: [
      "Guests rarely describe a room using a material specification. They remember whether they slept well, where they put their bag, and how the room felt when they opened the curtains.",
      "We map those ordinary moments before we start drawing. A light switch within reach, a place for a wet towel, a chair that works for reading: small decisions make a stay feel considered.",
      "A strong interior concept gives these practical details a shared language. The room feels distinctive because it works as a whole, from the arrival sequence to the last light switched off.",
    ],
  },
  {
    slug: "custom-furniture-budget",
    title: "How we budget a custom furniture program",
    category: "Process",
    author: "Sekar Ayudia",
    time: "5 min read",
    image: "a506c",
    date: "19 August 2026",
    paragraphs: [
      "Custom furniture can give a project its character, but a good program begins with priorities. We decide which pieces need to be unique, which can be adapted, and which should be sourced.",
      "Prototypes have a place in both the budget and the timeline. They let us check comfort, construction and finish with the maker before a piece is repeated across a hotel or restaurant.",
      "We keep a live schedule that connects quantities, lead times and installation dates. That makes the conversation with clients concrete: every choice has a purpose and a cost we can discuss together.",
    ],
  },
];

export const faqs = [
  [
    "What does a project usually cost?",
    "Most projects land between $900 and $1,800 per m² for construction, furniture and fees. A refresh starts from $280 per m². You get a written cost plan at the end of discovery week.",
  ],
  [
    "When do I start paying?",
    "The first call is free. Paid work starts with discovery week, a flat $2,400 that we credit to your project. After that you agree to each phase before it begins.",
  ],
  [
    "Do you work outside Indonesia?",
    "Yes. Our studios in Jakarta, Bali and Singapore work across Southeast Asia, with local consultants and makers near each site.",
  ],
  [
    "Can you work with our own architect?",
    "Yes. We agree on who draws what, and who approves it, before design starts. Your architect and our team then work from one plan.",
  ],
];

export const logos = [
  ["c455f", "Kaia"],
  ["b917d", "Teduh"],
  ["43223", "Lantai Tiga"],
  ["5f1e8", "Rumah Kebun"],
  ["43b96", "Seraya"],
  ["d6612", "Meridian"],
];

export function inquiryUrl(
  name: string,
  email: string,
  type: string,
  message: string,
) {
  const subject = `Project inquiry: ${type}`;
  const body = `Name: ${name.trim()}\nEmail: ${email.trim()}\nProject type: ${type}\n\n${message.trim()}`;
  return `mailto:hello@sorrel.studio?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function formatCount(value: string, progress: number) {
  const parts = value.match(/^([^\d]*)(\d+(?:\.\d+)?)(.*)$/);
  if (!parts || progress >= 1) return value;
  const decimals = parts[2].split(".")[1]?.length || 0;
  const count = (Number(parts[2]) * Math.max(0, progress)).toFixed(decimals);
  return `${parts[1]}${count}${parts[3]}`;
}
