import { useEffect, useRef, type CSSProperties } from 'react'
import { Check, LinkSimple, Minus, X } from '@phosphor-icons/react'
import { answer, brand, platforms, questions, sources, status, verdict, type Period, type Pick, type Platform, type Status } from '../data/visibility'

export const statusLabel: Record<Status, string> = { cited: 'Cited', mentioned: 'Mentioned', missing: 'Not mentioned' }
const statusIcon = { cited: LinkSimple, mentioned: Check, missing: Minus }

export function StatusChip({ value, compact }: { value: Status; compact?: boolean }) {
  const Icon = statusIcon[value]
  return (
    <span className={`chip chip-${value} ${compact ? 'chip-compact' : ''}`}>
      <Icon aria-hidden="true" />
      <span>{statusLabel[value]}</span>
    </span>
  )
}

export function PlatformName({ id }: { id: Platform }) {
  return (
    <span className="platform">
      <img src={`/icons/platform-${id}.svg`} width="18" height="18" alt="" />
      <span>{platforms.find((p) => p.id === id)!.name}</span>
    </span>
  )
}

export function Cite({ n, own }: { n: number; own: boolean }) {
  return <span className={`cite ${own ? 'is-own' : ''}`}>{n}</span>
}

const at = (i: number) => ({ '--i': i }) as CSSProperties

/** The answer types itself in: each word fades in on a delay set by its position. The full text is
 *  in the DOM from the start, so screen readers and reduced motion get it straight away. */
export function AnswerBody({ intro, picks }: { intro: string; picks: Pick[] }) {
  let i = 0
  const words = (text: string) => text.split(' ').map((word, w) => <span className="word" style={at(i++)} key={w}>{word} </span>)
  const list = sources(picks)
  return (
    <>
      <p>{words(intro)}</p>
      <ol className="picks">
        {picks.map((pick, p) => (
          <li key={pick.brand}>
            <span className="pick-n word" style={at(i)}>{p + 1}</span>
            <span className="pick-brand"><b className={`word ${pick.brand === brand ? 'is-brand' : ''}`} style={at(i++)}>{pick.brand}</b></span>
            <span className="pick-text">{words(pick.text)}</span>
            <span className="pick-cite word" style={at(i)}>{pick.source && <Cite n={list.indexOf(pick.source) + 1} own={pick.brand === brand} />}</span>
          </li>
        ))}
      </ol>
    </>
  )
}

export function Sources({ picks }: { picks: Pick[] }) {
  const own = picks.find((p) => p.brand === brand)?.source
  return (
    <ol className="sources">
      {sources(picks).map((name, i) => (
        <li className={name === own ? 'is-own' : ''} key={name}><Cite n={i + 1} own={name === own} />{name}</li>
      ))}
    </ol>
  )
}

export type Open = { q: number; platform: Platform; period?: Period }

export function AnswerDialog({ open, onClose }: { open: Open; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => { ref.current?.showModal() }, [])
  const picks = answer(open.q, open.platform, open.period)
  return (
    <dialog className="answer-dialog" ref={ref} onClose={onClose} onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()} aria-labelledby="answer-title">
      <div className="answer-dialog-body">
        <header>
          <PlatformName id={open.platform} />
          <button type="button" className="icon-button" onClick={() => ref.current?.close()} aria-label="Close answer"><X /></button>
        </header>
        <h3 id="answer-title">{questions[open.q].text}</h3>
        <div className="answer-verdict"><StatusChip value={status(picks)} /><span>{verdict(picks)}</span></div>
        <AnswerBody intro={questions[open.q].intro} picks={picks} />
        <h4>Sources in this answer</h4>
        <Sources picks={picks} />
        <small>Sample data</small>
      </div>
    </dialog>
  )
}
