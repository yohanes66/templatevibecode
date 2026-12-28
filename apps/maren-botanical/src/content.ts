export type Category = "Skin" | "Lip" | "Body" | "Sets";

export type ShopProduct = {
  slug: string;
  name: string;
  step: Category;
  /** File name in public/images, without extension. */
  image: string;
  /** Extra photos for the product page. */
  gallery: { image: string; alt: string }[];
  price: number;
  size: string;
  description: string;
  tag?: string;
  rating: number;
  reviews: number;
  benefits: string[];
  howTo: string[];
  inside: string;
  pairs: string[];
  /** Slugs of the products in a set. */
  includes?: string[];
};

export type Shade = {
  name: string;
  color: string;
  dark: boolean;
  description: string;
};

export const shades: Shade[] = [
  {
    name: "Bare",
    color: "#d9b49e",
    dark: false,
    description: "A soft nude for an effortless, everyday finish.",
  },
  {
    name: "Petal",
    color: "#edb8bf",
    dark: false,
    description: "A fresh petal pink that brightens your day.",
  },
  {
    name: "Rosewood",
    color: "#99545a",
    dark: true,
    description: "A soft brick-rose with a little warmth.",
  },
  {
    name: "Fig",
    color: "#6e3446",
    dark: true,
    description: "A rich berry for a deep, lived-in flush.",
  },
  {
    name: "Coral",
    color: "#e58a72",
    dark: false,
    description: "A vivid peach-coral for a warm, fresh glow.",
  },
];

/** Six starting points for the shade finder. `match` and `also` are shade names. */
export const tones = [
  {
    name: "Fair",
    color: "#ecd3c8",
    match: "Petal",
    also: "Bare",
    built: false,
    why: "Cool pink reads as your own flush on fair skin. One layer is plenty.",
  },
  {
    name: "Light",
    color: "#e6c9b6",
    match: "Bare",
    also: "Petal",
    built: true,
    why: "Bare sits one step deeper than your skin, so build it to keep it from disappearing.",
  },
  {
    name: "Medium",
    color: "#dca67c",
    match: "Coral",
    also: "Rosewood",
    built: false,
    why: "Coral picks up the warmth that is already in your skin.",
  },
  {
    name: "Tan",
    color: "#c98d52",
    match: "Rosewood",
    also: "Coral",
    built: false,
    why: "Brick-rose balances golden skin without turning orange.",
  },
  {
    name: "Deep",
    color: "#84421f",
    match: "Fig",
    also: "Coral",
    built: false,
    why: "Fig has enough pigment to show up in a single layer.",
  },
  {
    name: "Rich",
    color: "#4c2c24",
    match: "Fig",
    also: "Rosewood",
    built: true,
    why: "Build Fig to three layers for a clear berry tone.",
  },
];

const tint = {
  step: "Lip" as const,
  gallery: [
    { image: "lip-tint", alt: "Cloud Tint held next to softly tinted lips" },
    { image: "texture-tint", alt: "The five Cloud Tint shades, swatched" },
  ],
  price: 24,
  size: "10 ml",
  rating: 4.8,
  reviews: 412,
  benefits: [
    "One layer for a wash of colour, three for a clear one",
    "Works on lips and cheeks, so it replaces two products",
    "Soft satin finish that does not feel sticky",
  ],
  howTo: [
    "Start on bare or moisturised skin.",
    "Dot a small amount on the centre of your lips, or two dots on each cheek.",
    "Press outwards with a fingertip until the edges fade.",
    "Wait thirty seconds, then add a second or third layer if you want more colour.",
  ],
  inside: "Squalane, rosehip oil and mineral pigments. Fragrance free.",
  pairs: ["overnight-lip-mask", "barrier-mist", "the-glow-duo"],
};

