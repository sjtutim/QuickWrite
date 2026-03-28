import { screen } from '@testing-library/react'
import { render } from '../test/render'
import { ProjectWorkspacePage } from './project-workspace-page'

test('renders editor with style and material side panels', async () => {
  render(<ProjectWorkspacePage projectId="p1" />)

  expect(await screen.findByText('风格指引')).toBeInTheDocument()
  expect(await screen.findByText('参考素材')).toBeInTheDocument()
})
