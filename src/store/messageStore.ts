import { create } from 'zustand'

interface MessageState {
  message: string
  showMessage: (message: string) => void
  clearMessage: () => void
}

// one page sets the message and the next page shows it, like "Soup was added."
export const useMessageStore = create<MessageState>((set) => ({
  message: '',
  showMessage: (message) => set({ message }),
  clearMessage: () => set({ message: '' }),
}))
