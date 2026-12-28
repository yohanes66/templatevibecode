import { useState } from 'react'
import { CitationTrace } from '../components/CitationTrace'
import { Matrix } from '../components/Matrix'
import { PeriodSwitch, ShareOfVoice } from '../components/ShareOfVoice'
import { brand, visibility, type Period } from '../data/visibility'
import { delay } from '../lib/motion'

export function Features() {
  const [period, setPeriod] = useState<Period>('this')
  const { named, total } = visibility()
  return (
    <section className="features" id="product">
      <div className="container">
        <h2 data-reveal>See what AI says about your brand</h2>
        <div className="feature-grid">
          <article className="feature feature-matrix" data-reveal>
            <div className="feature-copy">
              <h3>Know where you show up</h3>
              <p>Every question, on every platform. Cited, mentioned, or missing. Click a result to read the full answer.</p>
              <p className="fact is-gold"><b>{named} of {total}</b> answers mention {brand}</p>
            </div>
            <Matrix />
          </article>
          <article className="feature" data-reveal>
            <div className="feature-copy">
              <h3>See which source said it</h3>
              <p>Every claim links back to the page it came from, so you know what to update first.</p>
            </div>
            <CitationTrace />
          </article>
          <article className="feature" data-reveal style={delay(0.08)}>
            <div className="feature-copy">
              <h3>Watch your share move</h3>
              <PeriodSwitch value={period} onChange={setPeriod} />
              <p>Out of every brand named across your questions, how often is it you? Compare week by week.</p>
            </div>
            <ShareOfVoice period={period} />
          </article>
        </div>
      </div>
    </section>
  )
}
