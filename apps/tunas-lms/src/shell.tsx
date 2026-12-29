import {Link,Outlet,useRouterState} from '@tanstack/react-router'
import {House,Map,Target,Trophy,UserRound,Star,Sparkles,Flame,BookOpen,Sun,Moon,ChevronRight} from 'lucide-react'
import {Art,Brand} from './ui'
import {useTunas,xpTotal,starTotal,activeDays} from './store'
const nav=[
 {path:'/',title:'Beranda',icon:House},
 {path:'/learn/$subjectId',title:'Peta',icon:Map},
 {path:'/missions',title:'Misi',icon:Target},
 {path:'/collection',title:'Koleksi',icon:Trophy},
 {path:'/profile',title:'Profil',icon:UserRound},
] as const
export function Shell(){
 const {state,update}=useTunas(),path=useRouterState({select:s=>s.location.pathname})
 if(path==='/lesson'||path.startsWith('/lesson/'))return <Outlet/>
 const current=nav.find(n=>n.path==='/learn/$subjectId'?(path==='/learn'||path.startsWith('/learn/')):path===n.path)
 const links=(mobile=false)=>nav.map(n=>{const active=n===current,cls=`nav-link ${active?'nav-selected':''}`,body=<><n.icon size={22} strokeWidth={2.2}/><span>{n.title}</span>{!mobile&&active&&<ChevronRight className="nav-arrow" size={17}/>}</>;return n.path==='/learn/$subjectId'?<Link key={n.path} to="/learn/$subjectId" params={{subjectId:'math'}} className={cls} aria-current={active?'page':undefined}>{body}</Link>:<Link key={n.path} to={n.path} className={cls} aria-current={active?'page':undefined}>{body}</Link>})
 return <div className="app-shell">
  <aside className="sidebar"><Link to="/" aria-label="Tunas beranda"><Brand/></Link><div className="sidebar-label">PETUALANGANMU</div><nav aria-label="Navigasi utama">{links()}</nav><div className="sidebar-footer"><span className="status-dot"/> Mode demo · data di perangkat</div></aside>
  <div className="workspace"><header className="topbar"><Link className="mobile-brand" to="/" aria-label="Tunas beranda"><Brand/></Link><div className="crumb"><span>Ruang belajar</span><ChevronRight size={15}/><b>{current?.title??'Tunas'}</b></div><div className="top-tools"><div className="stat-chip" aria-label={`${xpTotal(state)} XP`}><span className="stat-icon xp"><Sparkles size={18}/></span><b>{xpTotal(state)}</b><small>XP</small></div><div className="stat-chip" aria-label={`${starTotal(state)} bintang`}><Star className="gold-icon" size={20} fill="currentColor"/><b>{starTotal(state)}</b></div><button className="theme-button icon-btn" aria-label={state.dark?'Aktifkan tema terang':'Aktifkan tema gelap'} onClick={()=>update({dark:!state.dark})}>{state.dark?<Sun size={20}/>:<Moon size={20}/>}</button><Link to="/profile" className="avatar" aria-label="Buka profil">{state.name.trim().slice(0,1).toUpperCase()||'N'}</Link></div></header>
   <main className="page" key={path}><Outlet/></main>
  </div><nav className="bottom-nav" aria-label="Navigasi utama mobile">{links(true)}</nav>
 </div>
}
