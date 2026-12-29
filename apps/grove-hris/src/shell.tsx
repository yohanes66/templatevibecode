import {useEffect,useMemo,useState} from 'react'
import {Link,Outlet,useRouterState,useNavigate} from '@tanstack/react-router'
import {LayoutDashboard,UsersRound,CalendarDays,Clock3,WalletCards,FileText,Settings,Search,Bell,ChevronDown,ChevronRight,PanelLeftClose,Menu,Sprout,Sun,Moon,Command,ArrowUpRight,Check} from 'lucide-react'
import {Avatar,Dialog,SearchInput} from './ui'
import {useStore} from './store'
import {initials} from './data'
export const nav=[
 {to:'/',label:'Overview',icon:LayoutDashboard,group:'Workspace'},
 {to:'/people',label:'People',icon:UsersRound,group:'Workspace'},
 {to:'/time-off',label:'Time off',icon:CalendarDays,group:'Workspace'},
 {to:'/attendance',label:'Attendance',icon:Clock3,group:'Workspace'},
 {to:'/payroll',label:'Payroll',icon:WalletCards,group:'Management'},
 {to:'/documents',label:'Documents',icon:FileText,group:'Management'},
 {to:'/settings',label:'Settings',icon:Settings,group:'Management'},
] as const
export function Shell(){
 const {settings,setSettings,employees,leaves,payroll,setFocused,toast,setTimeOffView}=useStore(),path=useRouterState({select:s=>s.location.pathname}),navigate=useNavigate()
 const [mobile,setMobile]=useState(false),[search,setSearch]=useState(false),[query,setQuery]=useState(''),[seen,setSeen]=useState(false),[popover,setPopover]=useState<'notifications'|'profile'|null>(null)
 const current=nav.find(n=>n.to===path)??nav[0],pending=leaves.filter(l=>l.status==='Pending'),notificationLeaves=settings.notifications?pending:[],payReminder=settings.reminders?payroll.find(r=>r.status==='Draft'):undefined
 useEffect(()=>{setMobile(false);setPopover(null)},[path])
 useEffect(()=>{const close=(e:PointerEvent)=>{if(e.target instanceof Element&&!e.target.closest('.popover-anchor'))setPopover(null)};document.addEventListener('pointerdown',close);return()=>document.removeEventListener('pointerdown',close)},[])
 useEffect(()=>{const key=(e:KeyboardEvent)=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();setSearch(s=>!s)}if(e.key==='Escape')setPopover(null)};window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key)},[])
 const found=useMemo(()=>{const q=query.trim().toLowerCase();return {pages:nav.filter(n=>n.label.toLowerCase().includes(q)),people:q?employees.filter(e=>e.status!=='Archived'&&(e.name+' '+e.role+' '+e.department).toLowerCase().includes(q)).slice(0,5):[]}},[query,employees])
 const closeSearch=()=>{setSearch(false);setQuery('')}
 return <div className="app-shell">
  {mobile&&<button className="mobile-scrim" aria-label="Close navigation" onClick={()=>setMobile(false)}/>}
  <aside className={`sidebar ${mobile?'sidebar-open':''}`} aria-label="Workspace navigation">
   <Link to="/" className="brand" onClick={()=>setMobile(false)}><span className="brand-mark"><svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true"><path fill="currentColor" d="M4 7.5 16 1l12 6.5v5.7l-12-6.6-6.5 3.6v11.6l6.5 3.6 6.5-3.6v-3.5H16v-5h12v11.2L16 31 4 24.5Z"/></svg></span><span>Grove<small>People workspace</small></span></Link>
   <Link to="/settings" className="workspace-switch"><span className="workspace-avatar">{initials(settings.company)}</span><span><strong>{settings.company}</strong><small>HR workspace</small></span><ChevronDown size={15}/></Link>
   <nav className="sidebar-nav" aria-label="Main">
    {['Workspace','Management'].map(group=><div className="nav-group" key={group}><span className="nav-label">{group}</span>{nav.filter(n=>n.group===group).map(n=><Link key={n.to} to={n.to} className={`nav-item ${path===n.to?'active':''}`} onClick={()=>{setMobile(false);if(n.to==='/time-off')setTimeOffView('requests')}} aria-current={path===n.to?'page':undefined}><n.icon size={19} strokeWidth={1.8}/><span>{n.label}</span>{n.to==='/time-off'&&pending.length>0&&<span className="nav-count" aria-hidden="true">{pending.length}</span>}</Link>)}</div>)}
   </nav>
   <div className="sidebar-bottom"><div className="workspace-note"><span className="workspace-note-dot"/><div><strong>Demo workspace</strong><small>Data stored on this device</small></div></div><button className="sidebar-close mobile-only" onClick={()=>setMobile(false)}><PanelLeftClose size={18}/>Close menu</button></div>
  </aside>
  <div className="app-main">
   <header className="topbar"><div className="topbar-left"><button className="icon-button mobile-only nav-trigger" aria-label="Open navigation" onClick={()=>setMobile(true)}><Menu size={21}/></button><div className="breadcrumbs"><span>Workspace</span><ChevronRight size={15}/><b>{current.label}</b></div></div>
    <div className="topbar-right"><button className="global-search" onClick={()=>setSearch(true)} aria-label="Search workspace"><Search size={18}/><span>Search anything...</span><kbd><Command size={12}/> K</kbd></button>
    <div className="popover-anchor"><button className="icon-button bell-button" aria-label="Notifications" aria-expanded={popover==='notifications'} onClick={()=>setPopover(p=>p==='notifications'?null:'notifications')}><Bell size={20}/>{!seen&&(notificationLeaves.length>0||payReminder)&&<i/>}</button>
     {popover==='notifications'&&<div className="popover notification-popover"><div className="popover-title"><b>Notifications</b><button className="text-button" onClick={()=>{setSeen(true);toast('Notifications marked as read')}}>Mark read</button></div>{notificationLeaves.map(l=><Link key={l.id} to="/time-off" className="notification-row" onClick={()=>{setSeen(true);setPopover(null);setTimeOffView("requests")}}><span className="notification-dot"/><div><b>{employees.find(e=>e.id===l.employee)?.name??'Employee'}</b><small>{l.kind} · Awaiting approval</small></div><ChevronRight size={15}/></Link>)}{payReminder&&<Link to="/payroll" className="notification-row" onClick={()=>{setSeen(true);setPopover(null)}}><span className="notification-dot"/><div><b>{payReminder.period} payroll</b><small>Draft pay run awaiting review</small></div><ChevronRight size={15}/></Link>}{!notificationLeaves.length&&!payReminder&&<p className="notification-empty">You’re all caught up.</p>}<Link to="/time-off" className="popover-bottom" onClick={()=>{setPopover(null);setTimeOffView("requests")}}>Open time off <ArrowUpRight size={14}/></Link></div>}
    </div>
    <div className="popover-anchor"><button className="profile-button" aria-label="Account menu" aria-expanded={popover==='profile'} onClick={()=>setPopover(p=>p==='profile'?null:'profile')}><Avatar name={settings.name} color={0} size={34}/><span><strong>{settings.name}</strong><small>Admin</small></span><ChevronDown size={15}/></button>
     {popover==='profile'&&<div className="popover profile-popover"><div className="popover-title"><b>{settings.name}</b></div><Link to="/settings" onClick={()=>setPopover(null)}><Settings size={16}/>Account settings</Link><button onClick={()=>{setSettings(s=>({...s,dark:!s.dark}));setPopover(null)}}>{settings.dark?<Sun size={16}/>:<Moon size={16}/>} {settings.dark?'Light theme':'Dark theme'}</button></div>}
    </div></div>
   </header>
   <main className="page-content" key={path}><Outlet/></main>
  </div>
  {search&&<Dialog title="Search workspace" description="Jump to a page or find a colleague." onClose={closeSearch}><div className="dialog-body command-dialog"><SearchInput value={query} onChange={setQuery} placeholder="Search pages and people"/>{found.pages.length>0&&<div><span className="command-label">Pages</span>{found.pages.map(n=><button key={n.to} onClick={()=>{void navigate({to:n.to});closeSearch()}}><n.icon size={18}/>{n.label}<ArrowUpRight size={15}/></button>)}</div>}{found.people.length>0&&<div><span className="command-label">People</span>{found.people.map(e=><button key={e.id} onClick={()=>{setFocused(e.id);void navigate({to:'/people'});closeSearch()}}><Avatar name={e.name} color={e.color} size={28}/>{e.name}<ArrowUpRight size={15}/></button>)}</div>}{!found.pages.length&&!found.people.length&&<p className="muted">No results found.</p>}</div></Dialog>}
 </div>
}
