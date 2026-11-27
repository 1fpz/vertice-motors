import {
  useId,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/cn'

const controlClasses =
  'w-full rounded-none border border-ink/15 bg-transparent px-4 text-[15px] text-ink placeholder:text-muted/60 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/10'

function FieldShell({
  id,
  label,
  error,
  hint,
  required,
  className,
  children,
}: {
  id: string
  label: string
  error?: string
  hint?: string
  required?: boolean
  className?: string
  children: ReactNode
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2.5 flex label text-muted">
        {label}
        {required ? <span className="ml-1 text-accent">*</span> : null}
      </label>
      {children}
      {hint && !error ? (
        <p id={`${id}-hint`} className="mt-2 text-[11px] leading-snug text-muted/80">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} className="mt-2 text-[11px] leading-snug text-accent-deep">
          {error}
        </p>
      ) : null}
    </div>
  )
}

interface TextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'className'> {
  label: string
  error?: string
  hint?: string
  className?: string
  inputClassName?: string
}

export function TextField({
  label,
  error,
  hint,
  className,
  inputClassName,
  id,
  required,
  ...props
}: TextFieldProps) {
  const generatedId = useId()
  const fieldId = id ?? generatedId
  const describedBy = error ? `${fieldId}-error` : hint ? `${fieldId}-hint` : undefined

  return (
    <FieldShell
      id={fieldId}
      label={label}
      error={error}
      hint={hint}
      required={required}
      className={className}
    >
      <input
        id={fieldId}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
        className={cn(controlClasses, 'h-12', error && 'border-accent-deep', inputClassName)}
        {...props}
      />
    </FieldShell>
  )
}

interface TextAreaFieldProps extends Omit<
  TextareaHTMLAttributes<HTMLTextAreaElement>,
  'className'
> {
  label: string
  error?: string
  hint?: string
  className?: string
}

export function TextAreaField({
  label,
  error,
  hint,
  className,
  id,
  required,
  rows = 5,
  ...props
}: TextAreaFieldProps) {
  const generatedId = useId()
  const fieldId = id ?? generatedId
  const describedBy = error ? `${fieldId}-error` : hint ? `${fieldId}-hint` : undefined

  return (
    <FieldShell
      id={fieldId}
      label={label}
      error={error}
      hint={hint}
      required={required}
      className={className}
    >
      <textarea
        id={fieldId}
        rows={rows}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
        className={cn(
          controlClasses,
          'resize-y py-3 leading-relaxed',
          error && 'border-accent-deep',
        )}
        {...props}
      />
    </FieldShell>
  )
}

interface SelectFieldProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'className'> {
  label: string
  options: { value: string; label: string }[]
  placeholder?: string
  error?: string
  hint?: string
  className?: string
}

export function SelectField({
  label,
  options,
  placeholder,
  error,
  hint,
  className,
  id,
  required,
  ...props
}: SelectFieldProps) {
  const generatedId = useId()
  const fieldId = id ?? generatedId
  const describedBy = error ? `${fieldId}-error` : hint ? `${fieldId}-hint` : undefined

  return (
    <FieldShell
      id={fieldId}
      label={label}
      error={error}
      hint={hint}
      required={required}
      className={className}
    >
      <div className="relative">
        <select
          id={fieldId}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          className={cn(
            controlClasses,
            'h-12 appearance-none pr-10',
            error && 'border-accent-deep',
          )}
          {...props}
        >
          {placeholder ? <option value="">{placeholder}</option> : null}
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-muted"
        />
      </div>
    </FieldShell>
  )
}

interface CheckboxFieldProps {
  label: ReactNode
  name: string
  checked: boolean
  onChange: (checked: boolean) => void
  error?: string
  className?: string
}

export function CheckboxField({
  label,
  name,
  checked,
  onChange,
  error,
  className,
}: CheckboxFieldProps) {
  const generatedId = useId()
  const fieldId = `${generatedId}-${name}`

  return (
    <div className={className}>
      <div className="flex items-start gap-3">
        <input
          id={fieldId}
          name={name}
          type="checkbox"
          checked={checked}
          onChange={(event) => onChange(event.target.checked)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${fieldId}-error` : undefined}
          className="mt-0.5 h-4 w-4 shrink-0 accent-accent"
        />
        <label htmlFor={fieldId} className="text-[12.5px] leading-relaxed text-muted">
          {label}
        </label>
      </div>
      {error ? (
        <p id={`${fieldId}-error`} className="mt-2 text-[11px] text-accent-deep">
          {error}
        </p>
      ) : null}
    </div>
  )
}
