import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createHashHistory, createRootRoute, createRoute, createRouter, RouterProvider } from '@tanstack/react-router'
import { StoreProvider } from './store'
import { ToastProvider } from './ui'
import { Shell } from './shell'
import { Learn } from './learn'
import { Rewards } from './rewards'
import { Parts, Profile } from './profile'
import { LessonPage } from './lesson'
// Last, so that it can dress the parts.
import './styles.css'

const root = createRootRoute({component: Shell, notFoundComponent: Learn})
const at = <P extends string>(path: P, component: () => React.ReactNode) => createRoute({getParentRoute: () => root, path, component})
const routeTree = root.addChildren([at('/', Learn), at('/hadiah', Rewards), at('/profil', Profile), at('/komponen', Parts), at('/level/$id', LessonPage)])
const router = createRouter({routeTree, history: createHashHistory(), scrollRestoration: true})
declare module '@tanstack/react-router' { interface Register { router: typeof router } }

createRoot(document.getElementById('root')!).render(<StrictMode><StoreProvider><ToastProvider><RouterProvider router={router} /></ToastProvider></StoreProvider></StrictMode>)
