import { createRootRoute, createRoute, Outlet } from '@tanstack/react-router'
import { HomePage } from './pages/HomePage'

const rootRoute = createRootRoute({
  component: () => <Outlet />,
})

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomePage,
})

export const routeTree = rootRoute.addChildren([indexRoute])
