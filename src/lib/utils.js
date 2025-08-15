import { clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

export function formatDuration(seconds) {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return `${mins}:${secs.toString().padStart(2, '0')}`
}

export function formatDate(date) {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date))
}

export function getSubscriptionLimits(tier) {
  const limits = {
    free: { clips: 5, storage: 1024 * 1024 * 100 }, // 100MB
    pro: { clips: 50, storage: 1024 * 1024 * 1024 * 5 }, // 5GB
    premium: { clips: Infinity, storage: Infinity }
  }
  return limits[tier] || limits.free
}