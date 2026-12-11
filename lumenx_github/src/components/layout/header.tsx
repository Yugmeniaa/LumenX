'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { clsx } from 'clsx'
import { Menu, X, Search, Sun, Moon, Bell, User, LogOut, LayoutGrid, List, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { CommandPalette } from '@/components/ui/command-palette'
import { getCommandPaletteItems } from '@/lib/command-palette-items'

const NAV_ITEMS = [
  { href: '/tools', label: 'Tools' },
  { href: '/news', label: 'News' },
  { href: '/gta6', label: 'GTA 6 Tracker' },
  { href: '/newsletter', label: 'Newsletter' },
] as const

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()
  const userMenuRef = useRef<HTMLDivElement>(null)
  const commandItems = getCommandPaletteItems()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setCommandPaletteOpen(true)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setUserMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <>
      <header
        className={clsx(
          'fixed top-0 left-0 right-0 z-40 h-14 bg-base/80 backdrop-blur-lg border-b border-border-subtle transition-all duration-fast',
          scrolled && 'shadow-level-1'
        )}
        role="banner"
      >
        <div className="section-container h-full flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2 shrink-0" aria-label="LumenX Home">
            <span className="font-mono font-light text-display-m text-text-primary">
              AI<span className="text-accent-primary">.</span>Nexus
            </span>
            <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-accent-primary" aria-hidden="true" />
          </Link>

          <nav className="hidden md:flex items-center gap-1" role="navigation" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={clsx(
                  'px-3 py-2 rounded-lg text-label font-medium transition-colors',
                  pathname === item.href
                    ? 'text-text-primary bg-base-interactive'
                    : 'text-text-secondary hover:text-text-primary hover:bg-base-interactive'
                )}
                aria-current={pathname === item.href ? 'page' : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setCommandPaletteOpen(true)}
              className="gap-1.5"
              aria-label="Open command palette (⌘K)"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="text-mono-xs text-text-muted bg-base-interactive px-1.5 py-0.5 rounded border border-border-subtle">
                ⌘K
              </kbd>
            </Button>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden"
              aria-label="Open menu"
              aria-expanded={mobileMenuOpen}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </Button>

            <Button variant="primary" size="sm" href="/newsletter">Subscribe</Button>
          </div>
        </div>
      </header>

      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden bg-base/95 backdrop-blur-lg flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile menu"
        >
          <div className="flex items-center justify-between p-4 border-b border-border-subtle">
            <span className="font-mono font-light text-display-m text-text-primary">AI<span className="text-accent-primary">.</span>Nexus</span>
            <Button variant="ghost" size="sm" onClick={() => setMobileMenuOpen(false)} aria-label="Close menu">
              <X className="h-5 w-5" aria-hidden="true" />
            </Button>
          </div>
          <nav className="flex-1 p-4 space-y-2" role="navigation" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={clsx(
                  'block px-4 py-3 rounded-lg text-body font-medium transition-colors',
                  pathname === item.href
                    ? 'text-text-primary bg-base-interactive'
                    : 'text-text-secondary hover:text-text-primary hover:bg-base-interactive'
                )}
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-4 border-t border-border-subtle">
              <Button variant="primary" className="w-full" href="/newsletter" onClick={() => setMobileMenuOpen(false)}>Subscribe to Newsletter</Button>
            </div>
          </nav>
        </div>
      )}

      <CommandPalette
        items={commandItems}
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        onSelect={(item) => {
          window.location.href = item.href
        }}
      />
    </>
  )
}