/** What the shop shows: Cloud Tint is one product with five shades. */
export const catalog: ShopProduct[] = [
  {
    ...tint,
    slug: "cloud-tint",
    name: "Cloud Tint",
    image: "tint-rosewood",
    tag: "Bestseller",
    description: "Sheer, buildable colour for lips and cheeks, in five shades",
  },
  {
    slug: "overnight-lip-mask",
    name: "Overnight Lip Mask",
    step: "Lip",
    image: "pack-lip-mask",
    gallery: [
      { image: "texture-lip-mask", alt: "The rose balm texture up close" },
      { image: "set-five-minute-morning", alt: "The lip mask in the Five-Minute Morning set" },
    ],
    price: 24,
    size: "15 g",
    description: "A cushiony balm that stays on while you sleep",
    rating: 4.7,
    reviews: 286,
    benefits: [
      "Thick enough to last the night",
      "Softens flakes so tint goes on evenly",
      "Doubles as a daytime balm in a thin layer",
    ],
    howTo: [
      "Use it as the last step before bed.",
      "Scoop out a pea-sized amount with a clean fingertip.",
      "Press a generous layer over your lips and leave it on.",
      "Wipe off what is left in the morning.",
    ],
    inside: "Shea butter, jojoba oil and vitamin E. Fragrance free.",
    pairs: ["cloud-tint", "daily-gel-cream", "five-minute-morning"],
  },
  {
    slug: "daily-gel-cream",
    name: "Daily Gel Cream",
    step: "Skin",
    image: "pack-gel-cream",
    gallery: [
      { image: "vanity", alt: "Daily Gel Cream in the morning at a vanity" },
      { image: "texture-gel-cream", alt: "The clear gel cream texture up close" },
    ],
    price: 34,
    size: "50 ml",
    tag: "New",
    description: "Light moisture that sinks in before you get dressed",
    rating: 4.6,
    reviews: 154,
    benefits: [
      "Feels like water, sits like a cream",
      "Leaves no film under make-up or sunscreen",
      "Comfortable for combination and oily skin",
    ],
    howTo: [
      "Cleanse, then mist your face so the skin is still damp.",
      "Warm two pea-sized amounts between your fingers.",
      "Smooth over face and neck, morning and evening.",
      "Finish with sunscreen during the day.",
    ],
    inside: "Glycerin, hyaluronic acid and oat extract. Fragrance free.",
    pairs: ["barrier-mist", "soft-cleanse-balm", "cloud-tint"],
  },
  {
    slug: "barrier-mist",
    name: "Barrier Mist",
    step: "Skin",
    image: "pack-mist",
    gallery: [
      { image: "skin-mist", alt: "Resting after a few sprays of Barrier Mist" },
      { image: "texture-mist", alt: "Fine mist droplets on glass" },
    ],
    price: 28,
    size: "100 ml",
    description: "A fine, calming mist for skin that feels tight",
    rating: 4.8,
    reviews: 331,
    benefits: [
      "Even, fine spray with no large drops",
      "Helps cream spread further on damp skin",
      "Can go over make-up during the day",
    ],
    howTo: [
      "Close your eyes and hold the bottle at arm’s length.",
      "Spray three or four times over your face and neck.",
      "Press it in with your palms.",
      "Follow with cream while the skin is still damp.",
    ],
    inside: "Glycerin, panthenol and oat extract. Fragrance free.",
    pairs: ["daily-gel-cream", "cloud-tint", "the-intro-set"],
  },
  {
    slug: "body-silk-oil",
    name: "Body Silk Oil",
    step: "Body",
    image: "pack-body-oil",
    gallery: [
      { image: "body-oil-arm", alt: "Smoothing Body Silk Oil along an arm" },
      { image: "texture-body-oil", alt: "Golden body oil up close" },
    ],
    price: 38,
    size: "100 ml",
    description: "A dry body oil with a soft, skin-close scent",
    rating: 4.7,
    reviews: 208,
    benefits: [
      "Sinks in within a couple of minutes",
      "Leaves a glow, not a stain on your shirt",
      "A few drops also smooth dry ends",
    ],
    howTo: [
      "Pat your skin after a shower so it stays slightly damp.",
      "Warm four or five drops in your palms.",
      "Smooth upwards over arms, legs and shoulders.",
      "Give it two minutes before you get dressed.",
    ],
    inside: "Squalane, jojoba and apricot kernel oil. Lightly scented.",
    pairs: ["smoothing-body-polish", "hand-cream-duo", "the-glow-duo"],
  },
  {
    slug: "soft-cleanse-balm",
    name: "Soft Cleanse Balm",
    step: "Skin",
    image: "pack-cleanse-balm",
    gallery: [
      { image: "use-cleanse-balm", alt: "Massaging the cleansing balm into dry skin" },
      { image: "texture-cleanse-balm", alt: "The pale balm texture up close" },
    ],
    price: 26,
    size: "80 g",
    description: "Melts make-up and sunscreen, then rinses clean",
    rating: 4.6,
    reviews: 177,
    benefits: [
      "Takes off sunscreen and mascara in one go",
      "Turns milky with water, so there is no greasy film",
      "Leaves skin soft instead of squeaky",
    ],
    howTo: [
      "Start with dry hands and a dry face.",
      "Massage a cherry-sized amount over your skin for a minute.",
      "Add warm water and keep going until it turns milky.",
      "Rinse, or wipe off with a damp cloth.",
    ],
    inside: "Sunflower oil, shea butter and oat extract. Fragrance free.",
    pairs: ["barrier-mist", "daily-gel-cream", "overnight-lip-mask"],
  },
  {
    slug: "smoothing-body-polish",
    name: "Smoothing Body Polish",
    step: "Body",
    image: "pack-body-polish",
    gallery: [
      { image: "texture-body-polish", alt: "Fine grains in the body polish" },
      { image: "body-oil-arm", alt: "Smooth arms after polish and oil" },
    ],
    price: 30,
    size: "200 ml",
    description: "Fine grains in a creamy base for rough patches",
    rating: 4.5,
    reviews: 96,
    benefits: [
      "Fine, round grains that do not scratch",
      "Creamy base, so skin is soft after rinsing",
      "Helps body oil go on evenly",
    ],
    howTo: [
      "Use it in the shower, once or twice a week.",
      "Massage a handful over damp skin in small circles.",
      "Spend a little longer on elbows, knees and heels.",
      "Rinse well and follow with oil.",
    ],
    inside: "Fine pumice, shea butter and sunflower oil. Lightly scented.",
    pairs: ["body-silk-oil", "hand-cream-duo", "the-glow-duo"],
  },
  {
    slug: "hand-cream-duo",
    name: "Hand Cream Duo",
    step: "Body",
    image: "pack-hand-cream",
    gallery: [
      { image: "use-hand-cream", alt: "Rubbing hand cream into both hands" },
      { image: "texture-hand-cream", alt: "A swirl of hand cream up close" },
    ],
    price: 22,
    size: "2 × 30 ml",
    description: "One tube for your bag, one for your bedside",
    rating: 4.7,
    reviews: 143,
    benefits: [
      "Dry to the touch in about a minute",
      "Two scents: soft fig and plain oat",
      "Small enough for hand luggage",
    ],
    howTo: [
      "Squeeze a pea-sized amount on the back of one hand.",
      "Rub the backs of your hands together first.",
      "Work what is left into knuckles and cuticles.",
      "Repeat after washing your hands.",
    ],
    inside: "Shea butter, glycerin and oat extract.",
    pairs: ["body-silk-oil", "smoothing-body-polish", "overnight-lip-mask"],
  },
  {
    slug: "the-intro-set",
    name: "The Intro Set",
    step: "Sets",
    image: "set-intro",
    gallery: [
      { image: "skin-mist", alt: "Resting after a few sprays of Barrier Mist" },
      { image: "vanity", alt: "The Maren morning routine at a vanity" },
    ],
    price: 68,
    size: "3 full-size products",
    description: "Mist, cream and tint in a cotton pouch",
    rating: 4.8,
    reviews: 121,
    benefits: [
      "A full morning routine in three steps",
      "Cloud Tint comes in Rosewood",
      "Cotton pouch included",
    ],
    howTo: [
      "Mist your clean face three or four times.",
      "Smooth on Daily Gel Cream while the skin is damp.",
      "Press Cloud Tint onto lips and cheeks.",
    ],
    inside: "Full ingredient lists are on each product page.",
    pairs: ["soft-cleanse-balm", "overnight-lip-mask", "body-silk-oil"],
    includes: ["barrier-mist", "daily-gel-cream", "cloud-tint"],
  },
  {
    slug: "the-glow-duo",
    name: "The Glow Duo",
    step: "Sets",
    image: "set-glow-duo",
    gallery: [
      { image: "body-oil-arm", alt: "Smoothing Body Silk Oil along an arm" },
      { image: "texture-tint", alt: "The five Cloud Tint shades, swatched" },
    ],
    price: 52,
    size: "2 full-size products",
    description: "Body Silk Oil and Cloud Tint for evenings out",
    rating: 4.9,
    reviews: 88,
    benefits: [
      "Glow for skin, colour for lips and cheeks",
      "Cloud Tint comes in Rosewood",
      "Arrives ready to give",
    ],
    howTo: [
      "Smooth a few drops of oil over arms and collarbones.",
      "Give it two minutes to sink in.",
      "Press Cloud Tint onto lips and cheeks.",
    ],
    inside: "Full ingredient lists are on each product page.",
    pairs: ["smoothing-body-polish", "barrier-mist", "overnight-lip-mask"],
    includes: ["body-silk-oil", "cloud-tint"],
  },
  {
    slug: "five-minute-morning",
    name: "Five-Minute Morning",
    step: "Sets",
    image: "set-five-minute-morning",
    gallery: [
      { image: "vanity", alt: "The Maren morning routine at a vanity" },
      { image: "lip-tint", alt: "Cloud Tint held next to softly tinted lips" },
    ],
    price: 96,
    size: "4 full-size products",
    description: "Four steps in a linen case that stays on the shelf",
    rating: 4.7,
    reviews: 64,
    benefits: [
      "Everything between the shower and the door",
      "Cloud Tint comes in Rosewood",
      "Zipped linen case included",
    ],
    howTo: [
      "Wipe off last night’s lip mask.",
      "Mist, then smooth on Daily Gel Cream.",
      "Press Cloud Tint onto lips and cheeks.",
      "Put the lip mask back on before bed.",
    ],
    inside: "Full ingredient lists are on each product page.",
    pairs: ["soft-cleanse-balm", "hand-cream-duo", "body-silk-oil"],
    includes: [
      "barrier-mist",
      "daily-gel-cream",
      "cloud-tint",
      "overnight-lip-mask",
    ],
  },
  {
    slug: "weekend-glow-kit",
    name: "The Weekend Glow Kit",
    step: "Sets",
    image: "kit-weekend-glow",
    gallery: [
      { image: "hero-kit", alt: "The kit on a stone counter in morning light" },
      { image: "body-oil-arm", alt: "Smoothing Body Silk Oil along an arm" },
    ],
    price: 78,
    size: "3 products and a pouch",
    tag: "New",
    description: "Cloud Tint, Barrier Mist and a travel-size Body Silk Oil",
    rating: 4.8,
    reviews: 73,
    benefits: [
      "Fits in hand luggage",
      "Cloud Tint comes in Rosewood",
      "Reusable linen pouch",
    ],
    howTo: [
      "Mist your face whenever it feels tight.",
      "Press Cloud Tint onto lips and cheeks.",
      "Finish with a few drops of oil on arms and shoulders.",
    ],
    inside: "Full ingredient lists are on each product page.",
    pairs: ["overnight-lip-mask", "daily-gel-cream", "hand-cream-duo"],
    includes: ["cloud-tint", "barrier-mist", "body-silk-oil"],
  },
];

