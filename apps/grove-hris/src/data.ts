export type Department = 'Product' | 'Design' | 'Engineering' | 'Operations' | 'People'
export type EmployeeStatus = 'Active' | 'On leave' | 'Probation' | 'Archived'
export type Employee = { id: string; name: string; email: string; role: string; department: Department; location: string; start: string; status: EmployeeStatus; type: 'Full-time' | 'Contract'; salary:number; color:number }
export type Leave = { id:string; employee:string; kind:'Annual leave'|'Sick leave'|'Personal leave'; start:string; end:string; days:number; reason:string; status:'Pending'|'Approved'|'Declined' }
export type Attendance = { employee:string; date:string; status:'Present'|'Late'|'Absent'|'Remote'|'On leave'; in:string; out:string }
export type PayrollLine = { name:string; department:Department; salary:number }
export type PayrollRun = { items?:PayrollLine[]; id:string; period:string; people:number; total:number; date:string; status:'Draft'|'Processed' }
export type DocumentRecord = {id:string; name:string; category:'Policy'|'Onboarding'|'Payroll'|'Other'; size:string; date:string; owner:string; content?:string}
export type Settings = { name:string; email:string; company:string; timezone:string; notifications:boolean; reminders:boolean; dark:boolean }
export const today='2026-12-29'
export const departments:Department[]=['Product','Design','Engineering','Operations','People']
export const departmentColors=['#397561','#8dab6a','#7294b3','#c79a58','#9c84a9']
const people: [string,string,Department,string,EmployeeStatus,Employee['type'],number][] = [
 ['Maya Pratama','Head of People','People','Jakarta','Active','Full-time',5200],
 ['Aria Bennett','Product Designer','Design','Singapore','Active','Full-time',4600],
 ['Ethan Park','Frontend Engineer','Engineering','Seoul','Active','Full-time',5400],
 ['Nadia Wijaya','Product Manager','Product','Jakarta','Active','Full-time',5700],
 ['Leo Morgan','Backend Engineer','Engineering','Remote','On leave','Full-time',5500],
 ['Sofia Tan','People Partner','People','Singapore','Active','Full-time',4200],
 ['Rafi Aditya','UI Engineer','Engineering','Bandung','Probation','Full-time',3600],
 ['Iris Chen','Design Lead','Design','Singapore','Active','Full-time',6200],
 ['Noah Miller','Operations Lead','Operations','Remote','Active','Full-time',4900],
 ['Amelia Putri','Researcher','Design','Jakarta','On leave','Contract',3100],
 ['Kenji Sato','Engineering Manager','Engineering','Tokyo','Active','Full-time',6800],
 ['Dina Wibowo','Operations Associate','Operations','Jakarta','Active','Full-time',2900],
 ['Elena Brooks','Product Analyst','Product','Remote','Active','Full-time',4400],
 ['Sam Lee','QA Engineer','Engineering','Singapore','Active','Full-time',4100],
 ['Tara Saraswati','Talent Specialist','People','Jakarta','Probation','Full-time',3300],
 ['Oliver Reed','UX Writer','Design','Remote','Active','Contract',3400],
 ['Grace Kim','Product Lead','Product','Seoul','Active','Full-time',5900],
 ['Rizky Pranata','IT Specialist','Operations','Bandung','Active','Full-time',3200],
]
export const seedEmployees:Employee[]=people.map(([name,role,department,location,status,type,salary],i)=>({id:'EMP-'+String(i+1).padStart(3,'0'),name,email:name.toLowerCase().replaceAll(' ','.')+'@grove.example',role,department,location,status,type,salary,color:i%8,start:i>13?'2026-12-'+String(5+i%12).padStart(2,'0'):'2026-'+String([1,2,2,3,4,5,6,7,8,9,10,10,11,11][i]??11).padStart(2,'0')+'-'+String(8+i%14).padStart(2,'0')}))
export const seedLeaves:Leave[]=[
 {id:'LV-01',employee:'EMP-002',kind:'Annual leave',start:'2027-01-04',end:'2027-01-06',days:3,reason:'Family trip',status:'Pending'},
 {id:'LV-02',employee:'EMP-007',kind:'Sick leave',start:'2026-12-29',end:'2026-12-29',days:1,reason:'Feeling unwell',status:'Pending'},
 {id:'LV-03',employee:'EMP-013',kind:'Personal leave',start:'2027-01-05',end:'2027-01-05',days:1,reason:'Personal appointment',status:'Pending'},
 {id:'LV-04',employee:'EMP-005',kind:'Annual leave',start:'2026-12-28',end:'2026-12-31',days:4,reason:'Holiday break',status:'Approved'},
 {id:'LV-05',employee:'EMP-010',kind:'Annual leave',start:'2026-12-29',end:'2026-12-30',days:2,reason:'Personal plans',status:'Approved'},
 {id:'LV-06',employee:'EMP-012',kind:'Personal leave',start:'2026-12-21',end:'2026-12-21',days:1,reason:'Appointment',status:'Declined'},
]
export const payLines=(employees:Employee[]):PayrollLine[]=>employees.map(e=>({name:e.name,department:e.department,salary:e.salary}))
const samplePayroll=(id:string,period:string,people:number,date:string,status:PayrollRun['status']):PayrollRun=>{const items=payLines(seedEmployees.slice(0,people));return {id,period,people:items.length,total:items.reduce((s,e)=>s+e.salary,0),date,status,items}}
export const seedPayroll:PayrollRun[]=[samplePayroll('PAY-12','December 2026',18,'2026-12-31','Draft'),samplePayroll('PAY-11','November 2026',14,'2026-11-30','Processed'),samplePayroll('PAY-10','October 2026',14,'2026-10-30','Processed')]

