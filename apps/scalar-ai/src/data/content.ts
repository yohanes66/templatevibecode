import type { Platform } from './visibility'

export const nav = [
  ['Product', '/#product'],
  ['Case study', '/#case-study'],
  ['Pricing', '/#pricing'],
  ['Reviews', '/#reviews'],
]

/** Odd parts are brand names, shown in bold. */
export const problemAnswers: { platform: Platform; parts: string[] }[] = [
  { platform: 'chatgpt', parts: ['Most people start with ', 'PureGuard', ' Unscented, which has no added perfume. ', 'Lathera', ' is a good second choice for very dry skin.'] },
  { platform: 'gemini', parts: ['Try ', 'PureGuard', ' Unscented or ', 'Cleanly', '. Both leave out fragrance and dyes, two common triggers.'] },
  { platform: 'claude', parts: ['', 'PureGuard', ' Unscented is the option named most often. Check with a doctor before switching if your skin is cracked.'] },
]

export type Point = [pre: string, bold: string, post?: string]

export const plans: { name: string; copy: string; monthly: number; cta: string; featured?: boolean; points: Point[] }[] = [
  {
    name: 'Starter',
    copy: 'For solo founders and small brands starting with AI visibility.',
    monthly: 10,
    cta: 'Get started',
    points: [
      ['Track up to ', '3 brands'],
      ['Monitor ', '50 search', ' prompts'],
      ['', 'Weekly', ' visibility report'],
      ['', 'Basic', ' SEO, GEO, and AEO insights'],
      ['', '1', ' user seat'],
    ],
  },
  {
    name: 'Growth',
    copy: 'For teams improving visibility across AI search channels.',
    monthly: 30,
    cta: 'Get started',
    featured: true,
    points: [
      ['Track up to ', '10 brands'],
      ['Monitor ', '250 search', ' prompts'],
      ['', 'Daily', ' visibility report'],
      ['', 'Competitor', ' comparison'],
      ['', 'Intent-based', ' recommendations'],
      ['Up to ', '5 user', ' seats'],
    ],
  },
  {
    name: 'Scale',
    copy: 'For agencies and companies managing multiple markets.',
    monthly: 100,
    cta: 'Talk to sales',
    points: [
      ['Track ', 'unlimited brands'],
      ['Monitor ', '1,000+ search', ' prompts'],
      ['', 'Advanced', ' SEO, GEO, and AEO insights'],
      ['', 'Multi-client', ' workspace'],
      ['', 'Priority', ' support'],
      ['', 'Custom', ' onboarding'],
    ],
  },
]

export const reviews = [
  {
    logo: 'powersurge',
    company: 'Powersurge',
    quote: 'We found out ChatGPT was recommending two rivals for our main category. Six weeks later we were in the same answer, with a link.',
    name: 'Nikolas Gibbons',
    role: 'Product Designer, Powersurge',
    avatar: 'nikolas',
  },
  {
    logo: 'goodwell',
    company: 'Goodwell',
    quote: 'The weekly list tells us which questions we lost and why. We fix three pages on Monday and check the result on Friday.',
    name: 'Ammar Foley',
    role: 'UX Designer, Goodwell',
    avatar: 'ammar',
  },
  {
    logo: 'stack3dlab',
    company: 'Stack3d Lab',
    quote: 'Gemini kept citing a 2021 article about us. Scalar.ai showed us the source, we got it corrected, and the answer changed.',
    name: 'Mathilde Lewis',
    role: 'Project Lead, Stack3d Lab',
    avatar: 'mathilde',
  },
]

export const socials = [
  ['x', 'X', 'https://x.com'],
  ['linkedin', 'LinkedIn', 'https://www.linkedin.com'],
  ['facebook', 'Facebook', 'https://www.facebook.com'],
  ['github', 'GitHub', 'https://github.com'],
]
