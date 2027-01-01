import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { Check, Lock, Play } from 'lucide-react'
import { Art, Confetti, Dialog, Part, Stars, art } from './ui'
import { lessonsOf, subjects, treasures, type Lesson, type SubjectId } from './content'
import { chestXp, isDone, isOpen, nextLesson, starsFor, useTunas, worldDone } from './store'
import { FestiveButton } from './parts/festive-button'
import { LootChest } from './parts/loot-chest'

/** The path swings around the middle. These are the stops, in px from the centre line. */
const stops = [0, -84, 66, 0], step = 138, top = 92
const point = (i: number) => [200 + stops[i], top + i * step] as const
const trail = stops.slice(1).reduce((d, _, i) => {
  const [x, y] = point(i), [u, v] = point(i + 1)
  return `${d}C${x} ${y + 66} ${u} ${v - 66} ${u} ${v}`
}, `M${point(0).join(' ')}`)

export function Learn() {
  const {state} = useTunas(), [open, setOpen] = useState<string | null>(null), [chest, setChest] = useState<SubjectId | null>(null)
  const next = nextLesson(state)
  useEffect(() => {
    if (!open) return
    const close = (e: Event) => { if (!(e.target as Element).closest?.('.stop')) setOpen(null) }
    const key = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null)
    document.addEventListener('pointerdown', close); document.addEventListener('keydown', key)
    return () => { document.removeEventListener('pointerdown', close); document.removeEventListener('keydown', key) }
  }, [open])

  return (
    <>
      {subjects.map((s) => {
        const list = lessonsOf(s.id), full = worldDone(state, s.id), taken = state.chests.includes(s.id)
        return (
          <section key={s.id} className="world" data-world={s.id} aria-labelledby={s.id} style={{'--scene': `url("${art(`scene-${s.id}`)}")`, '--pattern': `url("${art(`pattern-${s.id}`)}")`} as CSSProperties}>
            <header><h2 id={s.id}>{s.world}</h2><p>{s.name}<span>{list.filter((l) => isDone(state, l)).length} dari 3 level</span></p></header>
            <div className="path">
              <svg viewBox="100 0 200 580" aria-hidden="true"><path d={trail} /><path d={trail} /></svg>
              <Art name={s.helper} className="helper" /><Art name={s.prop} className="prop" />
              <ol>
                {list.map((l, i) => <Stop key={l.id} lesson={l} at={i} here={next?.id === l.id} open={open === l.id} onOpen={() => setOpen(open === l.id ? null : l.id)} />)}
                <li className="stop chest" style={place(3)} data-state={taken ? 'done' : full ? 'open' : 'locked'}>
                  {full && !taken && <span className="call">Buka!</span>}
                  <button type="button" disabled={!full || taken} onClick={() => setChest(s.id)} aria-label={taken ? `Peti ${s.world}, sudah dibuka` : full ? `Buka peti ${s.world}` : `Peti ${s.world}, selesaikan 3 level dulu`}><Art name={taken ? 'chest' : 'chest-closed'} /></button>
                </li>
              </ol>
            </div>
          </section>
        )
      })}
      {chest && <Chest id={chest} onClose={() => setChest(null)} />}
    </>
  )
}

const place = (i: number) => ({left: `calc(50% + ${stops[i]}px)`, top: point(i)[1]})

function Stop({lesson: l, at, here, open, onOpen}: {lesson: Lesson; at: number; here: boolean; open: boolean; onOpen: () => void}) {
  const {state} = useTunas(), go = useNavigate(), card = useRef<HTMLDivElement>(null)
  const done = isDone(state, l), unlocked = isOpen(state, l)
  useEffect(() => { if (open) card.current!.scrollIntoView({block: 'nearest', behavior: 'smooth'}) }, [open])
  return (
    <li className="stop" style={place(at)} data-state={done ? 'done' : unlocked ? 'open' : 'locked'} data-open={open || undefined}>
      {here && !open && <span className="call">Mulai</span>}
      <button type="button" aria-expanded={open} aria-label={`Level ${l.number}, ${l.title}${done ? ', selesai' : unlocked ? '' : ', terkunci'}`} onClick={onOpen}>{done ? <Check /> : unlocked ? <Play fill="currentColor" /> : <Lock />}</button>
      {done && <Stars count={starsFor(state, l)} />}
      {open && (
        <div className="card" ref={card} style={{'--shift': `${-stops[at]}px`} as CSSProperties}>
          <h3>{l.title}</h3>
          <p>{unlocked ? `${l.description} Sekitar ${l.minutes} menit.` : 'Selesaikan level sebelumnya dulu, ya.'}</p>
          {unlocked && <Part slug="festive-button"><FestiveButton onClick={() => setTimeout(() => go({to: '/level/$id', params: {id: l.id}}), 260)}>{done ? 'Main lagi' : `Mulai +${l.questions.length * 10} XP`}</FestiveButton></Part>}
        </div>
      )}
    </li>
  )
}

function Chest({id, onClose}: {id: SubjectId; onClose: () => void}) {
  const {openChest} = useTunas(), s = subjects.find((s) => s.id === id)!, prize = treasures.find((t) => t.id === s.prize)!
  const [got, setGot] = useState(false)
  return (
    <Dialog title={`Peti ${s.world}`} onClose={onClose} className="chest-dialog">
      {got && <Confetti />}
      <h2>{got ? 'Masuk ke ransel Piko!' : `${s.world} selesai!`}</h2>
      <Part slug="loot-chest"><LootChest closed={art('chest-closed')} opened={art('chest')} rewards={[{name: prize.name, rarity: `+${chestXp} XP`, image: art(prize.image), color: '#f9ce62'}]} onOpen={() => { openChest(id); setGot(true) }} /></Part>
      {got && <button type="button" className="button" data-tone="main" onClick={onClose}>Lanjut</button>}
    </Dialog>
  )
}
