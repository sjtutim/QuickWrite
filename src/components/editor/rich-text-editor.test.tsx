import { screen } from '@testing-library/react'
import { render } from '../../test/render'
import { RichTextEditor } from './rich-text-editor'

test('renders existing html content inside the editor', () => {
  render(<RichTextEditor initialHtml="<p>Intro</p>" onChange={() => {}} />)
  expect(screen.getByText('Intro')).toBeInTheDocument()
})
