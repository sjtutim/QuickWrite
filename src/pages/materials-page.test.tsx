import { fireEvent, screen } from '@testing-library/react'
import { render } from '../test/render'
import { MaterialsPage } from './materials-page'

test('imports a fake material and searches it by keyword', () => {
  render(<MaterialsPage />)

  // Open upload dialog
  fireEvent.click(screen.getByRole('button', { name: /导入材料/ }))

  // Fill in the form
  fireEvent.change(screen.getByPlaceholderText('输入材料名称...'), {
    target: { value: '市场活动.pdf' },
  })
  fireEvent.change(screen.getByPlaceholderText('粘贴内容或拖拽文件到此处...'), {
    target: { value: '上海活动策划说明' },
  })
  
  // Import the material
  fireEvent.click(screen.getByRole('button', { name: '导入' }))
  
  // Search for the material
  fireEvent.change(screen.getByPlaceholderText(/搜索材料/), {
    target: { value: '上海' },
  })

  expect(screen.getAllByText('市场活动.pdf')[0]).toBeInTheDocument()
})
