import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { Link, Navigate, useNavigate, useParams } from '@tanstack/react-router'
import { BookOpen, X } from 'lucide-react'
import { Art, Bunting, Button, Confetti, Dialog, Part, Star, art, useToast } from './ui'
import { lessonById, subjectById, type Choice, type Lesson, type Match, type Order, type Question, type Slide, type Sort, type Swipe } from './content'
import { draftKey, isOpen, missionXp, perLevel, streak, useTunas, type Finish } from './store'
import { ComboCounter } from './parts/combo-counter'
import { ElasticSlider } from './parts/elastic-slider'
import { FestiveButton } from './parts/festive-button'
import { LevelBar } from './parts/level-bar'
import { ReorderList } from './parts/reorder-list'
import { RollingNumber } from './parts/rolling-number'
import { SwipeDeck } from './parts/swipe-deck'

export function LessonPage() {
  const {id} = useParams({strict: false}), {state} = useTunas(), lesson = lessonById(id ?? '')
  const [run, setRun] = useState(0)
  if (!lesson || !isOpen(state, lesson)) return <Navigate to="/" replace />
  return <Play key={`${lesson.id} ${run}`} lesson={lesson} again={() => setRun(run + 1)} />
}

/** `retry`: the first miss does not show the answer. `wrong`: the second one does. */
type Verdict = 'right' | 'retry' | 'wrong' | null
type Draft = {at: number; right: number}
const loadDraft = (l: Lesson): Draft => {
  try {
    const d = JSON.parse(localStorage.getItem(draftKey(l)) ?? '') as Draft
    if (d.at > 0 && d.at < l.questions.length && d.right >= 0 && d.right <= d.at) return d
  } catch { /* nothing saved */ }
  return {at: -1, right: 0}
}
const cheers = ['Betul!', 'Hebat!', 'Mantap!', 'Kamu bisa!']

