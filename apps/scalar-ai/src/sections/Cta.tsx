import type { FormEvent } from 'react'
import { useNavigate } from '@tanstack/react-router'

export function Cta() {
  const navigate = useNavigate()
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const brand = String(new FormData(e.currentTarget).get('brand')).trim()
    navigate({ to: '/dashboard', search: { brand: brand || undefined } })
  }
  return (
    <section className="cta" id="cta">
      <div className="container">
        <div className="cta-panel" data-reveal>
          <img src="/images/cta.webp" alt="" loading="lazy" />
          <h2>What does AI say <br />about <mark>your brand?</mark></h2>
          <form action="/dashboard" onSubmit={submit}>
            <input name="brand" aria-label="Brand name" placeholder="Your brand name" autoComplete="organization" required maxLength={60} />
            <button type="submit">Check for free</button>
          </form>
          <p>Join 4,000+ startups. 30-day free trial, onboarding included.</p>
        </div>
      </div>
    </section>
  )
}
