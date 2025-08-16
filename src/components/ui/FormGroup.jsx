import React from 'react'
import { cn } from '../../lib/utils'
import { AlertTriangle } from 'lucide-react'

const FormGroup = ({
  children,
  label,
  htmlFor,
  helperText,
  error,
  required,
  className,
  ...props
}) => {
  const id = htmlFor || React.Children.toArray(children).find(
    child => React.isValidElement(child) && child.type.displayName === 'Input'
  )?.props?.id

  return (
    <div 
      className={cn("space-y-2", className)}
      {...props}
    >
      {label && (
        <label 
          htmlFor={id} 
          className={cn(
            "block text-sm font-medium",
            error ? "text-error" : "text-text"
          )}
        >
          {label}
          {required && <span className="text-error ml-1">*</span>}
        </label>
      )}
      
      {children}
      
      {(helperText || error) && (
        <div className={cn(
          "text-xs flex items-start space-x-1",
          error ? "text-error" : "text-muted"
        )}>
          {error && <AlertTriangle className="h-3 w-3 mt-0.5 flex-shrink-0" />}
          <span>{error || helperText}</span>
        </div>
      )}
    </div>
  )
}

export default FormGroup

