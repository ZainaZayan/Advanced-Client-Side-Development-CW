import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import DataNotice from './DataNotice'

describe('DataNotice', () => {
  it('explains that changes are lost on refresh', () => {
    render(<DataNotice />)

    expect(screen.getByText(/lost when you refresh/i)).toBeInTheDocument()
  })

  it('can be closed', async () => {
    const user = userEvent.setup()
    render(<DataNotice />)

    await user.click(screen.getByRole('button', { name: 'Close notice' }))

    expect(screen.queryByText(/lost when you refresh/i)).not.toBeInTheDocument()
  })
})
