import {useState} from 'react'
import {Link} from '@tanstack/react-router'
import {UsersRound,UserRoundCheck,CalendarDays,Clock3,ArrowUpRight,Check,X,Calendar,ArrowRight,Building2,ChevronLeft,ChevronRight} from 'lucide-react'
import {useStore} from './store'
import {attendanceFor,dateLabel,departments,departmentColors,today,type Leave} from './data'
import {PageHeading,Metric,SectionCard,Select,Avatar,Badge,Button,Person,Empty} from './ui'

const TAU=2*Math.PI
const ringPoint=(radius:number,angle:number)=>`${(64+radius*Math.cos(angle)).toFixed(4)} ${(64+radius*Math.sin(angle)).toFixed(4)}`
// Rounded annular sectors, not overlapping capsule strokes. The inner and
// outer arcs use the same angle, so the seams stay radial at any CSS size.
function attendanceSector(start:number,sweep:number){
 const outer=58,inner=43
 const gap=Math.min(0.027,sweep*0.09)
 const a=start+gap,b=start+sweep-gap
 const corner=Math.min(2.2,(b-a)*inner/5)
 const od=corner/outer,id=corner/inner
 const outerLarge=b-a-2*od>Math.PI?1:0,innerLarge=b-a-2*id>Math.PI?1:0
 return `M ${ringPoint(outer,a+od)}
  A ${outer} ${outer} 0 ${outerLarge} 1 ${ringPoint(outer,b-od)}
  Q ${ringPoint(outer,b)} ${ringPoint(outer-corner,b)}
  L ${ringPoint(inner+corner,b)}
  Q ${ringPoint(inner,b)} ${ringPoint(inner,b-id)}
  A ${inner} ${inner} 0 ${innerLarge} 0 ${ringPoint(inner,a+id)}
  Q ${ringPoint(inner,a)} ${ringPoint(inner+corner,a)}
  L ${ringPoint(outer-corner,a)}
  Q ${ringPoint(outer,a)} ${ringPoint(outer,a+od)} Z`
}