export const shadeSlug = (shade: Shade) =>
  `cloud-tint-${shade.name.toLowerCase()}`;

/** What the bag stores: every product, with one entry per Cloud Tint shade. */
export const products: ShopProduct[] = [
  ...catalog.filter((product) => product.slug !== "cloud-tint"),
  ...shades.map((shade) => ({
    ...tint,
    slug: shadeSlug(shade),
    name: `Cloud Tint in ${shade.name}`,
    image: `tint-${shade.name.toLowerCase()}`,
    description: shade.description,
  })),
];

export const reviews = [
  {
    name: "Amelia R.",
    detail: "Fair skin, wears Petal",
    product: "cloud-tint",
    stars: 5,
    quote:
      "I always bought pinks that were too loud. One layer of Petal looks like I just came back from a walk.",
  },
  {
    name: "Sinta W.",
    detail: "Tan skin, wears Rosewood",
    product: "cloud-tint",
    stars: 5,
    quote:
      "The finder suggested Rosewood and I would never have picked it myself. I use it on lips and cheeks, every day.",
  },
  {
    name: "Imani O.",
    detail: "Rich skin, wears Fig",
    product: "cloud-tint",
    stars: 5,
    quote:
      "A sheer tint that shows up on me. Three layers of Fig is a proper berry, and it does not go grey.",
  },
  {
    name: "Hana K.",
    detail: "Dry lips",
    product: "overnight-lip-mask",
    stars: 5,
    quote: "It is still there in the morning. That is the whole review.",
  },
  {
    name: "Joanna P.",
    detail: "Wears tint daily",
    product: "overnight-lip-mask",
    stars: 4,
    quote:
      "Tint sits better after a week of using this. I wish the jar came with a small spatula.",
  },
  {
    name: "Devi S.",
    detail: "Combination skin",
    product: "daily-gel-cream",
    stars: 5,
    quote:
      "Finally a cream that does not pill under sunscreen. I use a little extra in the dry season.",
  },
  {
    name: "Mara L.",
    detail: "Oily skin",
    product: "daily-gel-cream",
    stars: 4,
    quote: "Light and calm. In winter I add a few drops of oil on top.",
  },
  {
    name: "Nour A.",
    detail: "Sensitive skin",
    product: "barrier-mist",
    stars: 5,
    quote:
      "The spray is so fine that I use it at my desk without ruining my make-up.",
  },
  {
    name: "Clara T.",
    detail: "Dry skin",
    product: "barrier-mist",
    stars: 5,
    quote: "Mist first, cream after. My cream lasts twice as long now.",
  },
  {
    name: "Putri M.",
    detail: "Normal skin",
    product: "body-silk-oil",
    stars: 5,
    quote: "Dry in two minutes, as promised. The scent stays close to the skin.",
  },
  {
    name: "Leah B.",
    detail: "Dry skin",
    product: "body-silk-oil",
    stars: 4,
    quote: "Lovely glow. The bottle is glass, so I keep it out of the shower.",
  },
  {
    name: "Yuki N.",
    detail: "Wears sunscreen daily",
    product: "soft-cleanse-balm",
    stars: 5,
    quote: "Sunscreen and mascara gone in a minute, and my skin does not feel tight.",
  },
  {
    name: "Tara G.",
    detail: "Normal skin",
    product: "smoothing-body-polish",
    stars: 4,
    quote: "Gentle enough for twice a week. My elbows have never been this soft.",
  },
  {
    name: "Rosa F.",
    detail: "Washes hands a lot",
    product: "hand-cream-duo",
    stars: 5,
    quote: "The oat one lives on my desk. No greasy fingerprints on the keyboard.",
  },
];

