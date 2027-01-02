import type { ReactNode } from 'react'

interface FormFieldProps {
  id: string
  label: string
  error: string
  children: ReactNode
}

// the label and error message around a box. the box itself goes inside as children
function FormField({ id, label, error, children }: FormFieldProps) {
  return (
    <div className="mb-3">
      <label htmlFor={id} className="form-label">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="invalid-feedback">
          {error}
        </p>
      )}
    </div>
  )
}

export default FormField
