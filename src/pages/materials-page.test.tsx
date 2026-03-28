import { fireEvent, screen } from '@testing-library/react'
import { render } from '../test/render'
import { MaterialsPage } from './materials-page'

test('imports a fake material and searches it by keyword', () => {
  render(<MaterialsPage />)

  fireEvent.change(screen.getByLabelText('素材名称'), {
    target: { value: '市场活动.pdf' },
  })
  fireEvent.change(screen.getByLabelText('素材内容'), {
    target: { value: '上海活动策划说明' },
  })
  fireEvent.click(screen.getByRole('button', { name: '选择文件' }))
  fireEvent.change(screen.getByLabelText('搜索素材'), {
    target: { value: '上海' },
  })

  expect(screen.getAllByText('市场活动.pdf')).toHaveLength(2)
  expect(screen.getByText('上海活动策划说明')).toBeInTheDocument()
})
