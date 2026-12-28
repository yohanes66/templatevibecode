// Sample content. Brands, people, numbers and addresses are invented.
export const chapters = ["Prologue", "The beginning", "What we do", "Selected work", "Where we come from", "Your chapter"] as const;

export const copy = {
  lead: "Norte was born from one conviction: a brand is the most valuable thing a company owns. We build its reputation, then we build desire around it.",
  supporting: "We work with fashion, beauty and lifestyle companies that want their message to travel further, from the first press clipping to the moment a product becomes part of culture.",
  origin: "Our region is rich in craft, culture and young brands with something to say. Building their stories from here is how we carry home with us.",
  giving: "A share of our time goes to young designers, local makers and causes we believe in, through pro-bono press, mentoring and shared stages.",
};

// `photo` is the picture that follows the cursor. `images` is the gallery that opens on click.
export const services = [
  {
    name: "Communication",
    description: "Press strategy, media relations and launches that put your name in the right headlines.",
    photo: "press-1.webp",
    images: ["press-1.webp", "press-2.webp", "press-3.webp", "press-4.webp", "press-5.webp"],
  },
  {
    name: "Influence",
    description: "Talent partnerships and seeding programs built on fit, not follower count.",
    photo: "influence-1.webp",
    images: ["influence-1.webp", "influence-2.webp", "influence-3.webp", "influence-4.webp", "influence-5.webp"],
  },
  {
    name: "Events",
    description: "Presentations, dinners and activations designed to be remembered and photographed.",
    photo: "press-5.webp",
    images: ["events-1.webp", "events-2.webp", "events-3.webp", "events-4.webp", "events-5-reception.webp"],
  },
  {
    name: "Content",
    description: "Editorial, campaign and social content that keeps the story moving between moments.",
    photo: "content-1.webp",
    images: ["content-1.webp", "content-2.webp", "content-3.webp", "content-4.webp", "content-5.webp"],
  },
];

export type Case = {
  slug: string; name: string; type: string; year: string; image: string; alt: string;
  coverPosition?: string; // object-position of the wide cover crop
  facts: { client: string; work: string; timeline: string; team: string };
  summary: string;
  gallery?: { image: string; alt: string }[];
  sections?: { label: string; title: string; text: string; image: string; alt: string }[];
  results?: { value: string; label: string }[];
  quote?: { text: string; name: string; role: string };
};

