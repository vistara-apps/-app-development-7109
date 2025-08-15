import React, { useState } from 'react'
import { cn } from '../../lib/utils'
import { Eye, EyeOff, Search, X } from 'lucide-react'

const Input = React.forwardRef(({ 
  className, 
  type = 'text',
  icon,
  iconPosition = 'left',
  error,
  clearable,
  onClear,
  onChange,
  value,
  ...props 
}, ref) => {
  const [showPassword, setShowPassword] = useState(false)
  const [inputValue, setInputValue] = useState(value || '')
  
  const handleChange = (e) => {
    setInputValue(e.target.value)
    if (onChange) onChange(e)
  }
  
  const handleClear = () => {
    setInputValue('')
    if (onClear) onClear()
    if (onChange) onChange({ target: { value: '' } })
  }
  
  const isPasswordInput = type === 'password'
  const Icon = icon
  const hasLeftIcon = !!icon && iconPosition === 'left'
  const hasRightIcon = (!!icon && iconPosition === 'right') || isPasswordInput || (clearable && inputValue)
  
  return (
    <div className="relative">
      {hasLeftIcon && (
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted pointer-events-none">
          {typeof Icon === 'function' ? <Icon className="h-4 w-4" /> : icon}
        </div>
      )}
      
      <input
        type={isPasswordInput ? (showPassword ? 'text' : 'password') : type}
        value={value !== undefined ? value : inputValue}
        onChange={handleChange}
        className={cn(
          "flex h-10 w-full rounded-md border bg-surface px-3 py-2 text-sm transition-colors duration-200",
          "placeholder:text-muted/70 focus:outline-none focus:ring-2 focus:ring-primary/30",
          "disabled:cursor-not-allowed disabled:opacity-50",
          error 
            ? "border-error focus:border-error focus:ring-error/30" 
            : "border-gray-300 hover:border-gray-400 focus:border-primary",
          hasLeftIcon && "pl-9",
          hasRightIcon && "pr-9",
          className
        )}
        ref={ref}
        aria-invalid={error ? 'true' : 'false'}
        {...props}
      />
      
      {hasRightIcon && (
        <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center space-x-1">
          {clearable && inputValue && (
            <button
              type="button"
              onClick={handleClear}
              className="text-muted hover:text-text p-1 rounded-full hover:bg-gray-100"
              aria-label="Clear input"
            >
              <X className="h-3 w-3" />
            </button>
          )}
          
          {isPasswordInput && (
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="text-muted hover:text-text p-1 rounded-full hover:bg-gray-100"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          )}
          
          {iconPosition === 'right' && Icon && (
            <div className="text-muted">
              {typeof Icon === 'function' ? <Icon className="h-4 w-4" /> : icon}
            </div>
          )}
        </div>
      )}
    </div>
  )
})

// Specialized input variants
export const SearchInput = React.forwardRef((props, ref) => (
  <Input
    type="search"
    icon={Search}
    placeholder="Search..."
    clearable
    {...props}
    ref={ref}
  />
))

Input.displayName = "Input"
SearchInput.displayName = "SearchInput"

export default Input
