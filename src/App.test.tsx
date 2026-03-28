import { render, screen } from '@testing-library/react'
import { App } from './App'

test('renders app navigation shell', () => {
  render(<App />)

  expect(screen.getByRole('navigation')).toBeInTheDocument()
  expect(screen.getByRole('link', { name: '项目' })).toBeInTheDocument()
  expect(screen.getByRole('link', { name: '素材库' })).toBeInTheDocument()
  expect(screen.getByRole('link', { name: '模板' })).toBeInTheDocument()
  expect(screen.getByRole('link', { name: '风格库' })).toBeInTheDocument()
})
