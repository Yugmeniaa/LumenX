'use client'

import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { clsx } from 'clsx'
import { Search, ChevronDown, ChevronUp, ExternalLink, Github, FileText, Box, Zap } from 'lucide-react'

export interface CommandPaletteItem {
  id: string
  title: string
  description?: string
  category: 'tools' | 'articles' | 'gta' | 'newsletter' | 'shortcut'
  href: string
  icon?: React.ReactNode
  shortcut?: string
}

interface CommandPaletteProps {
  items: CommandPaletteItem[]
  isOpen: boolean
  onClose: () => void
  onSelect: (item: CommandPaletteItem) => void
}

const CATEGORY_ICONS = {
  tools: <Box className="h-4 w-4" />,
  articles: <FileText className="h-4 w-4" />,
  gta: <Zap className="h-4 w-4" />,
  newsletter: <FileText className="h-4 w-4" />,
  shortcut: <ChevronDown className="h-4 w-4" />,
}

const CATEGORY_LABELS = {
  tools: 'Tools',
  articles: 'Articles',
  gta: 'GTA 6 Tracker',
  newsletter: 'Newsletter',
  shortcut: 'Shortcuts',
}

export function CommandPalette({ items, isOpen, onClose, onSelect }: CommandPaletteProps) {
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLDivElement>(null)

  const filteredItems = items
    .filter((item) => {
      if (!query) return true
      const q = query.toLowerCase()
      return (
        item.title.toLowerCase().includes(q) ||
        item.description?.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      )
    })
    .slice(0, 8)

  useEffect(() => {
    if (isOpen) {
      setQuery('')
      setSelectedIndex(0)
      setTimeout(() => inputRef.current?.focus(), 50)
    }
  }, [isOpen])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return

      switch (e.key) {
        case 'Escape':
          onClose()
          break
        case 'ArrowDown':
          e.preventDefault()
          setSelectedIndex((i) => Math.min(i + 1, filteredItems.length - 1))
          break
        case 'ArrowUp':
          e.preventDefault()
          setSelectedIndex((i) => Math.max(i - 1, 0))
          break
        case 'Enter':
          e.preventDefault()
          if (filteredItems[selectedIndex]) {
            onSelect(filteredItems[selectedIndex])
            onClose()
          }
          break
        case 'k':
          if (e.metaKey || e.ctrlKey) {
            e.preventDefault()
            onClose()
          }
          break
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, filteredItems, onClose, onSelect, selectedIndex])

  if (!isOpen) return null

  const content = (
    <div className="command-palette" role="dialog" aria-modal="true" aria-label="Command palette">
      <div className="command-palette-content">
        <div className="relative p-4 border-b border-border-subtle">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-text-muted" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setSelectedIndex(0)
            }}
            placeholder="Search tools, articles, GTA projects... (⌘K to close)"
            className="w-full bg-base border border-border-subtle rounded-lg pl-12 pr-4 py-3 text-text-primary text-mono-lg placeholder:text-text-muted focus:border-accent-primary focus:ring-2 focus:ring-accent-primary/20 focus:outline-none"
            autoComplete="off"
            spellCheck={false}
            aria-label="Command palette search"
          />
          <kbd className="absolute right-4 top-1/2 -translate-y-1/2 px-2 py-1 text-mono-xs text-text-muted bg-base-interactive rounded border border-border-subtle">
            ⌘K
          </kbd>
        </div>

        <div ref={listRef} className="max-h-[60vh] overflow-y-auto p-2">
          {filteredItems.length === 0 ? (
            <div className="p-8 text-center text-text-muted">
              No results for &quot;{query}&quot;
            </div>
          ) : (
            <>
              {Object.entries(
                filteredItems.reduce((acc, item) => {
                  if (!acc[item.category]) acc[item.category] = []
                  acc[item.category].push(item)
                  return acc
                }, {} as Record<string, CommandPaletteItem[]>)
              ).map(([category, categoryItems]) => (
                <div key={category} className="mb-4 last:mb-0">
                  <div className="flex items-center gap-2 px-2 py-1.5 text-label text-text-muted uppercase tracking-wider">
                    {CATEGORY_ICONS[category as keyof typeof CATEGORY_ICONS]}
                    {CATEGORY_LABELS[category as keyof typeof CATEGORY_LABELS]}
                  </div>
                  <div className="space-y-1">
                    {categoryItems.map((item, idx) => {
                      const globalIdx = filteredItems.indexOf(item)
                      const isSelected = globalIdx === selectedIndex
                      return (
                        <button
                          key={item.id}
                          onClick={() => {
                            onSelect(item)
                            onClose()
                          }}
                          onMouseEnter={() => setSelectedIndex(globalIdx)}
                          className={clsx(
                            'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-colors',
                            isSelected ? 'bg-base-interactive' : 'hover:bg-base-interactive'
                          )}
                          role="option"
                          aria-selected={isSelected}
                        >
                          <span className="flex items-center justify-center w-8 h-8 text-accent-primary">
                            {item.icon || CATEGORY_ICONS[item.category]}
                          </span>
                          <div className="flex-1 min-w-0">
                            <p className="font-mono text-mono text-text-primary truncate">{item.title}</p>
                            {item.description && (
                              <p className="text-body-sm text-text-secondary truncate">{item.description}</p>
                            )}
                          </div>
                          {item.shortcut && (
                            <kbd className="text-mono-xs text-text-muted bg-base px-2 py-0.5 rounded border border-border-subtle">
                              {item.shortcut}
                            </kbd>
                          )}
                          {item.href.startsWith('http') && (
                            <ExternalLink className="h-4 w-4 text-text-muted" aria-hidden="true" />
                          )}
                        </button>
                      )
                    })}
                  </div>
                </div>
              ))}
            </>
          )}
        </div>

        <div className="border-t border-border-subtle p-3 flex items-center justify-between">
          <kbd className="px-2 py-1 text-mono-xs text-text-muted bg-base-interactive rounded border border-border-subtle">
            ⌘K
          </kbd>
          <kbd className="px-2 py-1 text-mono-xs text-text-muted bg-base-interactive rounded border border-border-subtle">
            Esc
          </kbd>
        </div>
      </div>
    </div>
  )

  return createPortal(content, document.body)
}