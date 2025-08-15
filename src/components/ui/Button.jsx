import React from 'react'
import { cn } from '../../lib/utils'
import { cva } from 'class-variance-authority'

const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-md text-sm font-medium transition-all duration-250 ease-standard focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98]",
  {
    variants: {
      variant: {
        primary: "bg-primary text-white hover:bg-primary-hover shadow hover:shadow-md",
        secondary: "bg-muted text-white hover:bg-muted/80 shadow hover:shadow-md",
        outline: "border border-gray-300 text-text hover:bg-primary-light hover:border-primary",
        ghost: "text-text hover:bg-gray-100",
        success: "bg-success text-white hover:bg-success/90 shadow hover:shadow-md",
        error: "bg-error text-white hover:bg-error/90 shadow hover:shadow-md",
        warning: "bg-warning text-white hover:bg-warning/90 shadow hover:shadow-md",
      },
      size: {
        sm: "h-9 px-3 py-1 text-xs rounded-md",
        md: "h-10 py-2 px-4 rounded-md",
        lg: "h-12 py-3 px-6 rounded-lg text-base",
        xl: "h-14 py-4 px-8 rounded-lg text-lg",
      },
      fullWidth: {
        true: "w-full",
      },
      withIcon: {
        true: "gap-2",
      }
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
      fullWidth: false,
      withIcon: false,
    },
  }
)

const Button = React.forwardRef(({ 
  className, 
  variant, 
  size, 
  fullWidth,
  withIcon,
  isLoading,
  children,
  ...props 
}, ref) => {
  return (
    <button
      className={cn(buttonVariants({ variant, size, fullWidth, withIcon, className }))}
      disabled={props.disabled || isLoading}
      ref={ref}
      {...props}
    >
      {isLoading ? (
        <div className="flex items-center justify-center">
          <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <span>{typeof children === 'string' ? children : 'Loading...'}</span>
        </div>
      ) : (
        children
      )}
    </button>
  )
})

Button.displayName = "Button"

export default Button
