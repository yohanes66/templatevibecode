import {createContext,useContext,useState,useEffect,useRef,type ReactNode} from 'react'
import {seedEmployees,seedLeaves,seedPayroll,seedDocuments,defaultSettings,type Employee,type Leave,type Attendance,type PayrollRun,type DocumentRecord,type Settings} from './data'
type Store={
 employees:Employee[];setEmployees:React.Dispatch<React.SetStateAction<Employee[]>>
 leaves:Leave[];setLeaves:React.Dispatch<React.SetStateAction<Leave[]>>
 attendance:Attendance[];setAttendance:React.Dispatch<React.SetStateAction<Attendance[]>>
 payroll:PayrollRun[];setPayroll:React.Dispatch<React.SetStateAction<PayrollRun[]>>
 documents:DocumentRecord[];setDocuments:React.Dispatch<React.SetStateAction<DocumentRecord[]>>
 settings:Settings;setSettings:React.Dispatch<React.SetStateAction<Settings>>
 toast:(message:string)=>void; reset:()=>void; focused:string|null;setFocused:(id:string|null)=>void; focusedDept:string|null;setFocusedDept:(department:string|null)=>void; timeOffView:"requests"|"calendar";setTimeOffView:(view:"requests"|"calendar")=>void
 blobs:Map<string,File>
}
const ctx=createContext<Store|null>(null)
function useStored<T,>(key:string,initial:T){
 const [value,setValue]=useState<T>(()=>{try{const text=localStorage.getItem('grove-v1-'+key);return text?JSON.parse(text):initial}catch{return initial}})
 useEffect(()=>{try{localStorage.setItem('grove-v1-'+key,JSON.stringify(value))}catch{/* The demo remains usable in private storage. */}},[value,key])
 return [value,setValue] as const
}
export function StoreProvider({children}:{children:ReactNode}){
 const [employees,setEmployees]=useStored('employees',seedEmployees),[leaves,setLeaves]=useStored('leaves',seedLeaves),[attendance,setAttendance]=useStored<Attendance[]>('attendance',[]),[payroll,setPayroll]=useStored('payroll',seedPayroll),[documents,setDocuments]=useStored('documents',seedDocuments),[settings,setSettings]=useStored('settings',defaultSettings)
 const [message,setMessage]=useState(''),[focused,setFocused]=useState<string|null>(null),[focusedDept,setFocusedDept]=useState<string|null>(null),[timeOffView,setTimeOffView]=useState<'requests'|'calendar'>('requests')
 const timer=useRef<ReturnType<typeof setTimeout>|null>(null),blobs=useRef(new Map<string,File>())
 const toast=(text:string)=>{setMessage(text);if(timer.current)clearTimeout(timer.current);timer.current=setTimeout(()=>setMessage(''),3800)}
 useEffect(()=>()=>{if(timer.current)clearTimeout(timer.current)},[])
 useEffect(()=>{document.documentElement.dataset.theme=settings.dark?'dark':'light'},[settings.dark])
 const reset=()=>{setEmployees(seedEmployees);setLeaves(seedLeaves);setAttendance([]);setPayroll(seedPayroll);setDocuments(seedDocuments);setSettings(defaultSettings);setFocused(null);setFocusedDept(null);setTimeOffView('requests');blobs.current.clear();toast('Demo data restored')}
 return <ctx.Provider value={{employees,setEmployees,leaves,setLeaves,attendance,setAttendance,payroll,setPayroll,documents,setDocuments,settings,setSettings,toast,reset,focused,setFocused,focusedDept,setFocusedDept,timeOffView,setTimeOffView,blobs:blobs.current}}>{children}<div className={'toast'+(message?' toast-visible':'')} role="status" aria-live="polite"><span className="toast-check">✓</span>{message}</div></ctx.Provider>
}
export const useStore=()=>{const value=useContext(ctx);if(!value)throw new Error('Missing Grove store');return value}
export function download(name:string,content:string|Blob,mime='text/plain'){
 const blob=typeof content==='string'?new Blob([content],{type:mime}):content,url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)
}
export const csv=(rows:(string|number)[][])=>rows.map(row=>row.map(value=>'"'+String(value).replaceAll('"','""')+'"').join(',')).join('\n')
