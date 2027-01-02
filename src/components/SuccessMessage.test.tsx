import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useMessageStore } from '../store/messageStore'
import SuccessMessage from './SuccessMessage'

const showMessage = (message: string) => act(() => useMessageStore.getState().showMessage(message))

afterEach(() => {
  vi.useRealTimers()
  useMessageStore.getState().clearMessage()
})

describe('SuccessMessage', () => {
  it('shows a message that can be closed', async () => {
    const user = userEvent.setup()
    render(<SuccessMessage />)
    expect(screen.getByRole('status')).toBeEmptyDOMElement()

    showMessage('Soup was added.')
    expect(screen.getByRole('status')).toHaveTextContent('Soup was added.')

    await user.click(screen.getByRole('button', { name: 'Close message' }))
    expect(screen.getByRole('status')).toBeEmptyDOMElement()
  })

  it('goes away by itself', () => {
    vi.useFakeTimers()
    render(<SuccessMessage />)
    showMessage('Soup was added.')

    act(() => vi.advanceTimersByTime(5000))

    expect(screen.queryByText('Soup was added.')).not.toBeInTheDocument()
  })
})
