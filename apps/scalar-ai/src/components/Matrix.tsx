import { useState } from 'react'
import { answer, platforms, questions, status, type Period } from '../data/visibility'
import { AnswerDialog, PlatformName, StatusChip, statusLabel, type Open } from './Answer'

export function Matrix({ period = 'this' }: { period?: Period }) {
  const [open, setOpen] = useState<Open | null>(null)
  return (
    <div className="matrix">
      <table>
        <thead>
          <tr>
            <th scope="col">Question</th>
            {platforms.map((p) => <th scope="col" key={p.id}><PlatformName id={p.id} /></th>)}
          </tr>
        </thead>
        <tbody>
          {questions.map((question, q) => (
            <tr key={question.text}>
              <th scope="row">{question.text}</th>
              {platforms.map((p) => {
                const value = status(answer(q, p.id, period))
                return (
                  <td key={p.id}>
                    <button type="button" onClick={() => setOpen({ q, platform: p.id, period })} aria-label={`${p.name}: ${statusLabel[value]}. Read the answer to “${question.text}”`}>
                      <StatusChip value={value} />
                    </button>
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="matrix-legend" aria-hidden="true">
        <StatusChip value="cited" /><StatusChip value="mentioned" /><StatusChip value="missing" />
      </div>
      {open && <AnswerDialog open={open} onClose={() => setOpen(null)} />}
    </div>
  )
}
