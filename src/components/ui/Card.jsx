import React from 'react'
import { cn } from '../../lib/utils'
import { cva } from 'class-variance-authority'

const cardVariants = cva(
  "rounded-lg border border-gray-200 bg-surface text-text transition-all duration-250 ease-standard",
  {
    variants: {
      variant: {
        default: "shadow-card hover:shadow-card",
        elevated: "shadow-elevated hover:shadow-elevated",
        interactive: "shadow-card hover:shadow-elevated cursor-pointer transform hover:-translate-y-1",
        flat: "border shadow-none",
      },
      padding: {
        none: "p-0",
        sm: "p-4",
        md: "p-6",
        lg: "p-8",
      }
    },
    defaultVariants: {
      variant: "default",
      padding: "md",
    },
  }
)

const Card = React.forwardRef(({ className, variant, padding, onClick, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(cardVariants({ variant, padding, className }))}
    onClick={onClick}
    {...props}
  />
))

const CardHeader = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex flex-col space-y-1.5 p-6", className)}
    {...props}
  />
))

const CardTitle = React.forwardRef(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn("text-heading", className)}
    {...props}
  />
))

const CardDescription = React.forwardRef(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("text-caption text-muted", className)}
    {...props}
  />
))

const CardContent = React.forwardRef(({ className, noPadding, ...props }, ref) => (
  <div 
    ref={ref} 
    className={cn(noPadding ? "" : "p-6 pt-0", className)} 
    {...props} 
  />
))

const CardFooter = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex items-center p-6 pt-0", className)}
    {...props}
  />
))

// New component for card actions
const CardActions = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex items-center justify-end gap-2 p-6 pt-0", className)}
    {...props}
  />
))

// New component for card image
const CardImage = React.forwardRef(({ src, alt, className, ...props }, ref) => (
  <div className="relative w-full overflow-hidden rounded-t-lg">
    <img
      ref={ref}
      src={src}
      alt={alt || "Card image"}
      className={cn("w-full h-auto object-cover", className)}
      {...props}
    />
  </div>
))

Card.displayName = "Card"
CardHeader.displayName = "CardHeader"
CardTitle.displayName = "CardTitle"
CardDescription.displayName = "CardDescription"
CardContent.displayName = "CardContent"
CardFooter.displayName = "CardFooter"
CardActions.displayName = "CardActions"
CardImage.displayName = "CardImage"

export { 
  Card, 
  CardHeader, 
  CardFooter, 
  CardTitle, 
  CardDescription, 
  CardContent,
  CardActions,
  CardImage
}
