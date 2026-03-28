import { createBrowserRouter } from 'react-router-dom'
import { AppShell } from '../layouts/app-shell'
import { MaterialsPage } from '../pages/materials-page'
import { ProjectWorkspacePage } from '../pages/project-workspace-page'
import { ProjectsPage } from '../pages/projects-page'
import { SettingsPage } from '../pages/settings-page'
import { StylesPage } from '../pages/styles-page'
import { TemplatesPage } from '../pages/templates-page'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppShell />,
    children: [
      {
        index: true,
        element: <ProjectsPage />,
      },
      {
        path: 'materials',
        element: <MaterialsPage />,
      },
      {
        path: 'templates',
        element: <TemplatesPage />,
      },
      {
        path: 'styles',
        element: <StylesPage />,
      },
      {
        path: 'workspace/:projectId',
        element: <ProjectWorkspacePage />,
      },
      {
        path: 'settings',
        element: <SettingsPage />,
      },
    ],
  },
])
