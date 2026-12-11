'use client'

import { clsx } from 'clsx'
import { ReactNode } from 'react'

export interface Column<T> {
  key: string
  header: string
  render?: (row: T, index: number) => ReactNode
  className?: string
  headerClassName?: string
  pinned?: boolean
  sortable?: boolean
  width?: string
}

export interface TableProps<T> {
  columns: Column<T>[]
  data: T[]
  keyExtractor: (row: T) => string
  onRowClick?: (row: T) => void
  className?: string
  emptyMessage?: string
  loading?: boolean
  sortColumn?: string
  sortDirection?: 'asc' | 'desc'
  onSort?: (column: string) => void
}

export function Table<T>({
  columns,
  data,
  keyExtractor,
  onRowClick,
  className,
  emptyMessage = 'No data available',
  loading,
  sortColumn,
  sortDirection,
  onSort,
}: TableProps<T>) {
  if (loading) {
    return (
      <div className="table-container">
        <table className="table-base">
          <tbody>
            {Array.from({ length: 5 }).map((_, i) => (
              <tr key={i}>
                {columns.map((col) => (
                  <td key={col.key} className="px-4 py-3">
                    <div className="h-4 bg-base-interactive rounded animate-pulse-soft w-3/4" />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }

  if (data.length === 0) {
    return (
      <div className="table-container">
        <div className="p-12 text-center text-text-muted">
          {emptyMessage}
        </div>
      </div>
    )
  }

  return (
    <div className={clsx('table-container', className)}>
      <table className="table-base" role="grid">
        <thead>
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                className={clsx(
                  'text-label text-text-secondary uppercase tracking-wider bg-base-elevated px-4 py-3 text-left',
                  col.pinned && 'pinned-col',
                  col.sortable && 'cursor-pointer select-none hover:text-text-primary',
                  col.headerClassName
                )}
                style={{ width: col.width, minWidth: col.width }}
                onClick={col.sortable ? () => onSort?.(col.key) : undefined}
                aria-sort={sortColumn === col.key ? (sortDirection === 'asc' ? 'ascending' : 'descending') : 'none'}
              >
                <div className="flex items-center gap-1.5">
                  {col.header}
                  {col.sortable && sortColumn === col.key && (
                    <span className="text-mono-xs text-accent-primary">
                      {sortDirection === 'asc' ? '↑' : '↓'}
                    </span>
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, rowIndex) => (
            <tr
              key={keyExtractor(row)}
              className={clsx(
                'border-t border-border-subtle hover:bg-base-interactive transition-colors',
                onRowClick && 'cursor-pointer'
              )}
              onClick={() => onRowClick?.(row)}
              tabIndex={onRowClick ? 0 : undefined}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onRowClick?.(row) }}
              role={onRowClick ? 'button' : undefined}
              aria-label={onRowClick ? `View details for ${keyExtractor(row)}` : undefined}
            >
              {columns.map((col) => (
                <td
                  key={col.key}
                  className={clsx(
                    'text-body px-4 py-3',
                    col.pinned && 'pinned-col font-mono',
                    col.className
                  )}
                  style={{ width: col.width, minWidth: col.width }}
                >
                  {col.render ? col.render(row, rowIndex) : String((row as Record<string, unknown>)[col.key] ?? '')}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export interface TableToolbarProps {
  searchPlaceholder?: string
  searchValue?: string
  onSearchChange?: (value: string) => void
  filters?: { label: string; options: { value: string; label: string }[]; value: string; onChange: (v: string) => void }[]
  viewToggle?: { current: 'table' | 'grid'; onChange: (v: 'table' | 'grid') => void }
  className?: string
}

export function TableToolbar({
  searchPlaceholder = 'Search...',
  searchValue,
  onSearchChange,
  filters = [],
  viewToggle,
  className,
}: TableToolbarProps) {
  return (
    <div className={clsx('flex flex-col sm:flex-row gap-4 mb-6', className)}>
      <div className="relative flex-1 max-w-md">
        <svg
          className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-text-muted"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          type="search"
          value={searchValue || ''}
          onChange={(e) => onSearchChange?.(e.target.value)}
          placeholder={searchPlaceholder}
          className="input-base pl-10"
          aria-label="Search"
        />
      </div>

      {filters.map((filter, i) => (
        <select
          key={i}
          value={filter.value}
          onChange={(e) => filter.onChange(e.target.value)}
          className="select-base min-w-[160px]"
          aria-label={filter.label}
        >
          {filter.options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      ))}

      {viewToggle && (
        <div className="flex items-center gap-1 bg-base-interactive rounded-lg p-1" role="group" aria-label="View mode">
          <button
            onClick={() => viewToggle.onChange('table')}
            className={clsx(
              'px-3 py-1.5 rounded-md text-body-sm transition-colors',
              viewToggle.current === 'table'
                ? 'bg-base text-text-primary shadow-sm'
                : 'text-text-secondary hover:text-text-primary'
            )}
            aria-pressed={viewToggle.current === 'table'}
            aria-label="Table view"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
          </button>
          <button
            onClick={() => viewToggle.onChange('grid')}
            className={clsx(
              'px-3 py-1.5 rounded-md text-body-sm transition-colors',
              viewToggle.current === 'grid'
                ? 'bg-base text-text-primary shadow-sm'
                : 'text-text-secondary hover:text-text-primary'
            )}
            aria-pressed={viewToggle.current === 'grid'}
            aria-label="Grid view"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
          </button>
        </div>
      )}
    </div>
  )
}