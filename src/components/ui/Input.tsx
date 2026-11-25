import type { InputHTMLAttributes } from 'react'

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string
}

export default function Input({
  label,
  id,
  className = '',
  ...props
}: InputProps) {
  const inputId = id ?? label.toLowerCase().replace(/\s+/g, '-')

  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={inputId} className="text-sm font-medium text-gray-700">
        {label}
      </label>

      <input
        id={inputId}
        className={`rounded-lg border border-gray-300 px-3 py-2 focus-visible:outline-2 focus-visible:outline-green-700 ${className}`}
        {...props}
      />
    </div>
  )
}