import { useState } from 'react'
import { trace } from '../data/visibility'

type Side = 'claim' | 'source'

export function CitationTrace() {
  const [active, setActive] = useState<{ side: Side; i: number }>({ side: 'source', i: 0 })
  const linked = trace.links.filter(([claim, source]) => (active.side === 'claim' ? claim : source) === active.i)
  const isOn = (side: Side, i: number) => (side === active.side && i === active.i) || linked.some(([claim, source]) => (side === 'claim' ? claim : source) === i)

  const nodes = (side: Side, items: string[]) => (
    <ul>
      {items.map((text, i) => {
        const select = () => setActive({ side, i })
        return <li key={text}><button type="button" className={isOn(side, i) ? 'is-on' : ''} aria-pressed={side === active.side && i === active.i} onClick={select} onFocus={select} onPointerEnter={select}>{text}</button></li>
      })}
    </ul>
  )
  // Rows are equal thirds, so row centers sit at y = 1, 3 and 5 of 6.
  const y = (row: number) => row * 2 + 1

  return (
    <div className="trace">
      {nodes('claim', trace.claims)}
      <svg viewBox="0 0 100 6" preserveAspectRatio="none" aria-hidden="true">
        {[...trace.links].sort((a, b) => Number(linked.includes(a)) - Number(linked.includes(b))).map((link) => (
          <path className={linked.includes(link) ? 'is-on' : ''} key={link.join()} d={`M0 ${y(link[0])} C50 ${y(link[0])} 50 ${y(link[1])} 100 ${y(link[1])}`} />
        ))}
      </svg>
      {nodes('source', trace.sources)}
    </div>
  )
}