export function Overview(){
 const {employees,leaves,attendance,settings,setLeaves,toast,setFocusedDept,setFocused,setTimeOffView}=useStore()
 const [period,setPeriod]=useState('6'),[calendarMonth,setCalendarMonth]=useState(new Date(today+'T00:00:00Z')),[selectedDay,setSelectedDay]=useState(today),[selectedBar,setSelectedBar]=useState<number|null>(null)
 const active=employees.filter(e=>e.status!=='Archived'),pending=leaves.filter(l=>l.status==='Pending')
 const times=active.map(e=>attendanceFor(e,today,attendance,leaves)),present=times.filter(x=>['Present','Remote','Late'].includes(x.status)).length,away=times.filter(x=>x.status==='On leave').length,absent=times.filter(x=>x.status==='Absent').length
 const remote=times.filter(x=>x.status==='Remote').length,late=times.filter(x=>x.status==='Late').length,onsite=present-remote-late
 const newHires=active.filter(e=>e.start.startsWith(today.slice(0,7))).length
 const months=Array.from({length:Number(period)},(_,i)=>{const d=new Date(Date.UTC(2026,11-Number(period)+i+1,1));const key=d.toISOString().slice(0,7);return {label:d.toLocaleString('en-US',{month:'short',timeZone:'UTC'}),value:active.filter(e=>e.start.slice(0,7)<=key).length}})
 const max=Math.max(20,...months.map(m=>m.value)),barIndex=selectedBar===null?months.length-1:Math.min(selectedBar,months.length-1)
 const percentage=active.length?Math.round(present/active.length*100):0
 const segments=[{n:onsite,color:'#5280bd'},{n:remote,color:'#73b79d'},{n:late,color:'#e4ae75'},{n:away+absent,color:'#c0b3dd'}]
 const total=segments.reduce((sum,s)=>sum+s.n,0)
 let cumulative=-Math.PI/2
 const ring=segments.filter(s=>s.n>0).map(segment=>{const sweep=total?segment.n/total*TAU:0;const start=cumulative;cumulative+=sweep;return {...segment,start,sweep}})
 const approve=(l:Leave,status:'Approved'|'Declined')=>{setLeaves(list=>list.map(x=>x.id===l.id?{...x,status}:x));toast(`Request ${status.toLowerCase()}`)}
 const first=settings.name.trim().split(' ')[0]||'there'
 const upcoming=leaves.filter(l=>l.status==='Approved'&&l.end>=today).sort((a,b)=>a.start.localeCompare(b.start))
 const monthStart=new Date(Date.UTC(calendarMonth.getUTCFullYear(),calendarMonth.getUTCMonth(),1))
 const calendarOffset=(monthStart.getUTCDay()+6)%7, calendarDays=new Date(Date.UTC(monthStart.getUTCFullYear(),monthStart.getUTCMonth()+1,0)).getUTCDate()
 const selectedLeaves=leaves.filter(l=>l.status==='Approved'&&l.start<=selectedDay&&l.end>=selectedDay)
 const changeMonth=(offset:number)=>{const next=new Date(Date.UTC(monthStart.getUTCFullYear(),monthStart.getUTCMonth()+offset,1));setCalendarMonth(next);setSelectedDay(next.toISOString().slice(0,10))}

 return <>
  <PageHeading title={`Good morning, ${first}!`} description="Here’s what’s happening with your people today." action={<><div className="date-chip"><Calendar size={16}/> 29 Dec 2026</div><Link to="/people" className="button button-primary">Manage people <ArrowRight size={16}/></Link></>}/>
  <div className="metric-grid overview-metrics">
   <Metric title="Total employees" value={active.length} icon={<UsersRound size={20}/>} trend={`+${newHires}`} detail="joined this month" featured tone="blue" miniBars={months.map(m=>m.value)}/>
   <Metric title="Present today" tone="green" value={present} icon={<UserRoundCheck size={20}/>} detail={`${percentage}% of your team`} meter={{count:present,total:active.length}}/>
   <Metric title="On leave" tone="amber" value={away} icon={<CalendarDays size={20}/>} detail="approved time off" miniBars={Array.from({length:5},(_,i)=>{const d=new Date(today+'T00:00:00Z');d.setUTCDate(d.getUTCDate()-4+i);const key=d.toISOString().slice(0,10);return leaves.filter(l=>l.status==='Approved'&&l.start<=key&&l.end>=key).length})}/>
   <Metric title="Pending requests" tone="violet" value={pending.length} icon={<Clock3 size={20}/>} detail="require your review" miniBars={Array.from({length:5},(_,i)=>{const d=new Date(today+'T00:00:00Z');d.setUTCDate(d.getUTCDate()+i);const key=d.toISOString().slice(0,10);return pending.filter(l=>l.start<=key&&l.end>=key).length})}/>
  </div>
  <div className="dashboard-charts">
   <SectionCard title="Team growth" subtitle="Employee headcount over time" action={<Select value={period} onChange={v=>{setPeriod(v);setSelectedBar(null)}} label="Growth period" options={[{value:'6',label:'Last 6 months'},{value:'3',label:'Last 3 months'},{value:'12',label:'Last 12 months'}]}/>}>
    <div className="growth-summary"><strong>{months[barIndex].value}</strong><span className="trend"><ArrowUpRight size={14}/> {newHires} new this month</span><span className="growth-month">{months[barIndex].label} · headcount</span></div>
    <div className="bar-chart" aria-label="Monthly employee headcount">
     <div className="chart-y">{[max,Math.round(max*.75),Math.round(max*.5),Math.round(max*.25),0].map((v,i)=><span key={i}>{v}</span>)}</div>
     <div className="chart-area"><div className="chart-lines">{[0,1,2,3,4].map(n=><i key={n}/>)}</div><div className="chart-bars">{months.map((m,i)=><div key={i} className="chart-column"><div className="chart-bar-wrap"><button type="button" className={`chart-bar ${i===barIndex?'chart-bar-current':''}`} style={{height:Math.max(2,m.value/max*100)+'%'}} aria-label={`${m.label}: ${m.value} employees`} aria-pressed={i===barIndex} onClick={()=>setSelectedBar(i)}>{i===barIndex&&<span className="chart-value">{m.value}</span>}<span className="chart-tooltip">{m.value} employees</span></button></div><span>{m.label}</span></div>)}</div></div>
    </div>
   </SectionCard>
   <SectionCard title="Attendance today" subtitle="Today’s team snapshot" action={<Link to="/attendance" className="text-button">View report <ArrowRight size={15}/></Link>}>
    <div className="attendance-chart"><div className="donut" role="img" aria-label={`${percentage}% attendance`}><svg viewBox="0 0 128 128" width="128" height="128" preserveAspectRatio="xMidYMid meet" aria-hidden="true">{ring.length<=1?<circle cx="64" cy="64" r="50.5" fill="none" stroke={ring[0]?.color??"var(--line)"} strokeWidth="15"/>:ring.map(s=><path key={s.color} d={attendanceSector(s.start,s.sweep)} fill={s.color}/>)}</svg><div><span>Attendance</span><strong>{percentage}%</strong></div></div><div className="donut-legend">{[['On site',onsite,'#5280bd'],['Remote',remote,'#73b79d'],['Late',late,'#e4ae75'],['Away',away+absent,'#c0b3dd']].map(([label,num,color])=><div key={String(label)}><span><i style={{background:String(color)}}/>{label}</span><strong>{num}</strong></div>)}</div></div>
    <div className="insight-strip"><UserRoundCheck size={17}/><span><b>{present} of {active.length}</b> employees checked in today.</span></div>
   </SectionCard>
  </div>
  <div className="dashboard-bottom">
   <SectionCard title="Pending time off" subtitle={`${pending.length} requests awaiting approval`} action={<Link to="/time-off" onClick={()=>setTimeOffView("requests")} className="button button-secondary button-small">View all <ArrowRight size={15}/></Link>}>
    {pending.length?<div className="table-scroll"><table className="data-table"><thead><tr><th>Employee</th><th>Type</th><th>Dates</th><th className="align-right">Actions</th></tr></thead><tbody>{pending.slice(0,4).map(l=><tr key={l.id}><td data-label="Employee"><Person employee={employees.find(e=>e.id===l.employee)}/></td><td data-label="Type">{l.kind}</td><td data-label="Dates" className="muted nowrap">{dateLabel(l.start,{day:'numeric',month:'short'})}{l.start===l.end?'':' – '+dateLabel(l.end,{day:'numeric',month:'short'})}</td><td data-label="Actions"><div className="cell-actions"><button className="icon-button positive" aria-label={`Approve ${l.id}`} onClick={()=>approve(l,'Approved')} title="Approve"><Check size={18}/></button><button className="icon-button negative" aria-label={`Decline ${l.id}`} onClick={()=>approve(l,'Declined')} title="Decline"><X size={17}/></button></div></td></tr>)}</tbody></table></div>:<Empty title="All caught up" text="There are no pending leave requests."/>}
   </SectionCard>
   <SectionCard title="Team calendar" subtitle="Approved time off" action={<Link to="/time-off" onClick={()=>setTimeOffView("calendar")} className="text-button">Calendar <ArrowRight size={14}/></Link>}>
    <div className="mini-calendar"><div className="mini-calendar-header"><button className="icon-button mini" aria-label="Previous overview month" onClick={()=>changeMonth(-1)}><ChevronLeft size={15}/></button><strong>{monthStart.toLocaleString('en-US',{month:'long',year:'numeric',timeZone:'UTC'})}</strong><button className="icon-button mini" aria-label="Next overview month" onClick={()=>changeMonth(1)}><ChevronRight size={15}/></button></div><div className="mini-calendar-grid">{['M','T','W','T','F','S','S'].map((d,i)=><span key={'weekday'+i}>{d}</span>)}{Array.from({length:calendarOffset},(_,i)=><span key={'empty'+i} className="mini-calendar-empty"/>)}{Array.from({length:calendarDays},(_,i)=>{const day=new Date(Date.UTC(monthStart.getUTCFullYear(),monthStart.getUTCMonth(),i+1)).toISOString().slice(0,10);const hasLeave=leaves.some(l=>l.status==='Approved'&&l.start<=day&&l.end>=day);return <button className={`mini-calendar-day ${selectedDay===day?'selected':''}`} key={day} aria-label={`${dateLabel(day,{day:'numeric',month:'long'})}${hasLeave?', approved time off':''}`} aria-pressed={selectedDay===day} onClick={()=>setSelectedDay(day)}>{i+1}{hasLeave&&<i/>}</button>})}</div><div className="mini-calendar-caption"><span>{dateLabel(selectedDay,{day:'numeric',month:'short'})}</span><b>{selectedLeaves.length} on leave</b></div></div>
   </SectionCard>
  </div>
  <div className="dashboard-foot">
   <SectionCard title="Recent hires" subtitle="New faces in your workspace" action={<Link to="/people" className="text-button">Directory <ArrowRight size={14}/></Link>} className="recent-hires-card"><div className="recent-hires">{active.filter(e=>e.start.startsWith(today.slice(0,7))).slice(0,4).map(e=><Link to="/people" key={e.id} onClick={()=>setFocused(e.id)} className="recent-hire"><Avatar name={e.name} color={e.color} size={46}/><b>{e.name.split(' ')[0]}</b><span>{e.department}</span></Link>)}</div></SectionCard>
  <SectionCard title="People by department" subtitle="Distribution across teams" action={<Link to="/people" className="text-button">People directory <ArrowRight size={15}/></Link>} className="department-card"><div className="department-grid">{departments.map((d,i)=>{const count=active.filter(e=>e.department===d).length;return <Link key={d} to="/people" onClick={()=>setFocusedDept(d)} className="department-entry"><span className="department-label"><i style={{background:departmentColors[i]}}/>{d}</span><b>{count}</b><div className="mini-track"><span style={{width:active.length?count/active.length*100+'%':'0',background:departmentColors[i]}}/></div></Link>})}</div></SectionCard>
   <SectionCard title="Upcoming time off" subtitle="Plan around your team" action={<Link to="/time-off" onClick={()=>setTimeOffView("requests")} className="text-button">View requests <ArrowRight size={14}/></Link>}>
    
<div className="upcoming-list">{upcoming.length?upcoming.slice(0,4).map(l=>{const e=employees.find(e=>e.id===l.employee);return <div className="upcoming-row" key={l.id}><span className="calendar-tile"><small>{dateLabel(l.start,{month:'short'})}</small><b>{dateLabel(l.start,{day:'numeric'})}</b></span><div><strong>{e?.name??'Former employee'}</strong><span>{l.kind} · {l.days} {l.days===1?'day':'days'}</span></div><Avatar name={e?.name??'Former employee'} color={e?.color} size={28}/></div>}):<Empty title="No upcoming leave" text="Approved requests will appear here."/>}</div>
   </SectionCard>
  </div>
 </>
}
