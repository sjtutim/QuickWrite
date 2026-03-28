import { render, screen } from '@testing-library/react'
import { MaterialSearchPanel } from './material-search-panel'

test('renders search snippet from results', () => {
  render(
    <MaterialSearchPanel
      results={[{ id: 'm1', title: 'Activity.pdf', snippet: 'Shanghai event planning guide' }]}
      query="Shanghai"
    />,
  )

  expect(screen.getByText('Activity.pdf')).toBeInTheDocument()
  expect(screen.getByPlaceholderText('搜索知识库...')).toBeInTheDocument()
})