function Play({lesson, again}: {lesson: Lesson; again: () => void}) {
  const {finish} = useTunas(), subject = subjectById(lesson.subject)
  const [draft, setDraft] = useState(() => loadDraft(lesson))
  const [answer, setAnswer] = useState<boolean | null>(null)
  const [verdict, setVerdict] = useState<Verdict>(null)
  const [round, setRound] = useState(0)
  const [hits, setHits] = useState(0)
  const [story, setStory] = useState(false)
  const [end, setEnd] = useState<Finish | null>(null)
  const main = useRef<HTMLButtonElement>(null)
  const {at, right} = draft, q = lesson.questions[at] as Question | undefined, solo = q?.type === 'match' || q?.type === 'swipe'

  const save = (d: Draft) => { setDraft(d); try { localStorage.setItem(draftKey(lesson), JSON.stringify(d)) } catch { /* private window */ } }
  const judge = (ok: boolean, clean: boolean) => {
    setVerdict(ok ? 'right' : round || solo ? 'wrong' : 'retry')
    setHits(clean ? hits + 1 : 0)
    if (clean) setDraft({at, right: right + 1})
  }
  const press = () => {
    if (!q) return save({at: 0, right: 0})
    if (!verdict) return answer !== null && judge(answer, answer && !round)
    setVerdict(null); setAnswer(null)
    if (verdict === 'retry') return setRound(1)
    setRound(0)
    if (at + 1 < lesson.questions.length) return save({at: at + 1, right})
    try { localStorage.removeItem(draftKey(lesson)) } catch { /* private window */ }
    setEnd(finish(lesson, right))
  }

  useEffect(() => { scrollTo(0, 0) }, [at, end])
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'Enter' || e.repeat || end || story) return
      // Enter still picks the button you are on. Once it is picked, Enter checks the answer.
      const on = (e.target as Element).closest?.('a, button')
      if (on && on.getAttribute('aria-pressed') !== 'true') return
      e.preventDefault(); main.current?.click()
    }
    addEventListener('keydown', key)
    return () => removeEventListener('keydown', key)
  }, [end, story])

  if (end) return <Result lesson={lesson} right={right} end={end} again={again} />
  const ask = {verdict, round, onAnswer: setAnswer, onFinish: (clean: boolean) => judge(clean || q?.type === 'match', clean)}
  return (
    <div className="lesson" data-world={lesson.subject} style={{'--pattern': `url("${art(`pattern-${lesson.subject}`)}")`} as CSSProperties}>
      <header>
        <Link to="/" className="round" aria-label="Simpan dan keluar"><X /></Link>
        <div className="bar" role="progressbar" aria-label="Kemajuan level" aria-valuemin={0} aria-valuemax={lesson.questions.length} aria-valuenow={Math.max(0, at)}><i style={{width: `${(Math.max(0, at + (verdict && verdict !== 'retry' ? 1 : 0)) / lesson.questions.length) * 100}%`}} /></div>
        {q && lesson.story && <button type="button" className="round" aria-label="Baca ceritanya lagi" onClick={() => setStory(true)}><BookOpen /></button>}
      </header>
      <main key={at}>
        {!q ? <Intro lesson={lesson} helper={subject.helper} />
          : q.type === 'choice' ? <ChoiceQ q={q} {...ask} />
          : q.type === 'order' ? <OrderQ q={q} {...ask} />
          : q.type === 'match' ? <MatchQ q={q} {...ask} />
          : q.type === 'slide' ? <SlideQ q={q} {...ask} />
          : q.type === 'sort' ? <SortQ q={q} {...ask} />
          : <SwipeQ q={q} {...ask} />}
      </main>
      <footer data-verdict={verdict ?? undefined} data-empty={(solo && !verdict) || undefined}>
        {verdict === 'right' && <Confetti burst key={at} />}
        {verdict === 'right' && hits > 1 && <Part slug="combo-counter" className="combo-place"><ComboCounter hits={hits} /></Part>}
        <div className="foot">
          <div role="status">
            {verdict && q && <><Art name={verdict === 'right' ? 'piko-cheer' : 'piko-oops'} /><p><b>{verdict === 'right' ? cheers[at % cheers.length] : verdict === 'retry' ? 'Belum tepat' : solo ? 'Hampir!' : `Jawabannya: ${solution(q)}`}</b>{verdict === 'retry' ? 'Coba lihat lagi pelan-pelan. Kamu punya satu kesempatan lagi.' : q.explanation}</p></>}
          </div>
          {!(solo && !verdict) && <Button ref={main} tone={verdict === 'right' ? 'right' : verdict ? 'retry' : 'main'} disabled={!!q && !verdict && answer === null} onClick={press}>{!q ? 'Mulai' : !verdict ? 'Periksa' : verdict === 'retry' ? 'Coba lagi' : 'Lanjut'}</Button>}
        </div>
      </footer>
      {story && <Dialog title="Cerita Rani dan Piko" className="wide" onClose={() => setStory(false)}><h2>{lesson.title}</h2><Story lines={lesson.story!} /></Dialog>}
    </div>
  )
}

const solution = (q: Question) => q.type === 'choice' ? q.options[q.answer] : q.type === 'order' ? q.answer.join(' ') : q.type === 'slide' ? String(q.answer) : q.type === 'sort' ? q.answer.map((id) => q.items.find((i) => i.id === id)!.label).join(', ') : ''

const Story = ({lines}: {lines: string[]}) => <ol className="story">{lines.map((line, i) => <li key={line}><Art name={`story-${i + 1}`} /><p>{line}</p></li>)}</ol>
const Says = ({piko, children}: {piko: string; children: ReactNode}) => <div className="says"><Art name={piko} /><div>{children}</div></div>
const Intro = ({lesson, helper}: {lesson: Lesson; helper: string}) => lesson.story
  ? <><h1>{lesson.title}</h1><p className="lead">{lesson.intro}</p><Story lines={lesson.story} /></>
  : <div className="intro"><Says piko={helper}><h1>{lesson.title}</h1><p>{lesson.intro}</p></Says></div>

type Ask<Q> = {q: Q; verdict: Verdict; round: number; onAnswer: (ok: boolean | null) => void; onFinish: (clean: boolean) => void}

