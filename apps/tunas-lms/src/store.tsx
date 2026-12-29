import {createContext,useContext,useEffect,useState,type ReactNode} from 'react'
import {lessons,lessonGroup,lessonById,type Lesson,type SubjectId} from './content'
export type Result={best:number,total:number,attempts:number,lastDate:string}
type Attempt={id:string,date:string,correct:number,total:number}
export type State={name:string;grade:string;dark:boolean;reduceMotion:boolean;records:Record<string,Result>;attempts:Attempt[];claims:Record<string,string[]>}
export const dateKey=(delta=0)=>{const d=new Date();d.setDate(d.getDate()+delta);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`}
const seed=():State=>({name:'Nara',grade:'Kelas 3',dark:false,reduceMotion:false,records:{'math-1':{best:3,total:3,attempts:1,lastDate:dateKey(-1)}},attempts:[{id:'math-1',date:dateKey(-1),correct:3,total:3}],claims:{}})
export const pass=(r?:Result)=>!!r&&r.best>=Math.ceil(r.total/2)
export const starsFor=(r?:Result)=>r?(r.best===r.total?3:r.best>=Math.ceil(r.total*.75)?2:pass(r)?1:0):0
export const isUnlocked=(s:State,l:Lesson)=>l.number===1||pass(s.records[lessonGroup(l.subject)[l.number-2].id])
export const completed=(s:State)=>lessons.filter(l=>pass(s.records[l.id])).length
export const xpTotal=(s:State)=>Object.values(s.records).reduce((n,r)=>n+r.best*10,0)+Object.values(s.claims).reduce((n,ids)=>n+ids.length*15,0)
export const starTotal=(s:State)=>Object.values(s.records).reduce((n,r)=>n+starsFor(r),0)
export const activeDays=(s:State)=>new Set(s.attempts.map(a=>a.date)).size
export const todayAttempts=(s:State)=>s.attempts.filter(a=>a.date===dateKey())
export const todayCorrect=(s:State)=>todayAttempts(s).reduce((n,a)=>n+a.correct,0)
export const nextLesson=(s:State,subject?:SubjectId)=>lessons.find(l=>(!subject||l.subject===subject)&&isUnlocked(s,l)&&!pass(s.records[l.id]))??lessons.find(l=>(!subject||l.subject===subject)&&isUnlocked(s,l))??lessons[0]
export const quests=[
 {id:'start',title:'Satu langkah baru',description:'Selesaikan satu latihan.',target:1,asset:'compass',count:(s:State)=>todayAttempts(s).length},
 {id:'five',title:'Pikiran cemerlang',description:'Jawab 3 soal dengan benar.',target:3,asset:'medal',count:(s:State)=>todayCorrect(s)},
 {id:'explore',title:'Penjelajah cilik',description:'Coba dua mata pelajaran.',target:2,asset:'chest',count:(s:State)=>new Set(todayAttempts(s).map(a=>lessonById(a.id)?.subject)).size}
]
export const badges=[
 {id:'first',title:'Langkah pertama',description:'Selesaikan satu pelajaran.',asset:'compass',unlocked:(s:State)=>completed(s)>=1,current:(s:State)=>completed(s),target:1},
 {id:'star',title:'Bintang cilik',description:'Kumpulkan 6 bintang.',asset:'medal',unlocked:(s:State)=>starTotal(s)>=6,current:starTotal,target:6},
 {id:'three',title:'Rasa ingin tahu',description:'Selesaikan 3 pelajaran.',asset:'science',unlocked:(s:State)=>completed(s)>=3,current:completed,target:3},
 {id:'math',title:'Jago angka',description:'Selesaikan Lembah Angka.',asset:'math',unlocked:(s:State)=>lessonGroup('math').every(l=>pass(s.records[l.id])),current:(s:State)=>lessonGroup('math').filter(l=>pass(s.records[l.id])).length,target:3},
 {id:'story',title:'Sahabat cerita',description:'Selesaikan Hutan Cerita.',asset:'language',unlocked:(s:State)=>lessonGroup('language').every(l=>pass(s.records[l.id])),current:(s:State)=>lessonGroup('language').filter(l=>pass(s.records[l.id])).length,target:3},
 {id:'all',title:'Penemu hebat',description:'Selesaikan seluruh pelajaran.',asset:'chest',unlocked:(s:State)=>completed(s)===lessons.length,current:completed,target:lessons.length}
]
type Store={state:State;update:(patch:Partial<State>)=>void;finish:(lesson:Lesson,correct:number)=>void;claim:(id:string)=>void;reset:()=>void}
const ctx=createContext<Store|null>(null)
function load():State{try{const raw=localStorage.getItem('tunas-v1');if(!raw)return seed();const s=JSON.parse(raw);return {...seed(),...s,records:s.records??{},attempts:Array.isArray(s.attempts)?s.attempts:[],claims:s.claims??{}}}catch{return seed()}}
export function StoreProvider({children}:{children:ReactNode}){
 const [state,setState]=useState<State>(load)
 useEffect(()=>{try{localStorage.setItem('tunas-v1',JSON.stringify(state))}catch{};document.documentElement.dataset.theme=state.dark?'dark':'light';document.documentElement.dataset.reduceMotion=String(state.reduceMotion)},[state])
 const update=(patch:Partial<State>)=>setState(s=>({...s,...patch}))
 const finish=(l:Lesson,correct:number)=>setState(s=>{const old=s.records[l.id];return {...s,records:{...s.records,[l.id]:{best:Math.max(old?.best??0,correct),total:l.questions.length,attempts:(old?.attempts??0)+1,lastDate:dateKey()}},attempts:[...s.attempts,{id:l.id,date:dateKey(),correct,total:l.questions.length}]}})
 const claim=(id:string)=>setState(s=>{const q=quests.find(q=>q.id===id),day=dateKey(),old=s.claims[day]??[];if(!q||q.count(s)<q.target||old.includes(id))return s;return {...s,claims:{...s.claims,[day]:[...old,id]}}})
 return <ctx.Provider value={{state,update,finish,claim,reset:()=>{try{for(const key of Object.keys(localStorage))if(key.startsWith("tunas-draft-"))localStorage.removeItem(key)}catch{};setState(seed())}}}>{children}</ctx.Provider>
}
export const useTunas=()=>{const s=useContext(ctx);if(!s)throw Error('Tunas store missing');return s}
