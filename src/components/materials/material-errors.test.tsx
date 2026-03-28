import { screen } from '@testing-library/react'
import { render } from '../../test/render'
import { MaterialList } from './material-list'

test('renders retry action for failed material extraction', () => {
  render(
    <MaterialList
      materials={[
        { id: 'm1', title: 'scan.jpg', extractionStatus: 'failed', errorMessage: 'timeout' },
      ]}
    />,
  )

  expect(screen.getByText('Retry')).toBeInTheDocument()
  expect(screen.getByText('timeout')).toBeInTheDocument()
})
