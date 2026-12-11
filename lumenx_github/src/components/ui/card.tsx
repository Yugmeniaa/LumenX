'use client'

import { clsx } from 'clsx'
import { ReactNode } from 'react'

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'tool' | 'article' | 'sponsored' | 'gta' | 'featured'
  hover?: boolean
  asChild?: boolean
}

const variantClasses = {
  default: 'bg-base border border-border-subtle rounded-xl',
  tool: 'card-tool',
  article: 'card-article',
  sponsored: 'card-sponsored',
  gta: 'card-gta',
  featured: 'bg-base-elevated border border-accent-primary rounded-2xl p-8 shadow-level-2',
}

export function Card({
  className,
  variant = 'default',
  hover = true,
  asChild = false,
  children,
  ...props
}: CardProps) {
  const Component = asChild ? 'div' : 'div'
  const hoverClass = hover && variant !== 'featured' && variant !== 'sponsored'
    ? 'hover:bg-base-elevated hover:border-accent-primary transition-all duration-fast'
    : ''

  return (
    <Component
      className={clsx(
        'rounded-xl',
        variantClasses[variant],
        hoverClass,
        className
      )}
      {...props}
    >
      {children}
    </Component>
  )
}

export function CardHeader({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={clsx('mb-4', className)} {...props}>
      {children}
    </div>
  )
}

export function CardTitle({ className, children, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3 className={clsx('font-mono text-display-m text-text-primary', className)} {...props}>
      {children}
    </h3>
  )
}

export function CardDescription({ className, children, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p className={clsx('text-body text-text-secondary mt-1', className)} {...props}>
      {children}
    </p>
  )
}

export function CardContent({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={clsx('', className)} {...props}>
      {children}
    </div>
  )
}

export function CardFooter({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={clsx('mt-4 flex items-center gap-2', className)} {...props}>
      {children}
    </div>
  )
}