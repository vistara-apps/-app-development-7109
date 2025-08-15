import React from 'react'
import { cn } from '../../lib/utils'
import { cva } from 'class-variance-authority'
import { Info, AlertTriangle, CheckCircle, XCircle, X } from 'lucide-react'

const alertVariants = cva(
  "relative w-full rounded-lg border p-4 animate-fade-in flex items-start gap-3",
  {
    variants: {
      variant: {
        info: "bg-info/10 text-info border-info/20",
        warning: "bg-warning/10 text-warning/90 border-warning/20",
        error: "bg-error/10 text-error/90 border-error/20",
        success: "bg-success/10 text-success/90 border-success/20",
      },
      dismissible: {
        true: "pr-12",
      }
    },
    defaultVariants: {
      variant: "info",
      dismissible: false,
    },
  }
)

const Alert = React.forwardRef(({ 
  className, 
  variant, 
  title,
  dismissible,
  onDismiss,
  children,
  ...props 
}, ref) => {
  const IconComponent = {
    info: Info,
    warning: AlertTriangle,
    error: XCircle,
    success: CheckCircle,
  }[variant || 'info']

  return (
    <div
      ref={ref}
      role="alert"
      className={cn(alertVariants({ variant, dismissible }), className)}
      {...props}
    >
      {IconComponent && (
        <div className="flex-shrink-0 mt-0.5">
          <IconComponent className="h-5 w-5" />
        </div>
      )}
      <div className="flex-1">
        {title && <div className="font-medium mb-1">{title}</div>}
        {children}
      </div>
      {dismissible && onDismiss && (
        <button 
          onClick={onDismiss}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-900"
          aria-label="Dismiss alert"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  )
})

const AlertDescription = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("text-sm [&_p]:leading-relaxed", className)}
    {...props}
  />
))

const AlertTitle = React.forwardRef(({ className, ...props }, ref) => (
  <h5
    ref={ref}
    className={cn("font-medium", className)}
    {...props}
  />
))

Alert.displayName = "Alert"
AlertDescription.displayName = "AlertDescription"
AlertTitle.displayName = "AlertTitle"

export { Alert, AlertDescription, AlertTitle }
