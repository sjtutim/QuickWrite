import { fireEvent, screen } from '@testing-library/react'
import { render } from '../test/render'
import { ProjectsPage } from './projects-page'

test('opens project creation wizard', () => {
  render(<ProjectsPage />)

  // Click the create button to open wizard
  fireEvent.click(screen.getByRole('button', { name: /新建项目|开始创作/ }))

  // Verify wizard is open
  expect(screen.getByText('选择模板')).toBeInTheDocument()
  expect(screen.getByText('步骤 1 / 5')).toBeInTheDocument()
})
