import { createFileRoute } from '@tanstack/react-router'
import { Header } from '../components/Header'
import { Matrix } from '../components/Matrix'
import { TrendChart } from '../components/TrendChart'
import { Footer } from '../sections/Footer'

export const Route = createFileRoute('/case-study')({
  component: CaseStudyPage,
  head: () => ({ meta: [{ title: 'How Soapify went from 33 to 60, Scalar.ai' }] }),
})

const steps = [
  ['Weeks 1 and 2', 'Find out what AI says', 'Soapify picked five questions its customers ask, then checked them on ChatGPT, Gemini and Claude. One in three answers named the brand. PureGuard was in four out of five.'],
  ['Week 3', 'Rewrite one page', 'The product page never stated its pH or its ingredients. Both went in the first paragraph, in plain words that an assistant can quote.'],
  ['Weeks 4 to 6', 'Correct the sources', 'Two older articles still described a scented version that is no longer sold. Both publishers updated them, and Gemini started naming Soapify for sensitive skin.'],
]

function CaseStudyPage() {
  return (
    <main className="story" id="top">
      <Header />
      <section className="story-hero">
        <img className="case-bg" src="/images/case.webp" alt="" />
        <div className="container">
          <h1>How Soapify went from 33 to 60 in six weeks</h1>
          <p>They rewrote one product page, corrected two outdated sources, and checked the same five questions every week.</p>
          <div className="chart-card glass">
            <header><h2>Visibility score, last six weeks</h2><small>Sample data</small></header>
            <TrendChart />
          </div>
        </div>
      </section>
      <section className="container story-steps">
        {steps.map(([when, title, text]) => (
          <article key={title}><p>{when}</p><h2>{title}</h2><p>{text}</p></article>
        ))}
      </section>
      <section className="container story-now">
        <h2>Where Soapify shows up today</h2>
        <p>Nine of fifteen answers name the brand. Nobody mentions it for eczema yet, so that page is next.</p>
        <Matrix />
        <a className="button primary" href="/dashboard">Open the dashboard</a>
      </section>
      <Footer />
    </main>
  )
}
