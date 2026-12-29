import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'
import {createRootRoute,createRoute,createRouter,createHashHistory,RouterProvider} from '@tanstack/react-router'
import './styles.css'
import {StoreProvider} from './store'
import {Shell} from './shell'
import {Home,Learn,Missions,Collection,Profile} from './pages'
import {LessonPage} from './lesson'
const rootRoute=createRootRoute({component:Shell})
const routes=[
 createRoute({getParentRoute:()=>rootRoute,path:'/',component:Home}),
 createRoute({getParentRoute:()=>rootRoute,path:'/learn',component:Learn}),
 createRoute({getParentRoute:()=>rootRoute,path:'/learn/$subjectId',component:Learn}),
 createRoute({getParentRoute:()=>rootRoute,path:'/missions',component:Missions}),
 createRoute({getParentRoute:()=>rootRoute,path:'/collection',component:Collection}),
 createRoute({getParentRoute:()=>rootRoute,path:'/profile',component:Profile}),
 createRoute({getParentRoute:()=>rootRoute,path:'/lesson',component:LessonPage}),
 createRoute({getParentRoute:()=>rootRoute,path:'/lesson/$lessonId',component:LessonPage}),
]
const router=createRouter({routeTree:rootRoute.addChildren(routes),history:createHashHistory(),defaultPreload:'intent',scrollRestoration:true})
declare module '@tanstack/react-router' {interface Register {router:typeof router}}
createRoot(document.getElementById('root')!).render(<StrictMode><StoreProvider><RouterProvider router={router}/></StoreProvider></StrictMode>)
