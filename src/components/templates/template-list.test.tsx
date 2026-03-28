import { screen } from '@testing-library/react'
import { render } from '../../test/render'
import { TemplateList } from './template-list'

test('renders saved template title', async () => {
  render(
    <TemplateList templates={[{ id: '1', title: 'Press Release', body: '<p>Body</p>' }]} />,
  )

  expect(screen.getByText('Press Release')).toBeInTheDocument()
})
