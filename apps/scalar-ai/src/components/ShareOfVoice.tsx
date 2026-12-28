import type { CSSProperties } from 'react'
import { brand, shareOfVoice, type Period } from '../data/visibility'

export function PeriodSwitch({ value, onChange }: { value: Period; onChange: (p: Period) => void }) {
  return (
    <div className="switch" role="group" aria-label="Period">
      {(['last', 'this'] as const).map((p) => (
        <button type="button" aria-pressed={p === value} onClick={() => onChange(p)} key={p}>{p === 'this' ? 'This week' : 'Last week'}</button>
      ))}
    </div>
  )
}

/** Rows keep their DOM order and slide to their rank, so switching the period animates the reorder. */
export function ShareOfVoice({ period }: { period: Period }) {
  const ranking = shareOfVoice(period)
  const before = shareOfVoice('last')
  const top = ranking[0].share
  return (
    <ul className="sov" style={{ '--rows': ranking.length } as CSSProperties}>
      {shareOfVoice('this').map(({ name }) => {
        const rank = ranking.findIndex((b) => b.name === name)
        const moved = before.findIndex((b) => b.name === name) - rank
        const { share } = ranking[rank]
        return (
          <li className={name === brand ? 'is-own' : ''} style={{ '--rank': rank, '--w': share / top } as CSSProperties} key={name}>
            <span className="sov-rank">{rank + 1}</span>
            <span className="sov-name">{name}</span>
            <span className="sov-track"><span /></span>
            <span className="sov-share">{share}%</span>
            <span className={`sov-move ${moved > 0 ? 'is-up' : ''}`}>{moved ? `${moved > 0 ? 'Up' : 'Down'} ${Math.abs(moved)}` : ''}</span>
          </li>
        )
      })}
    </ul>
  )
}
