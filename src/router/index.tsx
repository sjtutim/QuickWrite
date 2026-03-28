import { createBrowserRouter } from 'react-router-dom'
import { AppShell } from '../layouts/app-shell'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppShell />,
  },
])
