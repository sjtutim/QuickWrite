import { screen } from '@testing-library/react'
import { render } from '../../test/render'
import { MaterialSearchPanel } from './material-search-panel'

test('renders search snippet from results', () => {
  render(
    <MaterialSearchPanel
      results={[{ id: 'm1', title: 'launch-plan.pdf', snippet: 'Shanghai event' }]}
    />,
  )

  expect(screen.getByText('Shanghai event')).toBeInTheDocument()
})
