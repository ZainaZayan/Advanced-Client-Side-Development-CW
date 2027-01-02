import { useMessageStore } from './messageStore'

describe('messageStore', () => {
  it('keeps the newest message until it is cleared', () => {
    const store = () => useMessageStore.getState()
    expect(store().message).toBe('')

    store().showMessage('Soup was added.')
    store().showMessage('Cake was added.')
    expect(store().message).toBe('Cake was added.')

    store().clearMessage()
    expect(store().message).toBe('')
  })
})
