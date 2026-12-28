import { useRef } from 'react'
import { List, X } from '@phosphor-icons/react'
import { Logo } from './Logo'
import { useScrolled } from '../lib/motion'
import { nav } from '../data/content'

export function Header() {
  const menu = useRef<HTMLDialogElement>(null)
  const scrolled = useScrolled()
  const close = () => menu.current?.close()

  return (
    <header className={`nav-bar ${scrolled ? 'is-scrolled' : ''}`}>
      <nav className="nav container" aria-label="Main navigation">
        <Logo />
        <div className="nav-links">
          {nav.map(([label, href]) => <a href={href} key={href}>{label}</a>)}
        </div>
        <a className="button primary nav-cta" href="/dashboard">Create account</a>
        <button className="icon-button menu-button" type="button" onClick={() => menu.current?.showModal()} aria-label="Open menu" aria-haspopup="dialog"><List /></button>
      </nav>
      <dialog className="menu" ref={menu} aria-label="Menu">
        <div className="menu-top"><Logo onClick={close} /><button className="icon-button" type="button" onClick={close} aria-label="Close menu"><X /></button></div>
        <nav aria-label="Menu">
          {nav.map(([label, href]) => <a href={href} onClick={close} key={href}>{label}</a>)}
        </nav>
        <div className="menu-actions">
          <a className="button primary" href="/dashboard" onClick={close}>Create account</a>
          <a className="button secondary" href="/#pricing" onClick={close}>See pricing</a>
        </div>
      </dialog>
    </header>
  )
}
