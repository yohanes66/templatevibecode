import { PlatformName, StatusChip } from '../components/Answer'
import { problemAnswers } from '../data/content'
import { brand } from '../data/visibility'
import { delay } from '../lib/motion'

export function Problem() {
  return (
    <section className="problem">
      <div className="container">
        <div className="problem-copy" data-reveal>
          <h2>Your competitor is in the answer. You aren’t.</h2>
          <p>We asked three AI assistants for a fragrance-free soap for eczema. PureGuard came up every time. {brand} makes one, and nobody mentioned it.</p>
          <p className="fact"><b>0 of 3</b> answers mention {brand}</p>
        </div>
        <ul className="problem-answers">
          {problemAnswers.map(({ platform, parts }, i) => (
            <li className="glass" data-reveal style={delay(i * 0.12)} key={platform}>
              <div><PlatformName id={platform} /><StatusChip value="missing" /></div>
              <p>{parts.map((part, p) => (p % 2 ? <b key={p}>{part}</b> : part))}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
