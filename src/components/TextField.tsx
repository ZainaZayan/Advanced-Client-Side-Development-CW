interface TextFieldProps {
  id: string
  label: string
  type?: 'text' | 'email' | 'password'
  value: string
  error: string
  autoComplete?: string
  onChange: (value: string) => void
  onBlur: () => void
}

// a label, a text box and its error message, all together
function TextField({
  id,
  label,
  type = 'text',
  value,
  error,
  autoComplete,
  onChange,
  onBlur,
}: TextFieldProps) {
  // links the error message to the input, so screen readers read it out
  const errorId = `${id}-error`

  return (
    <div className="mb-3">
      <label htmlFor={id} className="form-label">
        {label}
      </label>
      <input
        id={id}
        type={type}
        className={`form-control ${error ? 'is-invalid' : ''}`}
        value={value}
        autoComplete={autoComplete}
        required
        aria-invalid={error !== ''}
        aria-describedby={error ? errorId : undefined}
        onChange={(event) => onChange(event.target.value)}
        onBlur={onBlur}
      />
      {error && (
        <p id={errorId} className="invalid-feedback">
          {error}
        </p>
      )}
    </div>
  )
}

export default TextField
