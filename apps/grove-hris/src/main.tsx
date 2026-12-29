import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'
import {createRootRoute,createRoute,createRouter,createHashHistory,RouterProvider} from '@tanstack/react-router'
import './styles.css'
import {StoreProvider} from './store'
import {Shell} from './shell'
import {Overview} from './overview'
import {People} from './people'
import {TimeOff,AttendancePage} from './time'
import {Payroll,Documents,SettingsPage} from './operations'

const rootRoute=createRootRoute({component:Shell})
const routes=[
 createRoute({getParentRoute:()=>rootRoute,path:'/',component:Overview}),
 createRoute({getParentRoute:()=>rootRoute,path:'/people',component:People}),
 createRoute({getParentRoute:()=>rootRoute,path:'/time-off',component:TimeOff}),
 createRoute({getParentRoute:()=>rootRoute,path:'/attendance',component:AttendancePage}),
 createRoute({getParentRoute:()=>rootRoute,path:'/payroll',component:Payroll}),
 createRoute({getParentRoute:()=>rootRoute,path:'/documents',component:Documents}),
 createRoute({getParentRoute:()=>rootRoute,path:'/settings',component:SettingsPage}),
]
const router=createRouter({routeTree:rootRoute.addChildren(routes),history:createHashHistory(),defaultPreload:'intent'})
declare module '@tanstack/react-router' {interface Register {router:typeof router}}
createRoot(document.getElementById('root')!).render(<StrictMode><StoreProvider><RouterProvider router={router}/></StoreProvider></StrictMode>)
