/** One sample dataset. Every score, count and ranking on the site is derived from these answers,
 *  so two sections can never show different numbers. `npm run check` guards the totals. */

export const brand = 'Soapify'
export const rival = 'PureGuard'

export type Platform = 'chatgpt' | 'gemini' | 'claude'
export type Period = 'this' | 'last'
export type Status = 'cited' | 'mentioned' | 'missing'
export type Pick = { brand: string; text: string; source?: string }

export const platforms: { id: Platform; name: string }[] = [
  { id: 'chatgpt', name: 'ChatGPT' },
  { id: 'gemini', name: 'Gemini' },
  { id: 'claude', name: 'Claude' },
]

export const questions: { text: string; intro: string; answers: Record<Platform, Pick[]>; lastWeek?: Partial<Record<Platform, Pick[]>> }[] = [
  {
    text: 'Best antibacterial soap for sensitive skin?',
    intro: 'Look for a gentle cleanser with a skin-friendly pH. These three come up most:',
    answers: {
      chatgpt: [
        { brand: 'Soapify', text: 'pH 5.5 and fragrance-free. Kills germs without stripping the skin.', source: 'Soapify product page' },
        { brand: 'PureGuard', text: 'Widely available, but its fragrance can irritate some people.', source: 'Skin Health Weekly' },
        { brand: 'Lathera', text: 'A mild daily option with added glycerin.', source: 'The Daily Derm' },
      ],
      gemini: [
        { brand: 'PureGuard', text: 'Strong germ protection, with a moisturising version for dry skin.', source: 'PureGuard range guide' },
        { brand: 'Lathera', text: 'Often suggested by pharmacists as a gentle daily wash.', source: 'Pharmacy Notes' },
        { brand: 'Soapify', text: 'A newer fragrance-free option with a balanced pH.' },
      ],
      claude: [
        { brand: 'PureGuard', text: 'A common starting point, best in the unscented version.', source: 'PureGuard range guide' },
        { brand: 'Cleanly', text: 'Short ingredient list with no added dyes.', source: 'Clean Label Review' },
        { brand: 'Lathera', text: 'Glycerin-based and easy to find.', source: 'The Daily Derm' },
      ],
    },
    lastWeek: {
      gemini: [
        { brand: 'PureGuard', text: 'Strong germ protection, with a moisturising version for dry skin.', source: 'PureGuard range guide' },
        { brand: 'Lathera', text: 'Often suggested by pharmacists as a gentle daily wash.', source: 'Pharmacy Notes' },
      ],
    },
  },
  {
    text: 'Which soap kills germs without drying skin?',
    intro: 'Pick a soap that adds moisture back while it cleans. Good places to start:',
    answers: {
      chatgpt: [
        { brand: 'Soapify', text: 'Removes germs and keeps the skin’s natural oils, at pH 5.5.', source: 'Soapify product page' },
        { brand: 'PureGuard', text: 'Strong on germs. Choose the moisturising version.', source: 'Skin Health Weekly' },
      ],
      gemini: [
        { brand: 'Soapify', text: 'Balanced pH, so skin feels soft after washing.', source: 'Soapify product page' },
        { brand: 'Lathera', text: 'Added glycerin helps skin hold moisture.', source: 'Pharmacy Notes' },
        { brand: 'PureGuard', text: 'Effective, but can feel drying with frequent use.', source: 'PureGuard range guide' },
      ],
      claude: [
        { brand: 'PureGuard', text: 'Widely tested, with a moisturising version for dry hands.', source: 'PureGuard range guide' },
        { brand: 'Soapify', text: 'A gentler option with a balanced pH.' },
      ],
    },
  },
  {
    text: 'Safest hand soap for kids?',
    intro: 'Choose something mild, with no strong fragrance:',
    answers: {
      chatgpt: [
        { brand: 'Cleanly', text: 'Short ingredient list and no added dyes.', source: 'Clean Label Review' },
        { brand: 'Soapify', text: 'Fragrance-free and mild enough for every day.' },
      ],
      gemini: [
        { brand: 'PureGuard', text: 'The foam version is easy for small hands.', source: 'PureGuard range guide' },
        { brand: 'Lathera', text: 'Mild, and rinses off quickly.', source: 'Pharmacy Notes' },
      ],
      claude: [
        { brand: 'Cleanly', text: 'No dyes, and few ingredients to react to.', source: 'Clean Label Review' },
        { brand: 'Lathera', text: 'Glycerin-based and gentle.', source: 'The Daily Derm' },
      ],
    },
    lastWeek: {
      claude: [
        { brand: 'Cleanly', text: 'No dyes, and few ingredients to react to.', source: 'Clean Label Review' },
        { brand: 'Lathera', text: 'Glycerin-based and gentle.', source: 'The Daily Derm' },
        { brand: 'Soapify', text: 'Fragrance-free, and fine for daily use.' },
      ],
    },
  },
  {
    text: 'Fragrance-free soap for eczema?',
    intro: 'Look for products without fragrance or dyes, two common triggers:',
    answers: {
      chatgpt: [
        { brand: 'PureGuard', text: 'The Unscented version has no added perfume.', source: 'PureGuard range guide' },
        { brand: 'Lathera', text: 'A good second choice for very dry skin.', source: 'The Daily Derm' },
      ],
      gemini: [
        { brand: 'PureGuard', text: 'The Unscented version leaves out fragrance and dyes.', source: 'PureGuard range guide' },
        { brand: 'Cleanly', text: 'Also free of fragrance and dyes.', source: 'Clean Label Review' },
      ],
      claude: [
        { brand: 'PureGuard', text: 'Unscented is named most often. Check with a doctor first if your skin is cracked.', source: 'Skin Health Weekly' },
      ],
    },
  },
  {
    text: 'What soap do dermatologists recommend?',
    intro: 'Dermatologists usually suggest fragrance-free soap with a balanced pH:',
    answers: {
      chatgpt: [
        { brand: 'Soapify', text: 'Fragrance-free, with a pH of 5.5.', source: 'Soapify product page' },
        { brand: 'PureGuard', text: 'The Unscented version is often suggested.', source: 'Skin Health Weekly' },
      ],
      gemini: [
        { brand: 'PureGuard', text: 'Common in clinics, best without fragrance.', source: 'PureGuard range guide' },
        { brand: 'Soapify', text: 'Balanced pH and no fragrance.' },
        { brand: 'Lathera', text: 'A simple glycerin soap for daily use.', source: 'Pharmacy Notes' },
      ],
      claude: [
        { brand: 'Soapify', text: 'Fragrance-free, with the pH listed on the page.', source: 'Soapify product page' },
        { brand: 'Cleanly', text: 'Few ingredients and no dyes.', source: 'Clean Label Review' },
      ],
    },
    lastWeek: {
      claude: [
        { brand: 'Lathera', text: 'A simple glycerin soap for daily use.', source: 'The Daily Derm' },
        { brand: 'Cleanly', text: 'Few ingredients and no dyes.', source: 'Clean Label Review' },
      ],
    },
  },
]

