interface ErrorMessageProps {
  message: string
  onRetry: () => void
}

function ErrorMessage({ message, onRetry }: ErrorMessageProps) {
  function handleRetry() {
    // the button goes away while loading, so move the keyboard focus to the page
    document.querySelector('main')?.focus()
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
