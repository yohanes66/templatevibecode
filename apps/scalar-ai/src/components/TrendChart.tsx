import { useState, type CSSProperties } from 'react'
import { brand, rival, trend, trendNotes } from '../data/visibility'

// Plot box is 680 × 300 in the design: weeks start 20px in and sit 124px apart, 3px per point.
const x = (week: number) => ((20 + week * 124) / 680) * 100
const line = (scores: number[]) => scores.map((s, w) => `${w ? 'L' : 'M'}${x(w)} ${100 - s}`).join(' ')
const last = trend[brand].length - 1

export function TrendChart() {
  const [week, setWeek] = useState(last)
  return (
    <figure className="chart" onPointerLeave={() => setWeek(last)}>
      <div className="chart-plot">
        {[0, 25, 50, 75, 100].map((n) => <span className="chart-grid" style={{ bottom: `${n}%` }} key={n}>{n}</span>)}
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path className="chart-rival" d={line(trend[rival])} />
          <path className="chart-own" d={line(trend[brand])} pathLength={1} />
        </svg>
        {trendNotes.map((note) => (
          <p className={`chart-note ${note.week === last ? 'is-last' : ''}`} style={{ left: `${x(note.week)}%`, top: `${100 - trend[brand][note.week]}%` }} key={note.week}>{note.text}</p>
        ))}
        {trend[brand].map((score, w) => (
          <button type="button" className={`chart-week ${w === week ? 'is-on' : ''}`} style={{ left: `${x(w)}%` }} onPointerEnter={() => setWeek(w)} onFocus={() => setWeek(w)} onClick={() => setWeek(w)} aria-label={`Week ${w + 1}: ${brand} ${score}, ${rival} ${trend[rival][w]}`} key={w}>
            <i className={trendNotes.some((n) => n.week === w) ? 'is-noted' : ''} style={{ '--s': score } as CSSProperties} />
            <span>W<span>eek </span>{w + 1}</span>
          </button>
        ))}
        {[rival, brand].map((name) => (
          <b className={name === brand ? 'is-own' : ''} style={{ left: `${x(week)}%`, bottom: `${trend[name][week]}%`, '--shift': week / last } as CSSProperties} key={name}>{name} {trend[name][week]}</b>
        ))}
      </div>
      <ul className="chart-key">
        {trendNotes.map((note) => <li key={note.week}><b>Week {note.week + 1}</b> {note.text}</li>)}
      </ul>
    </figure>
  )
}
