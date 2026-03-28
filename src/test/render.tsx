import { render } from '@testing-library/react'
import type { PropsWithChildren, ReactElement } from 'react'
import { MemoryRouter } from 'react-router-dom'
import { FakeAppStoreProvider } from '../store/fake-app-store'

function Wrapper({ children }: PropsWithChildren) {
  return (
    <MemoryRouter>
      <FakeAppStoreProvider>{children}</FakeAppStoreProvider>
    </MemoryRouter>
  )
}

export function renderWithProviders(ui: ReactElement) {
  return render(ui, { wrapper: Wrapper })
}

export { renderWithProviders as render }
