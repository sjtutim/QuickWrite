import { screen } from '@testing-library/react'
import { render } from '../../test/render'
import { StyleList } from './style-list'

const mockUpdate = vi.fn()
const mockDelete = vi.fn()

test('renders style title and guidance preview', () => {
  render(
    <StyleList
      styles={[{ id: '1', title: 'Formal Business', guidance: 'Use formal tone.' }]}
      onUpdate={mockUpdate}
      onDelete={mockDelete}
    />,
  )

  expect(screen.getByText('Formal Business')).toBeInTheDocument()
  expect(screen.getByText('Use formal tone.')).toBeInTheDocument()
})
