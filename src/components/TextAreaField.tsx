import FormField from './FormField'

interface TextAreaFieldProps {
  id: string
  label: string
  rows: number
  value: string
  error: string
  onChange: (value: string) => void
  onBlur: () => void
}

// a bigger text box for longer text, with its label and error message
function TextAreaField({ id, label, rows, value, error, onChange, onBlur }: TextAreaFieldProps) {
  return (
    <FormField id={id} label={label} error={error}>
      <textarea
        id={id}
        rows={rows}
        className={`form-control ${error ? 'is-invalid' : ''}`}
        value={value}
        required
        aria-invalid={error !== ''}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(event) => onChange(event.target.value)}
        onBlur={onBlur}
      />
    </FormField>
  )
}

export default TextAreaField
