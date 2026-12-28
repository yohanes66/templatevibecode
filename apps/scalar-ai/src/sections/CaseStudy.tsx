import { TrendChart } from '../components/TrendChart'
import { delay } from '../lib/motion'

export function CaseStudy() {
  return (
    <section className="case-study" id="case-study">
      <img className="case-bg" src="/images/case.webp" alt="" loading="lazy" />
      <div className="container">
        <div className="case-copy" data-reveal>
          <h2>How Soapify went from 33 to 60 in six weeks</h2>
          <p>They rewrote one product page, corrected two outdated sources, and checked the same five questions every week.</p>
          <a className="button secondary" href="/case-study">Read the case study</a>
        </div>
        <div className="chart-card glass" data-reveal style={delay(0.1)}>
          <header><h3>Visibility score, last six weeks</h3><small>Sample data</small></header>
          <TrendChart />
        </div>
      </div>
    </section>
  )
}
