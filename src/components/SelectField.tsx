import FormField from './FormField'

interface SelectFieldProps {
  id: string
  label: string
  options: readonly string[]
  // what the first, empty option says
  placeholder: string
  value: string
  error: string
  onChange: (value: string) => void
  onBlur: () => void
}

// a list to choose from, with its label and error message
function SelectField({
  id,
  label,
  options,
  placeholder,
  value,
  error,
  onChange,
  onBlur,
}: SelectFieldProps) {
  return (
    <FormField id={id} label={label} error={error}>
      <select
        id={id}
        className={`form-select ${error ? 'is-invalid' : ''}`}
        value={value}
        required
        aria-invalid={error !== ''}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(event) => onChange(event.target.value)}
        onBlur={onBlur}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </FormField>
  )
}

export default SelectField