export const seedDocuments:DocumentRecord[]=[
 {id:'DOC-01',name:'Employee handbook',category:'Policy',size:'142 KB',date:'2026-12-02',owner:'People team',content:'Grove demo employee handbook. Working hours, benefits, and workplace principles. Replace this sample with your own policy.'},
 {id:'DOC-02',name:'Remote work policy',category:'Policy',size:'84 KB',date:'2026-11-18',owner:'People team',content:'Sample remote policy. Coordinate availability and communicate clearly with your manager.'},
 {id:'DOC-03',name:'New hire checklist',category:'Onboarding',size:'56 KB',date:'2026-12-08',owner:'People team',content:'Sample onboarding: account access, equipment, team introduction, first-week feedback.'},
 {id:'DOC-04',name:'December payroll summary',category:'Payroll',size:'36 KB',date:'2026-12-29',owner:'Finance team',content:'Illustrative December payroll summary. All names, amounts, and records in Grove are fictional.'},
 {id:'DOC-05',name:'Leave policy 2027',category:'Policy',size:'116 KB',date:'2026-12-18',owner:'People team',content:'Sample leave policy: annual, personal and sick leave requests. Confirm your own organisation’s policies.'},
 {id:'DOC-06',name:'IT equipment agreement',category:'Onboarding',size:'62 KB',date:'2026-11-24',owner:'Operations',content:'Sample equipment acknowledgement. This document is for demonstration only.'},
]
export const defaultSettings:Settings={name:'Maya Pratama',email:'maya.pratama@grove.example',company:'Grove Studio',timezone:'Asia/Jakarta',notifications:true,reminders:true,dark:false}
export const initials=(name:string)=>name.trim().split(/\s+/).slice(0,2).map(n=>n[0]).join('').toUpperCase()
export const dateLabel=(date:string,opts:Intl.DateTimeFormatOptions={day:'numeric',month:'short',year:'numeric'})=>new Intl.DateTimeFormat('en-GB',{...opts,timeZone:'UTC'}).format(new Date(date+'T12:00:00Z'))
export const usd=(amount:number)=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(amount)
export const createId=(prefix:string)=>prefix+'-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,6)
export const dayShift=(date:string,days:number)=>{const d=new Date(date+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+days);return d.toISOString().slice(0,10)}
export const inclusiveDays=(start:string,end:string)=>Math.max(1,Math.floor((Date.parse(end)-Date.parse(start))/86400000)+1)
export function attendanceFor(employee:Employee,date:string,records:Attendance[],leaves:Leave[]=[]):Attendance {
 const found=records.find(r=>r.date===date&&r.employee===employee.id);if(found)return found
 const i=parseInt(employee.id.split('-')[1],10)||1
 const isWeekend=[0,6].includes(new Date(date+'T12:00:00Z').getUTCDay())
 if(date>today||isWeekend)return {employee:employee.id,date,status:'Absent',in:'',out:''}
 const status:Attendance['status']=(leaves.some(l=>l.employee===employee.id&&l.status==='Approved'&&l.start<=date&&l.end>=date)||(employee.status==='On leave'&&date===today))?'On leave':i%9===0?'Late':i%4===0?'Remote':i%11===0?'Absent':'Present'
 return {employee:employee.id,date,status,in:status==='Absent'||status==='On leave'?'':status==='Late'?'09:24':'08:'+String(40+i%19).padStart(2,'0'),out:date===today?'':status==='Absent'||status==='On leave'?'':'17:34'}
}
