// Demo content for Mira, a fictional AI dating coach. Replace before shipping.

export const img = (name: string) => `/images/${name}.webp`;

export const nav = [
  { label: "How it works", href: "#how" },
  { label: "Privacy", href: "#privacy" },
  { label: "Stories", href: "#stories" },
];

// Feature facts only. Swap in ratings or user counts once you have a source for them.
export const trust = [
  { icon: "send", text: "Nothing sends without you" },
  { icon: "chat", text: "You pick the chats she reads" },
  { icon: "trash", text: "One tap clears her memory" },
  { icon: "lock", text: "No sign-up to try it" },
] as const;

// ---------- hero demo: three questions about the same dry reply

export const tones = ["Playful", "Warm", "Direct"] as const;

export const heroAsks = [
  {
    ask: "Is it over?",
    answer: "Not over. “haha yeah” is a closed door, not a locked one. Give her something easy and specific to answer.",
    drafts: [
      "Important survey: best dumplings in the city, and would you defend that answer in person?",
      "That made me smile. How did the half marathon go, are your legs still speaking to you?",
      "I’d rather hear the story than text about it. Coffee on Saturday?",
    ],
  },
  {
    ask: "Draft a reply",
    answer: "Sure. Don’t explain the joke. Move on to something only she can answer.",
    drafts: [
      "Okay, your turn. Worst dish you have ever proudly served to guests?",
      "You said Sundays are for long walks. Where do you usually end up?",
      "I like talking to you. Want to do it over dinner on Thursday?",
    ],
  },
  {
    ask: "Red flag check",
    answer: "Two days for two words is low effort, not a red flag. Ask one real question, then let her meet you halfway.",
    drafts: [
      "I’ll take “haha yeah” as a strong maybe. Dumplings or noodles?",
      "No rush on this one: what was the best part of your week?",
      "Are you up for meeting this week? A no is completely fine.",
    ],
  },
] as const;

/** Maya's answer to each tone, in the order of `tones`. */
export const mayaReplies = [
  "Okay that’s a serious question. Fifth Street, and yes, I’ll fight you on it",
  "Aw, you remembered! Long story. Are you free to hear it this week?",
  "I like that you just asked. Yes, let’s do it",
] as const;

// ---------- chapters

export const chapters = [
  {
    num: "01",
    kicker: "Before the match",
    title: "Fewer swipes, better reasons.",
    body: "Mira learns what you actually respond to, not just what you say you want, and tells you why every match made the cut.",
    points: ["A short daily list, not an endless deck", "A plain-language read on every match"],
    hint: "Drag a card, or use the buttons",
  },
  {
    num: "02",
    kicker: "In the chat",
    title: "Say the thing, just better.",
    body: "Stuck on a reply? Mira drafts one in your voice, checks how it lands, and lets you decide. Nothing sends without you.",
    points: ["One thought, five ways to say it", "A tone check before you hit send"],
    hint: "Move the slider to change the tone",
  },
  {
    num: "03",
    kicker: "Before the date",
    title: "Plans, not “we should hang sometime”.",
    body: "Pick a vibe and a budget. Mira suggests the place, the time, and the message that turns a maybe into a yes.",
    points: ["Spots that fit both your tastes", "Budget and distance built in"],
    hint: "Pick a vibe and a budget",
  },
  {
    num: "04",
    kicker: "After the date",
    title: "An honest debrief.",
    body: "One question, answered in private. Mira reads the signals you missed and helps you decide what’s next.",
    points: ["Signals you didn’t catch", "When and how to follow up"],
    hint: "Answer honestly, Sarah never sees it",
  },
];