function ChoiceQ({q, verdict, round, onAnswer}: Ask<Choice>) {
  const [pick, setPick] = useState<number | null>(null), [out, setOut] = useState<number | null>(null)
  useEffect(() => { if (round) { setOut(pick); setPick(null) } }, [round])
  const choose = (i: number) => { if (verdict || i === out || !q.options[i]) return; setPick(i); onAnswer(i === q.answer) }
  useEffect(() => {
    const key = (e: KeyboardEvent) => { if (/^[1-4]$/.test(e.key)) choose(+e.key - 1) }
    addEventListener('keydown', key)
    return () => removeEventListener('keydown', key)
  })
  const groups = q.groups ?? (q.count ? [q.count] : null)
  return (
    <>
      <Says piko="piko-think"><h1>{q.prompt}</h1></Says>
      {groups && <div className="groups" role="img" aria-label={`Kelompok berisi ${groups.join(' dan ')}`} data-blocks={q.count ? true : undefined}>{groups.map((n, i) => <span key={i} style={{'--cols': n > 8 ? 5 : n > 4 ? 3 : 2} as CSSProperties}>{Array.from({length: n}, (_, k) => <i key={k} />)}</span>)}</div>}
      <div className="options" data-short={q.options.every((t) => t.length < 7) || undefined}>
        {q.options.map((text, i) => <button key={text} type="button" className="option" aria-pressed={pick === i} disabled={i === out} data-state={verdict && (i === q.answer && verdict !== 'retry' ? 'right' : i === pick ? 'wrong' : undefined) || undefined} onClick={() => choose(i)}><kbd>{i + 1}</kbd>{text}</button>)}
      </div>
    </>
  )
}

function OrderQ({q, verdict, round, onAnswer}: Ask<Order>) {
  const [line, setLine] = useState<string[]>([])
  useEffect(() => { if (round) setLine([]) }, [round])
  const set = (next: string[]) => { if (verdict) return; setLine(next); onAnswer(next.length === q.words.length ? next.join() === q.answer.join() : null) }
  return (
    <>
      <Says piko="piko-read"><h1>{q.prompt}</h1></Says>
      <div className="line" aria-label="Kalimatmu" role="group">{line.map((w) => <button key={w} type="button" className="option" data-state={verdict === 'right' ? 'right' : verdict ? 'wrong' : undefined} aria-label={`Lepas ${w}`} onClick={() => set(line.filter((x) => x !== w))}>{w}</button>)}</div>
      <div className="words">{q.words.map((w) => <button key={w} type="button" className="option" disabled={line.includes(w)} onClick={() => set([...line, w])}>{w}</button>)}</div>
    </>
  )
}

function MatchQ({q, verdict, onFinish}: Ask<Match>) {
  // The right side starts one place further, so that no pair stands on one line.
  const sides = [q.pairs.map(([a]) => a), q.pairs.map((_, i) => q.pairs[(i + 1) % q.pairs.length][1])]
  const [done, setDone] = useState<string[]>([]), [held, setHeld] = useState<{side: number; text: string} | null>(null), [miss, setMiss] = useState<string[]>([]), [clean, setClean] = useState(true)
  const tap = (side: number, text: string) => {
    if (verdict) return
    setMiss([])
    if (!held || held.side === side) return setHeld(held?.text === text ? null : {side, text})
    setHeld(null)
    const [a, b] = side ? [held.text, text] : [text, held.text]
    if (!q.pairs.some(([x, y]) => x === a && y === b)) { setMiss([a, b]); return setClean(false) }
    const next = [...done, a, b]
    setDone(next)
    if (next.length === q.pairs.length * 2) setTimeout(() => onFinish(clean), 450)
  }
  return (
    <>
      <Says piko="piko-wave"><h1>{q.prompt}</h1></Says>
      <div className="match">
        {sides.map((list, side) => <div key={side}>{list.map((text) => <button key={text} type="button" className="option" aria-pressed={held?.text === text} disabled={done.includes(text)} data-state={done.includes(text) ? 'right' : miss.includes(text) ? 'wrong' : undefined} onClick={() => tap(side, text)}>{text}</button>)}</div>)}
      </div>
      <p className="hint" role="status">{miss.length ? 'Itu bukan pasangannya. Coba yang lain.' : held ? 'Sekarang ketuk pasangannya.' : 'Ketuk satu kartu, lalu pasangannya.'}</p>
    </>
  )
}

const SlideQ = ({q, verdict, onAnswer}: Ask<Slide>) => (
  <>
    <Says piko="piko-jump"><h1>{q.prompt}</h1></Says>
    <div className="slide" inert={!!verdict}><Part slug="elastic-slider"><ElasticSlider label="Jawabanmu" min={q.min} max={q.max} start={q.min} onChange={(v) => onAnswer(v === q.answer)} /></Part><p><span>{q.min}</span><span>{q.max}</span></p></div>
  </>
)

