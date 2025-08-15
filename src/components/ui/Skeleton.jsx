import React from 'react'
import { cn } from '../../lib/utils'

const Skeleton = ({ className, variant = 'default', ...props }) => {
  const baseClasses = "animate-pulse bg-gray-200 rounded-md"
  
  const variantClasses = {
    default: "",
    circle: "rounded-full",
    text: "h-4",
    title: "h-6",
    button: "h-10",
    card: "rounded-lg",
    avatar: "rounded-full h-12 w-12",
    image: "aspect-video",
  }
  
  return (
    <div 
      className={cn(
        baseClasses,
        variantClasses[variant] || "",
        className
      )} 
      {...props}
    />
  )
}

// Predefined skeleton layouts
export const CardSkeleton = ({ className }) => (
  <div className={cn("space-y-3", className)}>
    <Skeleton className="h-40 w-full" variant="card" />
    <Skeleton className="h-6 w-3/4" variant="title" />
    <Skeleton className="h-4 w-full" variant="text" />
    <Skeleton className="h-4 w-full" variant="text" />
    <Skeleton className="h-10 w-full" variant="button" />
  </div>
)

export const ProfileSkeleton = ({ className }) => (
  <div className={cn("flex items-center space-x-4", className)}>
    <Skeleton className="h-12 w-12" variant="avatar" />
    <div className="space-y-2">
      <Skeleton className="h-5 w-32" variant="title" />
      <Skeleton className="h-4 w-24" variant="text" />
    </div>
  </div>
)

export const TableRowSkeleton = ({ columns = 4, className }) => (
  <div className={cn("flex space-x-4", className)}>
    {Array(columns).fill(0).map((_, i) => (
      <Skeleton 
        key={i} 
        className={`h-10 ${i === 0 ? 'w-1/6' : 'flex-1'}`} 
        variant="text" 
      />
    ))}
  </div>
)

export const StatsSkeleton = ({ count = 4, className }) => (
  <div className={cn("grid grid-cols-2 md:grid-cols-4 gap-4", className)}>
    {Array(count).fill(0).map((_, i) => (
      <div key={i} className="space-y-2">
        <Skeleton className="h-8 w-8 mx-auto" variant="circle" />
        <Skeleton className="h-6 w-16 mx-auto" variant="title" />
        <Skeleton className="h-4 w-24 mx-auto" variant="text" />
      </div>
    ))}
  </div>
)

export default Skeleton