export const ingredients = [
  {
    name: "Oat extract",
    where: "Barrier Mist, Daily Gel Cream, Soft Cleanse Balm",
    benefit: "Comforts skin that feels tight or warm.",
  },
  {
    name: "Squalane",
    where: "Cloud Tint, Body Silk Oil",
    benefit: "A light oil that softens without a greasy layer.",
  },
  {
    name: "Hyaluronic acid",
    where: "Daily Gel Cream",
    benefit: "Holds on to water, which is why we ask you to apply it on damp skin.",
  },
  {
    name: "Shea butter",
    where: "Overnight Lip Mask, Hand Cream Duo, Smoothing Body Polish",
    benefit: "Gives a balm its cushion and stays put overnight.",
  },
  {
    name: "Mineral pigments",
    where: "Cloud Tint",
    benefit: "Colour that builds in thin layers instead of one thick one.",
  },
];

export const faqs = [
  {
    question: "How do I find my Cloud Tint shade?",
    answer:
      "Use the shade finder on the home page. Pick the arm closest to yours and we suggest one shade and one alternative. Screens differ, so treat the result as a starting point.",
  },
  {
    question: "In which order do I use the products?",
    answer:
      "Thin to thick: cleanse, mist, cream, then tint. At night, finish with the lip mask instead of the tint.",
  },
  {
    question: "Can I use Cloud Tint on my cheeks?",
    answer:
      "Yes. Dot it on after your cream has settled, then press outwards with a fingertip.",
  },
  {
    question: "Which products are fragrance free?",
    answer:
      "Cloud Tint, Overnight Lip Mask, Daily Gel Cream, Barrier Mist and Soft Cleanse Balm. The body products are lightly scented.",
  },
  {
    question: "What if the shade is wrong?",
    answer:
      "Describe your exchange policy here. This template does not take real orders.",
  },
];

