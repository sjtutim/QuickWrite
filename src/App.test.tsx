import { render, screen } from '@testing-library/react'
import { App } from './App'

test('renders app navigation shell', () => {
  render(<App />)

  expect(screen.getByRole('navigation', { name: 'Primary' })).toBeInTheDocument()
  expect(screen.getByRole('link', { name: 'Projects' })).toBeInTheDocument()
  expect(screen.getByRole('link', { name: 'Materials' })).toBeInTheDocument()
})