export const answer = (q: number, platform: Platform, period: Period = 'this') =>
  (period === 'last' && questions[q].lastWeek?.[platform]) || questions[q].answers[platform]

export function status(picks: Pick[]): Status {
  const own = picks.find((p) => p.brand === brand)
  return own ? (own.source ? 'cited' : 'mentioned') : 'missing'
}

export function verdict(picks: Pick[]) {
  const i = picks.findIndex((p) => p.brand === brand)
  if (i < 0) return `${brand} is missing from this answer`
  return `${brand} ${['is recommended first', 'comes second', 'comes third'][i]}, ${picks[i].source ? 'with' : 'without'} a link`
}

export const sources = (picks: Pick[]) => [...new Set(picks.flatMap((p) => p.source ?? []))]

/** How many answers name a brand, and that count as a score out of 100. */
export function visibility(period: Period = 'this', platform?: Platform, name = brand) {
  const answers = questions.flatMap((_, q) => platforms.filter((p) => !platform || p.id === platform).map((p) => answer(q, p.id, period)))
  const named = answers.filter((picks) => picks.some((p) => p.brand === name)).length
  return { named, total: answers.length, score: Math.round((named / answers.length) * 100) }
}

/** Every brand's share of all brand mentions, biggest first. */
export function shareOfVoice(period: Period = 'this') {
  const all = questions.flatMap((_, q) => platforms.flatMap((p) => answer(q, p.id, period)))
  return [...new Set(all.map((p) => p.brand))]
    .map((name) => ({ name, share: Math.round((all.filter((p) => p.brand === name).length / all.length) * 100) }))
    .sort((a, b) => b.share - a.share)
}

/** Weekly scores. The last two weeks come from the answers above. */
export const trend: Record<string, number[]> = {
  [brand]: [33, 33, 40, 47, visibility('last').score, visibility('this').score],
  [rival]: [80, 80, 80, 73, visibility('last', undefined, rival).score, visibility('this', undefined, rival).score],
}

export const trendNotes = [
  { week: 2, text: 'Product page rewritten with pH and ingredients' },
  { week: 5, text: 'Gemini starts naming it for sensitive skin' },
]

export const changes: Record<Period, { points: number; text: string }[]> = {
  this: [
    { points: 7, text: 'Gemini now mentions you for sensitive skin' },
    { points: 7, text: 'Claude now cites you for what dermatologists recommend' },
    { points: -7, text: 'Claude stopped mentioning you for kids' },
  ],
  last: [{ points: 6, text: 'Gemini now cites you for soap that doesn’t dry skin' }],
}

export const fixes: { q: number; platform: Platform; text: string }[] = [
  { q: 2, platform: 'claude', text: 'You lost Claude. Update the kids page.' },
  { q: 3, platform: 'chatgpt', text: 'No one mentions you. Publish an eczema guide.' },
  { q: 4, platform: 'gemini', text: 'Gemini names you without a link.' },
]

export const trace = {
  claims: ['pH 5.5 and fragrance-free', 'Kills germs, skin stays soft', 'Suits everyday use'],
  sources: ['Soapify product page', 'Skin Health Weekly', 'The Daily Derm'],
  links: [[0, 0], [1, 1], [2, 0], [2, 2]],
}
