import { useState } from 'react'
import { CaretDown } from '@phosphor-icons/react'
import { answer, brand, platforms, questions, status, verdict, visibility, type Platform } from '../data/visibility'
import { AnswerBody, PlatformName, Sources, StatusChip } from './Answer'
import { Delta, Score } from './Score'

export function Simulator() {
  const [q, setQ] = useState(0)
  const [platform, setPlatform] = useState<Platform>('chatgpt')

  const picks = answer(q, platform)
  const now = visibility('this', platform)
  const name = platforms.find((p) => p.id === platform)!.name

  return (
    <div className="sim glass">
      <div className="sim-questions" role="group" aria-label="Pick a question">
        <p>Pick a question</p>
        {questions.map((item, i) => (
          <button type="button" aria-pressed={i === q} onClick={() => setQ(i)} key={item.text}>{item.text}</button>
        ))}
      </div>

      <div className="sim-chat">
        <div className="sim-tabs" role="group" aria-label="AI platform">
          {platforms.map((p) => (
            <button type="button" aria-pressed={p.id === platform} onClick={() => setPlatform(p.id)} key={p.id}><PlatformName id={p.id} /></button>
          ))}
        </div>
        {/* A native select under a styled face, so long questions can wrap on phones. */}
        <label className="sim-select">
          <span aria-hidden="true">{questions[q].text}</span><CaretDown aria-hidden="true" />
          <select aria-label="Pick a question" value={q} onChange={(e) => setQ(Number(e.target.value))}>
            {questions.map((item, i) => <option value={i} key={item.text}>{item.text}</option>)}
          </select>
        </label>
        <div className="sim-answer" key={`${q}-${platform}`}>
          <p className="sim-bubble">{questions[q].text}</p>
          <AnswerBody intro={questions[q].intro} picks={picks} />
        </div>
        <div className="sim-result">
          <div aria-live="polite">
            <StatusChip value={status(picks)} />
            <p className="sim-verdict">{verdict(picks)}</p>
          </div>
          <div className="sim-mini">
            <p>{now.named} of {now.total} questions mention {brand}</p>
            <Score value={now.score} />
          </div>
        </div>
      </div>

      <div className="sim-panel">
        <h2>Visibility on {name}</h2>
        <Score value={now.score} />
        <Delta points={now.score - visibility('last', platform).score} />
        <p className="sim-count">{now.named} of {now.total} questions mention {brand}</p>
        <hr />
        <h2>Sources in this answer</h2>
        <Sources picks={picks} />
        <small>Sample data</small>
      </div>
    </div>
  )
}
