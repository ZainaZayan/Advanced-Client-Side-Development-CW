import { useEffect } from 'react'
import { useMessageStore } from '../store/messageStore'

const SHOW_TIME = 8000 // 8 seconds

// a small message at the bottom of the screen after adding, editing or deleting
function SuccessMessage() {
  const message = useMessageStore((state) => state.message)
  const clearMessage = useMessageStore((state) => state.clearMessage)

  // the message goes away by itself
  useEffect(() => {
    if (message) {
      const timer = setTimeout(clearMessage, SHOW_TIME)
      return () => clearTimeout(timer)
    }
  }, [message, clearMessage])

  // the status box is always here, so screen readers notice when a message appears in it
  return (
    <div role="status">
      {message && (
        <div className="success-message">
          <p className="mb-0">{message}</p>
          <button
            type="button"
            className="btn-close"
            aria-label="Close message"
            onClick={clearMessage}
          />
        </div>
      )}
    </div>
  )
}

export default SuccessMessage
