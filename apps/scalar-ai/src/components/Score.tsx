import type { CSSProperties } from 'react'

/** The number counts between values in CSS (@property --n), no timers. */
export function Score({ value }: { value: number }) {
  return (
    <p className="score">
      <span className="sr-only">{value} out of 100</span>
      <span className="score-n" style={{ '--n': value } as CSSProperties} aria-hidden="true" />
      <span className="score-of" aria-hidden="true">/ 100</span>
    </p>
  )
}

export function Delta({ points, since = 'last week' }: { points: number; since?: string }) {
  if (!points) return <p className="delta">No change this week</p>
  return <p className={`delta ${points > 0 ? 'is-up' : 'is-down'}`}>{signed(points)} since {since}</p>
}

export const signed = (n: number) => (n > 0 ? `+${n}` : `−${Math.abs(n)}`)
