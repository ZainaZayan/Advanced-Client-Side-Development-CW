import type { MouseEvent } from 'react'

interface ErrorMessageProps {
  message: string
  onRetry: () => void
}

function ErrorMessage({ message, onRetry }: ErrorMessageProps) {
  function handleRetry(event: MouseEvent<HTMLButtonElement>) {
    // This button disappears while loading, so keyboard focus moves to the page content.
    event.currentTarget.closest('main')?.focus()
    onRetry()
  }

  return (
    <div className="alert alert-danger" role="alert">
      <p>{message}</p>
      <button type="button" className="btn btn-danger" onClick={handleRetry}>
        Try again
      </button>
    </div>
  )
}

export default ErrorMessage