export const stories = [
  {
    slug: "a-tint-that-looks-like-you",
    category: "Colour",
    title: "How to find a tint that looks like you",
    image: "texture-tint",
    alt: "The five Cloud Tint shades, swatched on stone",
    body: [
      "The easiest mistake with a tint is choosing the colour you like in the tube. A sheer colour never stays that colour. Your skin shows through it, so the same shade looks different on every person.",
      "Try it on the inside of your forearm instead of the back of your hand. The skin there is closer to your face and sees less sun. Put down one layer, let it settle, then add two more beside it.",
      "If the single layer disappears, go one shade deeper. If it is the first thing you notice, go one shade lighter. The right one should look like you ran up the stairs.",
    ],
  },
  {
    slug: "mist-before-cream",
    category: "Routine",
    title: "Mist before cream, not after",
    image: "skin-mist",
    alt: "A woman resting with Barrier Mist in her hand",
    body: [
      "Most people reach for a mist when their skin already feels tight. It helps for a moment, and then the water leaves again.",
      "Turn it around. Mist first, press it in, and put your cream on while your face is still damp. The cream spreads further, so you need less of it.",
      "It takes ten extra seconds. If you only change one thing about your routine this week, make it this one.",
    ],
  },
  {
    slug: "three-step-evening",
    category: "Routine",
    title: "The three-step evening",
    image: "use-cleanse-balm",
    alt: "Massaging a cleansing balm into dry skin",
    body: [
      "An evening routine only works if you still do it when you are tired. Ours has three steps and fits in the time it takes to boil water.",
      "Cleanse on dry skin and rinse. Mist and follow with cream. Finish with a thick layer of lip mask and leave it alone until morning.",
      "Body polish and oil can wait for the weekend. A short routine you keep is better than a long one you skip.",
    ],
  },
];

export type Match = { tone: number; shade: number; built: boolean };
/** Reads the saved shade finder result. Anything unexpected counts as no result. */
export function readMatch(value: string | null): Match | null {
  try {
    const { tone, shade, built } = JSON.parse(value ?? "null") as Match;
    return tones[tone] && shades[shade] && typeof built === "boolean"
      ? { tone, shade, built }
      : null;
  } catch {
    return null;
  }
}

export type Cart = Record<string, number>;
export function readCart(value: string | null): Cart {
  try {
    const parsed: unknown = JSON.parse(value ?? "{}");
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed))
      return {};
    return Object.fromEntries(
      products.flatMap((p) => {
        const count = (parsed as Record<string, unknown>)[p.slug];
        return typeof count === "number" &&
          Number.isInteger(count) &&
          count > 0 &&
          count <= 99
          ? [[p.slug, count]]
          : [];
      }),
    );
  } catch {
    return {};
  }
}
