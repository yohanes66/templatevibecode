/// <reference types="vite/client" />
import { createContext, useContext, useEffect, useRef, useState, type ComponentProps, type CSSProperties, type ReactNode } from 'react'
import { X } from 'lucide-react'
import { ToastStack, type Toast } from './parts/toast-stack'

const files = import.meta.glob('./assets/*.webp', {eager: true, query: '?url', import: 'default'}) as Record<string, string>
export const art = (name: string) => files[`./assets/${name}.webp`]
export const Art = ({name, className = '', alt = ''}: {name: string; className?: string; alt?: string}) => <img className={`art ${className}`} src={art(name)} alt={alt} draggable={false} />

export const Brand = () => (
  <svg className="brand" viewBox="0 0 137 44" role="img" aria-label="Tunas">
    <g fill="none" stroke="currentColor" strokeWidth="6.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M13 7v20q0 9 9 9h3" /><path d="M6 16h24" stroke="var(--amber)" /><path d="M36 16v13q0 7 7 7t8-8V16" /><path d="M62 36V16m0 10q0-10 9-10 8 0 8 10v10" />
      <path d="M101 36V16m0 10q0-10-8-10t-8 10 8 10 8-10" /><path d="M125 18q-5-4-11-1-4 3 0 6l8 4q6 4 0 8-6 4-12-1" />
    </g>
    <path d="m132 28 4 5-4 5-4-5Z" fill="var(--amber)" />
  </svg>
)

export const Star = ({on = true}: {on?: boolean}) => <svg className="star" data-on={on || undefined} viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5L2.6 9.4l6.5-.9z" /></svg>
export const Stars = ({count}: {count: number}) => <span className="stars" role="img" aria-label={`${count} dari 3 bintang`}>{[1, 2, 3].map((n) => <Star key={n} on={n <= count} />)}</span>

export const Button = ({tone = 'main', className = '', ...rest}: ComponentProps<'button'> & {tone?: 'main' | 'plain' | 'right' | 'retry'}) => <button type="button" {...rest} className={`button ${className}`} data-tone={tone} />

/* ---- Party ---- */
/** `burst` flies up once, without it the pieces rain down. */
const dice = (i: number, k: number) => { const n = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return n - Math.floor(n) }
export const Confetti = ({burst = false, count = 30}: {burst?: boolean; count?: number}) => <div className="confetti" data-burst={burst || undefined} aria-hidden="true">{Array.from({length: count}, (_, i) => <i key={i} style={{'--x': `${dice(i, 1) * 100}%`, '--drift': `${dice(i, 2) * 90 - 45}px`, '--up': `${110 + dice(i, 3) * 230}px`, '--late': `${dice(i, 4) * (burst ? 200 : 2400)}ms`} as CSSProperties} />)}</div>
export const Bunting = () => <svg className="bunting" viewBox="0 0 600 54" aria-hidden="true"><path d="M0 4Q150 34 300 20T600 4" />{Array.from({length: 13}, (_, i) => { const x = 24 + i * 46, y = 6 + 17 * Math.sin((x / 600) * Math.PI); return <path key={i} d={`M${x - 15} ${y}h30l-15 28z`} /> })}</svg>

/* ---- Pages & Parts ---- */
export const gallery = 'https://pagesandparts.web.id'
/** Every component of Pages & Parts in this app, and where it is. */
export const parts = [
  ['setup-list', 'Setup checklist', 'Misi hari ini'],
  ['level-bar', 'Level up', 'Level, juga di layar hasil'],
  ['swipe-deck', 'Swipe deck', 'Soal benar atau salah'],
  ['elastic-slider', 'Elastic slider', 'Soal geser ke jawaban'],
  ['reorder-list', 'Reorder list', 'Soal mengurutkan'],
  ['combo-counter', 'Combo counter', 'Jawaban benar beruntun'],
  ['festive-button', 'Festive button', 'Mulai dan lanjut'],
  ['loot-chest', 'Loot chest', 'Peti di akhir setiap dunia'],
  ['reward-track', 'Reward track', 'Hadiah bintang'],
  ['inventory-grid', 'Inventory', 'Ransel Piko'],
  ['rolling-number', 'Rolling number', 'Hari beruntun di layar hasil'],
  ['toast-stack', 'Toast stack', 'Misi yang selesai'],
  ['activity-heatmap', 'Activity heatmap', 'Kalender belajar di profil'],
  ['theme-switch', 'Theme switch', 'Terang atau gelap'],
  ['hold-to-confirm', 'Hold to confirm', 'Mulai dari awal'],
  ['copy-button', 'Copy button', 'Daftar ini'],
] as const
/** Marks a component of the gallery. With the labels on it shows its name and links to its page. */
export const Part = ({slug, className = '', children}: {slug: (typeof parts)[number][0]; className?: string; children: ReactNode}) => (
  <div className={`part ${className}`}>
    {children}
    <a className="part-tag" href={`${gallery}/components/${slug}`} target="_blank" rel="noreferrer">{parts.find(([s]) => s === slug)![1]}</a>
  </div>
)

export function Dialog({title, onClose, children, className = ''}: {title: string; onClose: () => void; children: ReactNode; className?: string}) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => { ref.current!.showModal() }, [])
  return (
    <dialog ref={ref} className={`dialog ${className}`} aria-label={title} onClose={onClose} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div>
        <button type="button" className="round" aria-label="Tutup" onClick={onClose}><X /></button>
        {children}
      </div>
    </dialog>
  )
}

const Toasts = createContext<(t: Omit<Toast, 'id'>) => void>(() => {})
export const useToast = () => useContext(Toasts)
export function ToastProvider({children}: {children: ReactNode}) {
  const [list, setList] = useState<Toast[]>([])
  const id = useRef(0)
  const drop = (gone: number) => setList((l) => l.filter((t) => t.id !== gone))
  const add = (t: Omit<Toast, 'id'>) => {
    const mine = ++id.current
    setList((l) => [...l.slice(-2), {...t, id: mine}])
    setTimeout(() => drop(mine), 6000)
  }
  return <Toasts.Provider value={add}>{children}<div className="toast-place" data-empty={!list.length || undefined}><Part slug="toast-stack"><ToastStack toasts={list} onDismiss={drop} /></Part></div></Toasts.Provider>
}
