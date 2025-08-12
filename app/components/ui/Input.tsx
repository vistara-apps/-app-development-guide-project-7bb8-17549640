
'use client'

interface InputProps {
  placeholder?: string
  value?: string
  onChange?: (value: string) => void
  type?: string
  className?: string
}

export function Input({ 
  placeholder, 
  value, 
  onChange, 
  type = 'text',
  className 
}: InputProps) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange?.(e.target.value)}
      className={`input-field w-full ${className || ''}`}
    />
  )
}
