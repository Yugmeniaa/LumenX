import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: string | Date, options?: Intl.DateTimeFormatOptions): string {
  const d = typeof date === 'string' ? new Date(date) : date
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    ...options,
  })
}

export function formatRelativeTime(date: string | Date): string {
  const d = typeof date === 'string' ? new Date(date) : date
  const now = new Date()
  const diffMs = now.getTime() - d.getTime()
  const diffSecs = Math.floor(diffMs / 1000)
  const diffMins = Math.floor(diffSecs / 60)
  const diffHours = Math.floor(diffMins / 60)
  const diffDays = Math.floor(diffHours / 24)

  if (diffSecs < 60) return 'just now'
  if (diffMins < 60) return `${diffMins}m ago`
  if (diffHours < 24) return `${diffHours}h ago`
  if (diffDays < 7) return `${diffDays}d ago`
  return formatDate(d)
}

export function formatNumber(num: number): string {
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`
  if (num >= 1_000) return `${(num / 1_000).toFixed(1)}k`
  return num.toString()
}

export function readingTime(text: string): number {
  const wordsPerMinute = 200
  const words = text.trim().split(/\s+/).length
  return Math.ceil(words / wordsPerMinute)
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function truncate(text: string, length: number): string {
  if (text.length <= length) return text
  return text.slice(0, length).trim() + '...'
}

export function getDomain(url: string): string {
  try {
    return new URL(url).hostname.replace('www.', '')
  } catch {
    return url
  }
}

export function getCategoryColor(category: string): string {
  const colors: Record<string, string> = {
    'Code Generation': 'accent-primary',
    'Foundation Models': 'semantic-warning',
    'Agent Frameworks': 'semantic-sponsored',
    'Vector Databases': 'semantic-success',
    'Local LLMs': 'text-text-secondary',
    'Auth & Identity': 'semantic-danger',
    'Databases': 'accent-primary',
    'Background Jobs': 'semantic-warning',
    'Audio & Voice': 'semantic-sponsored',
    'ML Infrastructure': 'semantic-success',
  }
  return colors[category] || 'accent-primary'
}

export function getPricingColor(pricing: string): string {
  const colors: Record<string, string> = {
    free: 'semantic-success',
    freemium: 'accent-primary',
    paid: 'semantic-warning',
    custom: 'semantic-sponsored',
  }
  return colors[pricing] || 'text-text-secondary'
}

export function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    active: 'accent-primary',
    stalled: 'semantic-warning',
    completed: 'semantic-success',
    archived: 'text-text-muted',
  }
  return colors[status] || 'accent-primary'
}

export function debounce<T extends (...args: unknown[]) => unknown>(
  fn: T,
  ms: number
): (...args: Parameters<T>) => void {
  let timeoutId: ReturnType<typeof setTimeout>
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId)
    timeoutId = setTimeout(() => fn(...args), ms)
  }
}

export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}