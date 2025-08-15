import React from 'react'
import { cn } from '../../lib/utils'
import Button from './Button'

const EmptyState = ({
  icon: Icon,
  title,
  description,
  action,
  actionText,
  actionIcon,
  actionVariant = 'outline',
  className,
  ...props
}) => {
  return (
    <div 
      className={cn(
        "flex flex-col items-center justify-center text-center p-8 bg-gray-50 rounded-lg border border-gray-100",
        className
      )}
      {...props}
    >
      {Icon && (
        <div className="mb-4">
          <Icon className="h-12 w-12 text-muted" />
        </div>
      )}
      
      {title && (
        <h3 className="text-lg font-medium text-text mb-2">{title}</h3>
      )}
      
      {description && (
        <p className="text-sm text-muted max-w-md mb-6">{description}</p>
      )}
      
      {action && actionText && (
        <Button 
          onClick={action} 
          variant={actionVariant}
          withIcon={!!actionIcon}
        >
          {actionIcon && actionIcon}
          {actionText}
        </Button>
      )}
    </div>
  )
}

export default EmptyState

