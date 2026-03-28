import { render, screen } from '@testing-library/react'
import { App } from './App'

test('renders app navigation shell', () => {
  render(<App />)

  expect(screen.getByText('Projects')).toBeInTheDocument()
  expect(screen.getByText('Materials')).toBeInTheDocument()
})
