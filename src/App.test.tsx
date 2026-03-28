import { render, screen } from '@testing-library/react'
import { App } from './App'

test('renders app navigation shell', () => {
  render(<App />)

  expect(screen.getByRole('navigation', { name: '主导航' })).toBeInTheDocument()
  expect(screen.getByRole('link', { name: '项目' })).toBeInTheDocument()
  expect(screen.getByRole('link', { name: '素材库' })).toBeInTheDocument()
})
