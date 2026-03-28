import { fireEvent, screen } from '@testing-library/react'
import { render } from '../test/render'
import { ProjectsPage } from './projects-page'

test('creates a new project and renders it in the list', () => {
  render(<ProjectsPage />)

  fireEvent.change(screen.getByLabelText('项目名称'), {
    target: { value: '全新发布稿' },
  })
  fireEvent.change(screen.getByLabelText('项目描述'), {
    target: { value: '用于产品发布' },
  })
  fireEvent.click(screen.getByRole('button', { name: '创建' }))

  expect(screen.getByText('全新发布稿')).toBeInTheDocument()
})
