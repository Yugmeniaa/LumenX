'use client'

import { clsx } from 'clsx'

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'category' | 'pricing' | 'verified' | 'sponsored' | 'beta' | 'deprecated' | 'gta-status'
  size?: 'xs' | 'sm' | 'md'
}

const variantClasses = {
  category: 'badge-category',
  pricing: 'badge-pricing',
  verified: 'badge-verified',
  sponsored: 'badge-sponsored',
  beta: 'badge-beta',
  deprecated: 'badge-deprecated',
  'gta-status': 'badge-gta-status',
}

const sizeClasses = {
  xs: 'text-mono-xs px-1.5 py-0',
  sm: 'text-mono-xs px-2 py-0.5',
  md: 'text-body-sm px-2.5 py-1',
}

export function Badge({ className, variant = 'category', size = 'sm', children, ...props }: BadgeProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1 font-mono rounded',
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      {...props}
    >
      {children}
    </span>
  )
}