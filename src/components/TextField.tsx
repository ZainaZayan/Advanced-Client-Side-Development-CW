import FormField from './FormField'

interface TextFieldProps {
  id: string
  label: string
  type?: 'text' | 'email' | 'password' | 'number'
  value: string
  error: string
  autoComplete?: string
  onChange: (value: string) => void
  onBlur: () => void
}

// a text box with its label and error message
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
  return (
    <FormField id={id} label={label} error={error}>
      <input
        id={id}
        type={type}
        className={`form-control ${error ? 'is-invalid' : ''}`}
        value={value}
        autoComplete={autoComplete}
        required
        aria-invalid={error !== ''}
        // links the error to the box, so screen readers read it out
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(event) => onChange(event.target.value)}
        onBlur={onBlur}
      />
    </FormField>
  )
}

export default TextField
