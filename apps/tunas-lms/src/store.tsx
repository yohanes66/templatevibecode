import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { lessons, lessonsOf, lessonById, subjectById, treasures, type Lesson, type SubjectId } from './content'

export type State = {
  name: string; grade: string; dark: boolean; still: boolean; labels: boolean
  xp: number
  /** Most questions right at the first try, per lesson. */
  best: Record<string, number>
  /** Right answers per day, for the streak and the calendar. */
  days: Record<string, number>
  today: {date: string; right: number; lessons: string[]; missions: string[]}
  chests: SubjectId[]
  /** Things in Piko's bag, in the order of the child. */
  bag: string[]
}
export type Mission = {id: string; title: string; goal: number; count: (s: State) => number}
export type Finish = {xp: number; stars: number; streak: number; before: State; missions: Mission[]}

export const perLevel = 100
export const missionXp = 15, chestXp = 30
export const dateKey = (ago = 0) => {
  const d = new Date(); d.setDate(d.getDate() - ago)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

/** A child who is some weeks in, so that every screen has something to show. */
const seed = (): State => {
  const days: State['days'] = {}
  for (let ago = 1; ago < 140; ago++) {
    const n = Math.round(6 + 5 * Math.sin(ago * 1.7) + 3 * Math.sin(ago * 0.6) - ago / 30)
    if (ago < 5 || (ago !== 5 && n > 3)) days[dateKey(ago)] = Math.max(3, n)
  }
  return {name: 'Nara', grade: 'Kelas 3', dark: false, still: false, labels: false, xp: 170, best: {'math-1': 4, 'language-1': 3, 'language-2': 3}, days, today: {date: dateKey(), right: 0, lessons: [], missions: []}, chests: [], bag: []}
}

export const starsFor = (s: State, l: Lesson) => {
  const best = s.best[l.id]
  return best === undefined ? 0 : best === l.questions.length ? 3 : best >= l.questions.length * .6 ? 2 : 1
}
export const isDone = (s: State, l: Lesson) => s.best[l.id] !== undefined
export const isOpen = (s: State, l: Lesson) => l.number === 1 || isDone(s, lessonsOf(l.subject)[l.number - 2])
export const starTotal = (s: State) => lessons.reduce((n, l) => n + starsFor(s, l), 0)
export const worldDone = (s: State, id: SubjectId) => lessonsOf(id).every((l) => isDone(s, l))
/** Days in a row. A day that is not over yet does not break it. */
export const streak = (s: State) => {
  let n = 0, ago = s.days[dateKey()] ? 0 : 1
  while (s.days[dateKey(ago)]) { n++; ago++ }
  return n
}
const today = (s: State) => s.today.date === dateKey() ? s.today : {date: dateKey(), right: 0, lessons: [], missions: []}
export const missions: Mission[] = [
  {id: 'one', title: 'Selesaikan 1 level', goal: 1, count: (s) => today(s).lessons.length},
  {id: 'five', title: 'Jawab 5 soal dengan benar', goal: 5, count: (s) => today(s).right},
  {id: 'two', title: 'Kunjungi 2 dunia', goal: 2, count: (s) => new Set(today(s).lessons.map((id) => lessonById(id)?.subject)).size},
]
export const missionsDone = (s: State) => today(s).missions
/** Where the child is: the first open level that is not done. */
export const nextLesson = (s: State) => lessons.find((l) => isOpen(s, l) && !isDone(s, l))

type Store = {
  state: State
  update: (patch: Partial<State>) => void
  /** `right` counts the questions answered right at the first try. */
  finish: (l: Lesson, right: number) => Finish
  openChest: (id: SubjectId) => void
  take: (id: string) => void
  reset: () => void
}
const key = 'tunas-v2'
const Context = createContext<Store | null>(null)
const load = (): State => {
  try { return {...seed(), ...JSON.parse(localStorage.getItem(key) ?? '{}')} } catch { return seed() }
}

export function StoreProvider({children}: {children: ReactNode}) {
  const [state, setState] = useState(load)
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(state)) } catch { /* private window: it works, but forgets */ }
    const root = document.documentElement.dataset
    root.theme = state.dark ? 'dark' : 'light'
    root.still = String(state.still)
    root.labels = String(state.labels)
  }, [state])

  const finish: Store['finish'] = (l, right) => {
    const now = today(state)
    // Practising again is worth something too.
    const xp = Math.max(5, (right - (state.best[l.id] ?? 0)) * 10)
    let next: State = {
      ...state, best: {...state.best, [l.id]: Math.max(right, state.best[l.id] ?? 0)},
      days: {...state.days, [dateKey()]: (state.days[dateKey()] ?? 0) + Math.max(1, right)},
      today: {...now, right: now.right + right, lessons: [...now.lessons, l.id]},
    }
    const fresh = missions.filter((m) => !now.missions.includes(m.id) && m.count(next) >= m.goal)
    next = {...next, xp: state.xp + xp + fresh.length * missionXp, today: {...next.today, missions: [...now.missions, ...fresh.map((m) => m.id)]}}
    setState(next)
    return {xp, stars: starsFor({...next, best: {[l.id]: right}}, l), streak: streak(next), before: state, missions: fresh}
  }
  const store: Store = {
    state, finish,
    update: (patch) => setState((s) => ({...s, ...patch})),
    openChest: (id) => setState((s) => s.chests.includes(id) || !worldDone(s, id) ? s : {...s, xp: s.xp + chestXp, chests: [...s.chests, id], bag: [...s.bag, subjectById(id).prize]}),
    take: (id) => setState((s) => {
      const t = treasures.find((t) => t.id === id)
      return !t?.stars || s.bag.includes(id) || starTotal(s) < t.stars ? s : {...s, bag: [...s.bag, id]}
    }),
    reset: () => {
      for (const l of lessons) try { localStorage.removeItem(draftKey(l)) } catch { /* see above */ }
      setState(seed())
    },
  }
  return <Context.Provider value={store}>{children}</Context.Provider>
}
export const useTunas = () => useContext(Context)!
export const draftKey = (l: Lesson) => `tunas-draft-${l.id}`
