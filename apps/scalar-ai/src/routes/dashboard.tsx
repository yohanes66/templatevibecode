import { useState } from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
import { CaretDown } from '@phosphor-icons/react'
import { AnswerDialog, PlatformName, type Open } from '../components/Answer'
import { CitationTrace } from '../components/CitationTrace'
import { Logo } from '../components/Logo'
import { Matrix } from '../components/Matrix'
import { Delta, Score, signed } from '../components/Score'
import { ShareOfVoice } from '../components/ShareOfVoice'
import { TrendChart } from '../components/TrendChart'
import { brand, changes, fixes, platforms, questions, rival, trend, visibility, type Period } from '../data/visibility'

const views = ['overview', 'questions', 'sources', 'competitors', 'settings'] as const
type View = (typeof views)[number]
const title = (v: string) => v[0].toUpperCase() + v.slice(1)

export const Route = createFileRoute('/dashboard')({
  component: Dashboard,
  head: () => ({ meta: [{ title: 'Dashboard, Scalar.ai' }] }),
  validateSearch: (search: Record<string, unknown>): { view?: View; brand?: string } => ({
    view: views.find((v) => v === search.view),
    brand: search.brand ? String(search.brand).slice(0, 60) : undefined,
  }),
})

function Dashboard() {
  const { view = 'overview', brand: asked } = Route.useSearch()
  const [period, setPeriod] = useState<Period>('this')
  const [open, setOpen] = useState<Open | null>(null)
  const { named, total, score } = visibility(period)
  // Last week is the fifth point of the trend, so its own change is measured against the fourth.
  const previous = period === 'this' ? visibility('last').score : trend[brand].at(-3)!

  return (
    <div className="dash">
      <aside>
        <Logo />
        <nav aria-label="Dashboard">
          {views.map((v) => (
            <Link to="/dashboard" search={{ view: v === 'overview' ? undefined : v, brand: asked }} className={v === view ? 'is-on' : ''} aria-current={v === view ? 'page' : undefined} key={v}>{title(v)}</Link>
          ))}
        </nav>
      </aside>
      <main>
        {asked && <p className="dash-note">This is sample data for {brand}. Connect your own data to check “{asked}”.</p>}
        <header>
          <div>
            <h1>{view === 'overview' ? brand : title(view)}</h1>
            <p>Antibacterial soap, {questions.length} questions on {platforms.length} platforms</p>
          </div>
          {view !== 'settings' && view !== 'sources' && (
            <label className="period">
              <select aria-label="Period" value={period} onChange={(e) => setPeriod(e.target.value as Period)}>
                <option value="this">This week</option>
                <option value="last">Last week</option>
              </select>
              <CaretDown aria-hidden="true" />
            </label>
          )}
        </header>

        {view === 'overview' && (
          <>
            <div className="dash-row dash-top">
              <section className="card dash-score">
                <h2>Visibility score</h2>
                <Score value={score} />
                <Delta points={score - previous} since={period === 'this' ? undefined : 'the week before'} />
                <p className="sim-count">{named} of {total} answers mention {brand}</p>
                <hr />
                <h2>What changed</h2>
                <ul>
                  {changes[period].map((c) => <li key={c.text}><b className={c.points > 0 ? 'is-up' : 'is-down'}>{signed(c.points)}</b>{c.text}</li>)}
                </ul>
              </section>
              <section className="card chart-card">
                <header><h2>{brand} and {rival}, last six weeks</h2><small>Sample data</small></header>
                <TrendChart />
              </section>
            </div>
            <div className="dash-row dash-bottom">
              <Matrix period={period} />
              <section className="card dash-fixes">
                <h2>Fix this week</h2>
                <ul>
                  {fixes.map((fix) => (
                    <li key={fix.q}><button type="button" onClick={() => setOpen(fix)}><b>{questions[fix.q].text}</b>{fix.text}</button></li>
                  ))}
                </ul>
              </section>
            </div>
          </>
        )}
        {view === 'questions' && <Matrix period={period} />}
        {view === 'sources' && <section className="card dash-pad"><CitationTrace /></section>}
        {view === 'competitors' && <section className="card dash-pad"><ShareOfVoice period={period} /></section>}
        {view === 'settings' && (
          <section className="card dash-pad">
            <dl>
              <div><dt>Brand</dt><dd>{brand}</dd></div>
              <div><dt>Platforms</dt><dd>{platforms.map((p) => <PlatformName id={p.id} key={p.id} />)}</dd></div>
              <div><dt>Questions</dt><dd><ul>{questions.map((q) => <li key={q.text}>{q.text}</li>)}</ul></dd></div>
            </dl>
          </section>
        )}
        {open && <AnswerDialog open={open} onClose={() => setOpen(null)} />}
      </main>
    </div>
  )
}
