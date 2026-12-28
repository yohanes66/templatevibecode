import { Simulator } from '../components/Simulator'

export function Hero() {
  return (
    <section className="hero">
      <picture>
        <source media="(max-width: 700px)" srcSet="/images/hero-mobile.webp" />
        <img className="hero-bg" src="/images/hero-1440.webp" srcSet="/images/hero-1440.webp 1440w, /images/hero.webp 2880w" sizes="100vw" alt="" fetchPriority="high" />
      </picture>
      <div className="container">
        <div className="hero-copy">
          <h1>When people ask AI, <br />does it mention <mark>your brand?</mark></h1>
          <div>
            <p>Scalar.ai tracks what ChatGPT, Gemini and Claude say about you, shows the sources behind it, and tells you what to fix.</p>
            <div className="hero-actions">
              <a className="button primary" href="/dashboard">Get started</a>
              <a className="button secondary" href="#pricing">See pricing</a>
            </div>
          </div>
        </div>
        <Simulator />
      </div>
    </section>
  )
}