// Aurora is the full case study. The other five are a summary and a photo gallery.
export const cases: Case[] = [
  {
    slug: "aurora", name: "Aurora Skin", type: "Launch campaign", year: "2026", image: "case-aurora.webp",
    alt: "Aurora Skin serum bottle and box on glass, beside a block of blue crystal", coverPosition: "50% 41%",
    facts: { client: "Aurora Skin, Jakarta", work: "Press, seeding, launch event", timeline: "January to June 2026", team: "Four people at Norte" },
    summary: "Aurora had one serum and no name in the market. We gave editors a single idea to repeat: skincare you can explain in one sentence.",
    sections: [
      { label: "The brief", title: "A good product nobody knew", text: "Aurora was launching into a crowded shelf with one product and a small budget. Paid ads would run out in weeks. The founder wanted people to talk about the brand on their own.", image: "press-2.webp", alt: "Frosted serum bottle and cream jar in window light" },
      { label: "The idea", title: "One bottle, one sentence", text: "Every launch in the category led with ingredients. We led with a line anyone could repeat, then built the press kit, the box and the evening around it.", image: "press-4.webp", alt: "Open press box with blank cards and grey ribbon" },
      { label: "The launch", title: "Forty seats, no stage", text: "We skipped the presentation and hosted a dinner. Editors and creators sat with the founder, used the serum at the table, and took a box home.", image: "press-5.webp", alt: "Long candlelit dinner table set with white orchids" },
    ],
    results: [
      { value: "41", label: "press features in the first six months" },
      { value: "120", label: "boxes sent, each with a handwritten note" },
      { value: "3 weeks", label: "to sell out the first batch" },
    ],
    quote: { text: "Norte understood the brand before we could fully explain it ourselves.", name: "Dewi Anggraini", role: "Founder, Aurora Skin" },
  },
  {
    slug: "lune", name: "Maison Lune", type: "Press and seeding", year: "2025", image: "case-lune.webp",
    alt: "Model in a draped ivory silk dress against a dark backdrop", coverPosition: "50% 16%",
    facts: { client: "Maison Lune, Singapore", work: "Press, seeding", timeline: "March to August 2025", team: "Three people at Norte" },
    summary: "Twelve dresses, twelve people. We lent each piece to someone who would really wear it, and let their photos open the season.",
    gallery: [
      { image: "content-4.webp", alt: "Model seated in a cream dress" },
      { image: "influence-2.webp", alt: "Hands opening a gift box" },
      { image: "influence-1.webp", alt: "Guest in an ivory waistcoat and trousers" },
      { image: "press-3.webp", alt: "Rail of garments at a press preview" },
      { image: "events-1.webp", alt: "Model walking a runway in ivory" },
    ],
  },
  {
    slug: "kiro", name: "Kiro Studio", type: "Store opening", year: "2025", image: "case-kiro.webp",
    alt: "Kiro Studio storefront in dappled light", coverPosition: "50% 38%",
    facts: { client: "Kiro Studio, Jakarta", work: "Launch event, local press", timeline: "May to July 2025", team: "Five people at Norte" },
    summary: "A first store on a quiet street. We invited the neighbours before the press, and the street did the talking.",
    gallery: [
      { image: "events-5-reception.webp", alt: "Guests talking at an evening reception" },
      { image: "events-4.webp", alt: "Florist arranging anthuriums" },
      { image: "press-3.webp", alt: "Guests beside a rail of garments" },
      { image: "events-3.webp", alt: "Four guests in conversation" },
      { image: "press-1.webp", alt: "Guest arriving in a black blazer" },
    ],
  },
  {
    slug: "sela", name: "Sela Fragrance", type: "Influence program", year: "2024", image: "case-sela.webp",
    alt: "Sela perfume bottle on a stone ledge by a rainy window", coverPosition: "50% 66%",
    facts: { client: "Sela, Jakarta", work: "Talent, seeding, content", timeline: "February to November 2024", team: "Three people at Norte" },
    summary: "You cannot smell a post. So we asked eight creators to describe one memory each, and never to describe the scent.",
    gallery: [
      { image: "influence-3.webp", alt: "Two women testing a fragrance" },
      { image: "influence-4.webp", alt: "Creator filming herself with a phone on a tripod" },
      { image: "influence-5.webp", alt: "Portrait of a man in a black shirt" },
      { image: "influence-2.webp", alt: "Hands opening a gift box" },
      { image: "events-2.webp", alt: "Guests at a candlelit dinner" },
    ],
  },
  {
    slug: "hara", name: "Hara Denim", type: "Brand relaunch", year: "2024", image: "case-hara.webp",
    alt: "Man in a white T-shirt and indigo jeans against a concrete wall", coverPosition: "50% 12%",
    facts: { client: "Hara Denim, Bandung", work: "Strategy, press, content", timeline: "June to December 2024", team: "Four people at Norte" },
    summary: "Hara had made jeans for thirty years without saying so. The relaunch began with the people who sew them.",
    gallery: [
      { image: "content-1.webp", alt: "Photographer shooting a model outdoors" },
      { image: "content-3.webp", alt: "Contact sheets and a printed magazine" },
      { image: "influence-5.webp", alt: "Portrait of a man in a black shirt" },
      { image: "content-5.webp", alt: "Editor reviewing portraits on a laptop" },
      { image: "press-1.webp", alt: "Woman walking past a weathered wall" },
    ],
  },
  {
    slug: "oma", name: "Oma Jewellery", type: "Editorial content", year: "2023", image: "case-oma.webp",
    alt: "Silver hoop earrings and a ring on folded linen", coverPosition: "50% 38%",
    facts: { client: "Oma Jewellery, Yogyakarta", work: "Editorial, social content", timeline: "April to September 2023", team: "Two people at Norte" },
    summary: "One silversmith, one table, natural light. A year of pictures made in four days, with nothing retouched.",
    gallery: [
      { image: "content-3.webp", alt: "Contact sheets and a printed magazine" },
      { image: "content-4.webp", alt: "Model seated in a cream dress" },
      { image: "content-1.webp", alt: "Photographer shooting a model outdoors" },
      { image: "content-5.webp", alt: "Editor reviewing portraits on a laptop" },
      { image: "content-2.webp", alt: "Still life on a travertine block" },
    ],
  },
];

export const programs = [
  {
    name: "Rumah Jahit Collective", image: "community-tailors.webp", alt: "Two tailors at their sewing machines",
    description: "A cooperative of independent tailors. We handle their press and twice-yearly showroom, free of charge.",
    more: "Twenty-six tailors share one workshop in South Jakarta. Twice a year we turn it into a showroom, write the invitations and bring the buyers. Every order goes straight to the person who sews it.",
  },
  {
    name: "Next Gen Design Prize", image: "community-design.webp", alt: "Two young designers beside their garments",
    description: "An annual award for emerging fashion graduates. We run the communication and open our network to finalists.",
    more: "Ten finalists, one public show. We prepare each graduate for their first interview, photograph the collections and stay in touch for a year after the prize is given.",
  },
  {
    name: "Kopi Pagi Sessions", image: "community-talks.webp", alt: "Four people talking over coffee",
    description: "Monthly morning talks where founders, editors and creatives share what is working, and what is not.",
    more: "First Friday of the month, eight in the morning, thirty chairs. No slides and no recording, so people can say what really happened. Coffee is on us.",
  },
];

export const quote = {
  text: "Six months after launch we were in every beauty edit that mattered. Norte understood the brand before we could fully explain it ourselves.",
  name: "Dewi Anggraini", role: "Founder, Aurora Skin",
};

export const legal: Record<string, string> = {
  "Privacy policy": "This is a design template. It has no forms, and it does not collect or store any personal data. Replace this text with your own policy before you publish.",
  "Cookie policy": "This template sets no cookies and loads no trackers. Replace this text with your own policy before you publish.",
};
