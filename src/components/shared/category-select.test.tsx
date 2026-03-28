import { screen } from '@testing-library/react'
import { render } from '../../test/render'
import { CategorySelect } from './category-select'

test('renders available category labels in selector', () => {
  render(
    <CategorySelect
      categories={[{ id: 'c1', label: 'Research' }]}
      value={null}
      onChange={() => {}}
    />,
  )
  expect(screen.getByText('Research')).toBeInTheDocument()
})