/** Chapter 02: the same message to Noor, from soft to straight. */
export const toneSteps = [
  { label: "Silly", text: "My weekend was chaos. I need a dinner with zero chaos and one excellent noodle. Are you qualified?", note: "Funny, but she may miss the invite", score: 6 },
  { label: "Playful", text: "Chaos weekends deserve one calm dinner. Free Thursday?", note: "Light, with a clear question", score: 8 },
  { label: "Warm", text: "Your Sunday sounded lovely. I’d like to hear more over dinner. Free Thursday?", note: "Kind, picks up what she said", score: 9 },
  { label: "Clear", text: "I’d like to take you to dinner. Does Thursday at 7 work?", note: "Confident, easy to answer", score: 8 },
  { label: "Direct", text: "Dinner, Thursday, 7 PM. Yes or no?", note: "Fast, a little cold for a first ask", score: 5 },
] as const;

/** Chapter 03: vibe × budget. `[low, high]` budget per vibe. */
export const vibes = ["Low-key", "Foodie", "Active"] as const;
export const budgets = ["Easy", "Treat"] as const;
export const datePlans = {
  "Low-key": [
    { place: "Riverside walk and iced coffee", sub: "12 min for you, 9 for her", after: "Second-hand bookshop", cost: "About $8 for two", text: "Thursday at 7? Coffee, a slow walk, and I’ll let you judge my book taste." },
    { place: "Small vinyl bar on 5th", sub: "Quiet tables, you can hear each other", after: "Dessert two doors down", cost: "About $30 for two", text: "Found a bar where you can actually hear each other. Thursday at 7?" },
  ],
  Foodie: [
    { place: "Night market on 5th St", sub: "12 min for you, 9 for her", after: "Dessert spot, 4 min walk", cost: "About $12 for two", text: "Night market on Thursday at 7? You choose the first stall, I choose the second." },
    { place: "Six-seat noodle counter", sub: "Book by Wednesday", after: "Rooftop tea next door", cost: "About $45 for two", text: "There are two seats left at the noodle counter on Thursday. Want one of them?" },
  ],
  Active: [
    { place: "Sunset bike loop by the bay", sub: "Bike hire at the start", after: "Fresh coconut at the pier", cost: "About $10 for two", text: "Bikes at the bay on Thursday, back before dark? Loser buys the coconuts." },
    { place: "Beginner climbing class", sub: "Ropes and shoes included", after: "Late dinner nearby", cost: "About $50 for two", text: "I booked two spots in a climbing class on Thursday. Come fall off a wall with me?" },
  ],
} as const;
/** Kept in step with Sarah's profile below ("Socially"). */
export const drinksNote = "Drinks optional. Her profile says “Socially”.";

/** Chapter 04 */
export const debrief = {
  question: "Would you see Sarah again?",
  answers: [
    { label: "Yes", text: "She asked three questions about your Jogja trip. That’s interest. Text her tomorrow morning, not tonight.", chips: ["Spark: high", "You talked 60%"] },
    { label: "Not sure", text: "You were nervous for the first hour and easy after it. One more date will tell you more than ten more texts.", chips: ["Spark: slow burn", "Try something active"] },
    { label: "No", text: "Then say so, kindly and soon. “I had a nice time, but I don’t feel a spark” is a good message. Want me to draft it?", chips: ["Be kind", "Send it today"] },
  ],
} as const;

export const privacy = [
  { title: "You choose what Mira reads", body: "Share one chat or none. Mira never opens a conversation you didn’t hand her." },
  { title: "Nothing sends without you", body: "Every draft waits for your tap. Mira never messages a match on her own." },
  { title: "Wipe her memory anytime", body: "One tap clears everything Mira knows about you. No questions asked." },
] as const;

export const otherSide = {
  title: "What about the person you’re texting?",
  body: "She isn’t told that you asked for help, so the limits have to protect her too. Her name, photo and number are hidden before Mira reads a word. Her messages are never kept, never used for training, and never turned into a profile of her.",
  tip: "Want to be open about it? Try: “I asked for a second opinion on this text. I’m glad I did.”",
} as const;

