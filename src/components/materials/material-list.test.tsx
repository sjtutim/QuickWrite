import { screen } from '@testing-library/react'
import { render } from '../../test/render'
import { MaterialList } from './material-list'

test('renders material extraction status badge', () => {
  render(
    <MaterialList
      materials={[{ id: 'm1', title: 'launch-plan.pdf', extractionStatus: 'processing', tags: [] }]}
    />,
  )

  expect(screen.getByText('处理中')).toBeInTheDocument()
})
