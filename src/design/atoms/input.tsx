import React from 'react'

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  className?: string
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className = '', ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={`border border-gray-300 rounded px-3 py-2 text-sm w-full focus:outline-none focus:border-blue-500 ${className}`}
        {...props}
      />
    )
  }
)

Input.displayName = 'Input'
