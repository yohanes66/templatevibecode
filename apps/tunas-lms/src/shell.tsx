import type { CSSProperties } from 'react'
import { Link, Outlet, useNavigate, useRouterState } from '@tanstack/react-router'
import { Art, Brand, Part, Star, art } from './ui'
import { missions, missionsDone, missionXp, nextLesson, perLevel, starTotal, streak, useTunas } from './store'
import { LevelBar } from './parts/level-bar'
import { SetupList } from './parts/setup-list'

const nav = [['/', 'Belajar', 'compass'], ['/hadiah', 'Hadiah', 'chest'], ['/profil', 'Profil', 'piko-wave']] as const

export function Shell() {
  const path = useRouterState({select: (s) => s.location.pathname})
  const {state} = useTunas(), go = useNavigate(), done = missionsDone(state), next = nextLesson(state)
  if (path.startsWith('/level/')) return <Outlet />
  return (
    <div className="shell" data-page={path} style={{'--pattern-tunas': `url("${art('pattern-tunas')}")`} as CSSProperties}>
      <div className="side">
        <Link to="/" aria-label="Tunas, ke halaman belajar"><Brand /></Link>
        <nav aria-label="Menu utama">{nav.map(([to, label, icon]) => <Link key={to} to={to} activeOptions={{exact: true}}><Art name={icon} />{label}</Link>)}</nav>
        <Link className="made" to="/komponen">Dibuat dengan Pages & Parts</Link>
      </div>
      <header className="top">
        <div>
          <h1>{path === '/hadiah' ? 'Hadiah' : path === '/profil' ? 'Profil' : path === '/komponen' ? 'Dibuat dengan Pages & Parts' : `Halo, ${state.name}!`}</h1>
          {path === '/' && <p>{next ? `Lanjut ke ${next.title}` : 'Semua level sudah selesai. Hebat!'}</p>}
        </div>
        <ul className="stats">
          <li><Art name="flame" /><b>{streak(state)}</b><span>hari beruntun</span></li>
          <li><Star /><b>{starTotal(state)}</b><span>bintang</span></li>
        </ul>
        <Link to="/profil" className="avatar" aria-label={`Profil ${state.name}`}><Art name="piko-wave" /></Link>
      </header>
      <main key={path}><Outlet /></main>
      <aside className="rail">
        <Part slug="level-bar"><LevelBar xp={state.xp} perLevel={perLevel} /></Part>
        <Part slug="setup-list">
          <SetupList key={done.length} title="Misi hari ini" done={done}
            steps={missions.map((m) => ({id: m.id, title: m.title, text: `${Math.min(m.count(state), m.goal)} dari ${m.goal}. Hadiahnya ${missionXp} XP.`, action: 'Mulai belajar'}))}
            onAction={() => next ? go({to: '/level/$id', params: {id: next.id}}) : go({to: '/'})} />
        </Part>
      </aside>
    </div>
  )
}
