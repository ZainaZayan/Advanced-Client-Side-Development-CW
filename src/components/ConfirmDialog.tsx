import { useEffect, useRef } from 'react'

interface ConfirmDialogProps {
  open: boolean
  title: string
  text: string
  confirmLabel: string
  busy: boolean
  error: string
  onConfirm: () => void
  onCancel: () => void
}

// a box that asks "are you sure?". the html dialog keeps the keyboard inside it,
// closes with escape, and puts the focus back on the button that opened it
function ConfirmDialog({
  open,
  title,
  text,
  confirmLabel,
  busy,
  error,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    if (open) {
      dialogRef.current?.showModal()
    } else {
      dialogRef.current?.close()
    }
  }, [open])

  return (
    <dialog
      ref={dialogRef}
      className="index-card confirm-dialog p-4"
      aria-labelledby="dialog-title"
      aria-describedby="dialog-text"
      onClose={onCancel}
    >
      <h2 id="dialog-title" className="card-heading h4">
        {title}
      </h2>
      <p id="dialog-text">{text}</p>
      {error && (
        <p className="alert alert-danger" role="alert">
          {error}
        </p>
      )}
      <div className="d-flex flex-wrap gap-2">
        <button type="button" className="btn btn-outline-dark" disabled={busy} onClick={onCancel}>
          Keep it
        </button>
        <button type="button" className="btn btn-danger" disabled={busy} onClick={onConfirm}>
          {busy ? 'Deleting…' : confirmLabel}
        </button>
      </div>
    </dialog>
  )
}

export default ConfirmDialog
