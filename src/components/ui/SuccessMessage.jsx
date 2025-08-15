import React, { useState, useEffect } from 'react'
import { cn } from '../../lib/utils'
import { CheckCircle, X } from 'lucide-react'
import Button from './Button'

const SuccessMessage = ({
  title = 'Success!',
  message,
  duration = 5000,
  onDismiss,
  action,
  actionText,
  className,
  ...props
}) => {
  const [visible, setVisible] = useState(true)
  
  useEffect(() => {
    if (duration && duration > 0) {
      const timer = setTimeout(() => {
        setVisible(false)
        if (onDismiss) onDismiss()
      }, duration)
      
      return () => clearTimeout(timer)
    }
  }, [duration, onDismiss])
  
  const handleDismiss = () => {
    setVisible(false)
    if (onDismiss) onDismiss()
  }
  
  if (!visible) return null
  
  return (
    <div 
      className={cn(
        "bg-success/10 border border-success/20 rounded-lg p-4 relative animate-fade-in flex items-start",
        className
      )}
      role="alert"
      {...props}
    >
      <div className="flex-shrink-0 mr-3">
        <CheckCircle className="h-5 w-5 text-success" />
      </div>
      
      <div className="flex-1">
        <h4 className="text-success font-medium text-sm">{title}</h4>
        {message && <p className="text-sm mt-1 text-text">{message}</p>}
        
        {action && actionText && (
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={action}
            className="mt-2 text-success hover:bg-success/10"
          >
            {actionText}
          </Button>
        )}
      </div>
      
      <button 
        onClick={handleDismiss}
        className="text-gray-500 hover:text-gray-700 ml-3 flex-shrink-0"
        aria-label="Dismiss"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  )
}

export default SuccessMessage

