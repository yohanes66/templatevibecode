/// <reference types="vite/client" />
import {useEffect,useRef,type ButtonHTMLAttributes,type ReactNode,type FormEvent} from 'react'
import {X,ChevronDown,Search,ArrowUpRight,ArrowDownRight,Inbox,Check} from 'lucide-react'
import {initials,type Employee} from './data'
const portraits=import.meta.glob('./assets/portraits/*.webp',{eager:true,query:'?inline',import:'default'}) as Record<string,string>
export function Button({children,variant='primary',className='',...props}:ButtonHTMLAttributes<HTMLButtonElement>&{variant?:'primary'|'secondary'|'ghost'|'danger';children?:ReactNode}){
 return <button type="button" className={`button button-${variant} ${className}`} {...props}>{children}</button>
}
export function Avatar({name,color=0,size=36}:{name:string;color?:number;size?:number}){
 const portrait=portraits['./assets/portraits/'+name.toLowerCase().replaceAll(' ','-')+'.webp']
 return <span className={`avatar avocado-${color%8}`} style={{width:size,height:size,fontSize: Math.max(10,Math.round(size*.34))}} aria-hidden="true">{portrait?<img src={portrait} alt="" width={size} height={size}/>:initials(name)}</span>
}
export function Person({employee,secondary}:{employee?:Employee;secondary?:string}){
 return employee?<div className="person"><Avatar name={employee.name} color={employee.color}/><div className="person-info"><strong>{employee.name}</strong><span>{secondary??employee.role}</span></div></div>:<span className="muted">Former employee</span>
}
export function Badge({children,tone}:{children:ReactNode;tone?:'success'|'warning'|'neutral'|'danger'|'info'}){
 const text=String(children)
 const kind=tone??(['Active','Approved','Present','Processed','Done'].includes(text)?'success':['Pending','Late','Probation','Draft'].includes(text)?'warning':['Declined','Absent'].includes(text)?'danger':['Remote','On leave'].includes(text)?'info':'neutral')
 return <span className={`badge badge-${kind}`}><i/>{children}</span>
}
export function SectionCard({title,subtitle,action,children,className=''}:{title?:string;subtitle?:string;action?:ReactNode;children:ReactNode;className?:string}){
 return <section className={`card ${className}`}>{title&&<header className="card-head"><div><h2>{title}</h2>{subtitle&&<p>{subtitle}</p>}</div>{action}</header>}{children}</section>
}
export function PageHeading({eyebrow,title,description,action}:{eyebrow?:string;title:string;description:string;action?:ReactNode}){
 return <div className="page-heading"><div>{eyebrow&&<p className="eyebrow">{eyebrow}</p>}<h1>{title}</h1><p>{description}</p></div>{action&&<div className="page-actions">{action}</div>}</div>
}
export function Metric({title,value,detail,icon,trend,down=false,featured=false,spark,meter,miniBars,tone="violet"}:{title:string;value:ReactNode;detail:string;icon:ReactNode;trend?:string;down?:boolean;featured?:boolean;spark?:number[];meter?:{count:number,total:number};miniBars?:number[];tone?:"violet"|"green"|"blue"|"amber"}){
 const max=Math.max(1,...(spark??[])),points=spark?.map((n,i)=>`${i*74/Math.max(1,spark.length-1)+3},${31-n/max*25}`).join(' ')
 return <div className={`metric card ${featured?'metric-featured':''}`} data-tone={tone}><div className="metric-top"><span>{title}</span><span className="metric-icon" aria-hidden="true">{icon}</span></div><div className="metric-figure"><div className="metric-value">{value}</div>{points&&<svg viewBox="0 0 80 36" className="metric-spark" aria-hidden="true"><polygon points={`3,34 ${points} 77,34`} fill="currentColor" opacity=".12"/><polyline points={points} fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinejoin="round" strokeLinecap="round"/></svg>}{meter&&<span className="metric-meter" aria-hidden="true">{Array.from({length:12},(_,i)=><i key={i} className={i<Math.round(meter.count/Math.max(1,meter.total)*12)?'filled':''}/>)}</span>}{miniBars&&<span className="metric-mini-bars" aria-hidden="true">{miniBars.map((n,i)=><i key={i} style={{height:Math.max(10,n/Math.max(1,...miniBars)*100)+'%'}}/>)}</span>}</div><div className="metric-detail">{trend&&<span className={`trend ${down?'trend-down':''}`}>{down?<ArrowDownRight size={13}/>:<ArrowUpRight size={13}/>} {trend}</span>}<span>{detail}</span></div></div>
}
export function SearchInput({value,onChange,placeholder='Search…'}:{value:string;onChange:(value:string)=>void;placeholder?:string}){
 return <label className="search-input"><Search size={17}/><input aria-label={placeholder} value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder}/>{value&&<button className="icon-button mini" type="button" aria-label="Clear search" onClick={()=>onChange('')}><X size={14}/></button>}</label>
}
export function Select({value,onChange,options,label}:{value:string;onChange:(value:string)=>void;options:{value:string;label:string}[];label:string}){
 return <label className="select-wrap"><select aria-label={label} value={value} onChange={e=>onChange(e.target.value)}>{options.map(o=><option key={o.value} value={o.value}>{o.label}</option>)}</select><ChevronDown size={16}/></label>
}
export function Empty({title='Nothing here yet',text='Try changing your filters.',action}:{title?:string;text?:string;action?:ReactNode}){
 return <div className="empty-state"><span className="empty-icon"><Inbox size={23}/></span><h3>{title}</h3><p>{text}</p>{action}</div>
}
export function Dialog({title,description,children,onClose,drawer=false}:{title:string;description?:string;children:ReactNode;onClose:()=>void;drawer?:boolean}){
 const ref=useRef<HTMLDialogElement>(null)
 useEffect(()=>{const el=ref.current;if(el&&!el.open)el.showModal();return()=>{if(el?.open)el.close()}},[])
 return <dialog ref={ref} className={`dialog ${drawer?'drawer':''}`} onCancel={e=>{e.preventDefault();onClose()}} onClick={e=>{if(e.target===ref.current)onClose()}}>
  <div className="dialog-inner"><header className="dialog-head"><div><h2>{title}</h2>{description&&<p>{description}</p>}</div><button type="button" className="icon-button" aria-label="Close dialog" onClick={onClose}><X size={20}/></button></header>{children}</div>
 </dialog>
}
export function Field({label,hint,children}:{label:string;hint?:string;children:ReactNode}){return <label className="field"><span>{label}</span>{children}{hint&&<small>{hint}</small>}</label>}
export function FormFooter({onClose,label='Save changes'}:{onClose:()=>void;label?:string}){return <div className="form-footer"><Button variant="secondary" onClick={onClose}>Cancel</Button><Button type="submit">{label}</Button></div>}
export function Toggle({checked,onChange,label,description}:{checked:boolean;onChange:(v:boolean)=>void;label:string;description:string}){
 return <div className="toggle-row"><div><b>{label}</b><p>{description}</p></div><button type="button" role="switch" aria-label={label} aria-checked={checked} className="switch" onClick={()=>onChange(!checked)}><i>{checked&&<Check size={10}/>}</i></button></div>
}
export function submitForm(e:FormEvent<HTMLFormElement>,callback:(data:FormData)=>void){e.preventDefault();callback(new FormData(e.currentTarget))}
