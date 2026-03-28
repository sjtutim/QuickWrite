import { screen } from '@testing-library/react'
import { render } from '../../test/render'
import { MaterialList } from './material-list'

test('renders retry action for failed material extraction', () => {
  render(
    <MaterialList
      materials={[
        {
          id: 'm1',
          title: 'scan.jpg',
          extractionStatus: 'failed',
          errorMessage: 'timeout',
          tags: [],
        },
      ]}
    />,
  )

  expect(screen.getByText('scan.jpg')).toBeInTheDocument()
  expect(screen.getByText('处理失败')).toBeInTheDocument()
})