const tones = ['#f9ce62', '#f1ac9e', '#8fd0c4', '#a7b9f3']
const SortQ = ({q, verdict, onAnswer}: Ask<Sort>) => {
  const show = verdict === 'wrong' ? q.answer.map((id) => q.items.find((i) => i.id === id)!) : q.items
  return (
    <>
      <Says piko={q.items[0].image ? 'piko-read' : 'piko-think'}><h1>{q.prompt}</h1></Says>
      <div className="sort" data-pictures={!!q.items[0].image || undefined} inert={!!verdict}>
        <Part slug="reorder-list"><ReorderList key={String(verdict === 'wrong')} items={show.map((i) => ({id: i.id, label: i.label, color: i.image ? 'transparent' : tones[q.items.indexOf(i) % 4], icon: i.image ? <Art name={i.image} /> : null}))} onChange={(ids) => onAnswer(ids.join() === q.answer.join())} /></Part>
      </div>
      <p className="hint">Tarik kartunya ke tempat yang tepat.</p>
    </>
  )
}

function SwipeQ({q, verdict, onFinish}: Ask<Swipe>) {
  const [log, setLog] = useState<boolean[]>([])
  const cards = useRef(q.cards.map((c) => ({photo: art(c.image), title: c.text, text: ''}))).current
  return (
    <>
      <Says piko="piko-explore"><h1>{q.prompt}</h1></Says>
      {verdict ? <ul className="truth">{q.cards.map((c) => <li key={c.image}><Art name={c.image} /><p>{c.text}</p><b data-state={c.right ? 'right' : 'wrong'}>{c.right ? 'Benar' : 'Salah'}</b></li>)}</ul> : <Part slug="swipe-deck" className="swipe">
        <SwipeDeck cards={cards} onSwipe={(card, yes) => {
          const next = [...log, yes === q.cards[cards.indexOf(card)].right]
          setLog(next)
          if (next.length === cards.length) setTimeout(() => onFinish(next.every(Boolean)), 600)
        }} />
      </Part>}
      <ol className="swipe-log" aria-label="Jawabanmu">{cards.map((c, i) => <li key={c.title} data-state={log[i] === undefined ? undefined : log[i] ? 'right' : 'wrong'}>{log[i] === undefined ? i + 1 : log[i] ? 'Tepat' : 'Keliru'}</li>)}</ol>
    </>
  )
}

function Result({lesson, right, end, again}: {lesson: Lesson; right: number; end: Finish; again: () => void}) {
  const {state} = useTunas(), go = useNavigate(), toast = useToast()
  // The bars start where the child was, and fill up once the stars have landed.
  const [now, setNow] = useState(false)
  useEffect(() => {
    const timers = [setTimeout(() => setNow(true), 900), ...end.missions.map((m, i) => setTimeout(() => toast({title: 'Misi selesai', text: `${m.title}, +${missionXp} XP`, icon: <Star />, color: 'var(--soft)'}), 1700 + i * 500))]
    return () => timers.forEach(clearTimeout)
  }, [])
  const total = lesson.questions.length
  return (
    <div className="result" data-world={lesson.subject} style={{'--pattern': `url("${art(`pattern-${lesson.subject}`)}")`} as CSSProperties}>
      <Bunting /><Confetti count={44} />
      <div className="stage"><Art name="piko-star" /></div>
      <div className="big-stars" role="img" aria-label={`${end.stars} dari 3 bintang`}>{[1, 2, 3].map((n) => <Star key={n} on={n <= end.stars} />)}</div>
      <h1>{right === total ? 'Sempurna!' : 'Level selesai!'}</h1>
      <p>{right} dari {total} benar pada percobaan pertama.</p>
      <div className="gains">
        <Part slug="level-bar"><LevelBar xp={now ? state.xp : end.before.xp} perLevel={perLevel} /></Part>
        <div className="days"><Art name="flame" /><Part slug="rolling-number"><RollingNumber value={now ? end.streak : streak(end.before)} format={{}} /></Part><span>hari beruntun</span></div>
      </div>
      <div className="actions">
        <Button tone="plain" onClick={again}>Main lagi</Button>
        <Part slug="festive-button"><FestiveButton autoFocus onClick={() => setTimeout(() => go({to: '/'}), 260)}>Lanjut</FestiveButton></Part>
      </div>
    </div>
  )
}
