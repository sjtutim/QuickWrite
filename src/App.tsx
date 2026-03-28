import { RouterProvider } from 'react-router-dom'
import { router } from './router'
import { FakeAppStoreProvider } from './store/fake-app-store'

export function App() {
  return (
    <FakeAppStoreProvider>
      <RouterProvider router={router} />
    </FakeAppStoreProvider>
  )
}