export const stories = [
  { mira: "Your bio reads like a LinkedIn post. Want a rewrite?", quote: "Mira told me my bio read like a LinkedIn post. I rewrote it and matched with Tara two days later.", name: "Raka, 29", meta: "Jakarta · 8 months together", photo: "raka" },
  { mira: "You asked him nine questions. He asked you one.", quote: "I thought I was being too picky. Mira just counted the questions. The next guy asked me about my thesis for an hour.", name: "Nadia, 30", meta: "Yogyakarta · third date on Friday", photo: "nadia" },
  { mira: "She mentioned her dog three times. Just saying.", quote: "The debrief is the best part. It noticed she kept mentioning her dog. Our second date was at a dog park.", name: "Dimas, 31", meta: "Bandung · still dating", photo: "dimas" },
];

// ---------- app data (the user is a man; every match is a woman)

export const profiles = [
  {
    name: "Noor", age: 26, photo: "noor", job: "Nurse", distance: "2 km away", drinks: "Sometimes",
    read: "You both plan Sundays around food and skip small talk. She replies within the hour, which your last three matches didn’t.",
    match: 92, chips: ["Same humor", "Foodie"],
    prompt: ["Typical Sunday", "Dumplings, a long walk, and pretending I’ll do laundry later."],
    opener: "Dumplings on a Sunday is a strong start. Boiled or fried?",
  },
  {
    name: "Sarah", age: 27, photo: "sarah-lg", job: "Architect", distance: "5 km away", drinks: "Socially",
    read: "She plans ahead and so do you. Her prompts are funny without trying, which is your exact type.",
    match: 87, chips: ["Planner", "Night markets"],
    prompt: ["My simple pleasures", "Window seats, extra sambal, and a playlist that fits the drive."],
    opener: "Extra sambal? How extra are we talking?",
  },
  {
    name: "Kirana", age: 25, photo: "kirana-lg", job: "Ceramicist", distance: "3 km away", drinks: "Rarely",
    read: "You both mentioned pottery and slow mornings. She asks questions back, a good sign for chat.",
    match: 84, chips: ["Creative", "Early riser"],
    prompt: ["I’m weirdly good at", "Guessing what someone orders before they do."],
    opener: "Okay, guess what I ordered this morning.",
  },
];

export const newMatches = [
  { name: "Noor", photo: "noor", fresh: true },
  { name: "Sarah", photo: "sarah", fresh: true },
  { name: "Kirana", photo: "kirana", fresh: false },
  { name: "Laras", photo: "laras", fresh: false },
];

export const conversations = [
  { name: "Noor", photo: "noor", last: "haha okay that’s actually funny", time: "2m", tag: "move" },
  { name: "Sarah", photo: "sarah", last: "Thursday works! 7pm?", time: "1h", tag: "date" },
  { name: "Maya", photo: "maya", last: "haha yeah", time: "2d" },
  { name: "Donita", photo: "donita", last: "See you then :)", time: "3d" },
  { name: "Kirana", photo: "kirana", last: "Wait, you also do pottery??", time: "5d" },
] as const;

export const quickReplies = ["Roast my bio", "Plan a date", "Red flag check"] as const;

// ponytail: canned replies, swap for a model call when there is a backend
export const replies: Record<string, string> = {
  "Roast my bio": "“Love to travel, laugh, and good food” describes every human alive. Tell me one oddly specific thing you’d drive 40 minutes for.",
  "Plan a date": "Sarah said low-key and no loud bars. Thursday 7 PM at the night market on 5th, dessert after. Want me to draft the text?",
  "Red flag check": "Maya took two days to reply “haha yeah”. Not a red flag, just low effort. Ask one easy question, then let her meet you halfway.",
};
/** Rewrite cycles through these; the reply that comes back matches the one that was sent. */
export const mayaDrafts = [
  { text: "Okay, real question: best dumplings you’ve ever had, and would you defend that opinion in person?", reply: "Fifth Street. And yes, I’ll defend it in person" },
  { text: "I need a second opinion on dumplings. You seem like someone with strong views. Am I right?", reply: "Very strong views. How much time do you have?" },
  { text: "Let’s settle the dumpling question properly. Thursday, night market, you pick the stall?", reply: "Thursday works. I’m picking the longest queue" },
] as const;
export const fallbackReply = "Got it. Give me the context: who, what she said, and what you want to happen next.";
