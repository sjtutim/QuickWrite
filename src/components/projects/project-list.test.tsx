import { screen } from '@testing-library/react'
import { render } from '../../test/render'
import { ProjectList } from './project-list'

test('renders project name with assigned template and style labels', () => {
  render(
    <ProjectList
      projects={[
        {
          id: 'p1',
          name: 'Campaign Draft',
          templateTitle: 'Press Release',
          styleTitle: 'Formal Business',
        },
      ]}
    />,
  )

  expect(screen.getByText('Campaign Draft')).toBeInTheDocument()
  expect(screen.getByText('Press Release')).toBeInTheDocument()
  expect(screen.getByText('Formal Business')).toBeInTheDocument()
})
