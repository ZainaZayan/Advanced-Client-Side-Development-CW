interface LoadingMessageProps {
  text: string
}

function LoadingMessage({ text }: LoadingMessageProps) {
  return (
    <div className="d-flex align-items-center gap-3 py-4" role="status">
      <span className="spinner-border text-secondary" aria-hidden="true" />
      <span>{text}</span>
    </div>
  )
}

export default LoadingMessage
