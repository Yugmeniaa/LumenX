'use client'

import { useState, useMemo } from 'react'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Table, TableToolbar, Column } from '@/components/ui/table'
import { Input } from '@/components/ui/input'
import { tools, categories, pricingOptions } from '@/lib/data/tools'
import { Tool } from '@/lib/data/tools'
import { formatNumber, getCategoryColor, getPricingColor } from '@/lib/utils'
import { Box, Search, Filter, ChevronDown, ExternalLink, Star, Clock, Tag, DollarSign, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { clsx } from 'clsx'

const COLUMNS: Column<Tool>[] = [
  {
    key: 'name',
    header: 'Tool',
    pinned: true,
    width: '280px',
    sortable: true,
    render: (tool) => (
      <Link href={`/tools/${tool.slug}`} className="flex items-start gap-3 group">
        <div className="w-10 h-10 rounded-lg bg-base-elevated border border-border-subtle flex items-center justify-center flex-shrink-0">
          <Box className="h-5 w-5 text-accent-primary" />
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="font-mono text-mono text-text-primary group-hover:text-accent-primary transition-colors">{tool.name}</span>
            {tool.sponsored && <Badge variant="sponsored">Sponsored</Badge>}
            {tool.verified && <Badge variant="verified"><Star className="h-3 w-3" /> Verified</Badge>}
            {tool.featured && <Badge variant="beta">Featured</Badge>}
          </div>
          <p className="text-body-sm text-text-secondary truncate max-w-xs">{tool.description}</p>
        </div>
      </Link>
    ),
  },
  {
    key: 'category',
    header: 'Category',
    width: '160px',
    sortable: true,
    render: (tool) => (
      <Badge variant="category" className="text-mono-xs">{tool.category}</Badge>
    ),
  },
  {
    key: 'pricing',
    header: 'Pricing',
    width: '140px',
    sortable: true,
    render: (tool) => (
      <Badge variant="pricing" className="text-mono-xs">
        {tool.pricing.charAt(0).toUpperCase() + tool.pricing.slice(1)}
        {tool.priceDetails && <span className="ml-1 text-text-muted">({tool.priceDetails})</span>}
      </Badge>
    ),
  },
  {
    key: 'tags',
    header: 'Tags',
    width: '200px',
    render: (tool) => (
      <div className="flex flex-wrap gap-1">
        {tool.tags.slice(0, 4).map((tag) => (
          <Badge variant="pricing" key={tag} className="text-mono-xs">{tag}</Badge>
        ))}
        {tool.tags.length > 4 && <Badge variant="pricing" className="text-mono-xs">+{tool.tags.length - 4}</Badge>}
      </div>
    ),
  },
  {
    key: 'bestFor',
    header: 'Best For',
    width: '220px',
    render: (tool) => (
      <div className="flex flex-wrap gap-1">
        {tool.bestFor.slice(0, 2).map((useCase) => (
          <Badge variant="category" key={useCase} className="text-mono-xs">{useCase}</Badge>
        ))}
        {tool.bestFor.length > 2 && <Badge variant="category" className="text-mono-xs">+{tool.bestFor.length - 2}</Badge>}
      </div>
    ),
  },
  {
    key: 'metrics',
    header: 'Latency',
    width: '120px',
    sortable: true,
    render: (tool) => (
      <span className="font-mono text-mono text-text-secondary">
        {tool.metrics?.latency || '—'}
      </span>
    ),
  },
  {
    key: 'actions',
    header: '',
    width: '100px',
    pinned: true,
    render: (tool) => (
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="sm" href={`/tools/${tool.slug}`} className="text-body-sm">Details</Button>
        <a href={tool.website} target="_blank" rel="noopener noreferrer" className="text-accent-primary hover:underline text-body-sm" aria-label={`Visit ${tool.name}`}>
          <ExternalLink className="h-4 w-4" />
        </a>
      </div>
    ),
  },
]

export default function ToolsPage() {
  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('All')
  const [pricingFilter, setPricingFilter] = useState('All')
  const [view, setView] = useState<'table' | 'grid'>('table')
  const [sortColumn, setSortColumn] = useState<string>('name')
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc')

  const filteredTools = useMemo(() => {
    return tools.filter((tool) => {
      const matchesSearch = !search || 
        tool.name.toLowerCase().includes(search.toLowerCase()) ||
        tool.description.toLowerCase().includes(search.toLowerCase()) ||
        tool.tags.some(t => t.toLowerCase().includes(search.toLowerCase())) ||
        tool.category.toLowerCase().includes(search.toLowerCase())
      
      const matchesCategory = categoryFilter === 'All' || tool.category === categoryFilter
      const matchesPricing = pricingFilter === 'All' || tool.pricing === pricingFilter
      
      return matchesSearch && matchesCategory && matchesPricing
    }).sort((a, b) => {
      let aVal: string | number = ''
      let bVal: string | number = ''
      
      switch (sortColumn) {
        case 'name':
          aVal = a.name.toLowerCase()
          bVal = b.name.toLowerCase()
          break
        case 'category':
          aVal = a.category
          bVal = b.category
          break
        case 'pricing':
          const pricingOrder = { free: 0, freemium: 1, paid: 2, custom: 3 }
          aVal = pricingOrder[a.pricing as keyof typeof pricingOrder] ?? 4
          bVal = pricingOrder[b.pricing as keyof typeof pricingOrder] ?? 4
          break
        case 'metrics':
          aVal = a.metrics?.latency || 'zzz'
          bVal = b.metrics?.latency || 'zzz'
          break
        default:
          return 0
      }
      
      if (aVal < bVal) return sortDirection === 'asc' ? -1 : 1
      if (aVal > bVal) return sortDirection === 'asc' ? 1 : -1
      return 0
    })
  }, [search, categoryFilter, pricingFilter, sortColumn, sortDirection])

  const handleSort = (column: string) => {
    if (sortColumn === column) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')
    } else {
      setSortColumn(column)
      setSortDirection('asc')
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 pt-14">
        <div className="section-container py-10">
          <div className="mb-8">
            <h1 className="font-mono font-light text-display-xl text-text-primary mb-2">Tools Directory</h1>
            <p className="text-body-lg text-text-secondary">
              Search and filter 500+ verified AI tools. No affiliate links in organic results — sponsored listings clearly marked.
            </p>
          </div>

          <TableToolbar
            searchPlaceholder="Search tools by name, description, tags..."
            searchValue={search}
            onSearchChange={setSearch}
            filters={[
              { label: 'Category', options: categories.map(c => ({ value: c, label: c })), value: categoryFilter, onChange: setCategoryFilter },
              { label: 'Pricing', options: pricingOptions.map(p => ({ value: p, label: p.charAt(0).toUpperCase() + p.slice(1) })), value: pricingFilter, onChange: setPricingFilter },
            ]}
            viewToggle={{ current: view, onChange: setView }}
          />

          {view === 'table' ? (
            <Table
              columns={COLUMNS}
              data={filteredTools}
              keyExtractor={(t) => t.id}
              sortColumn={sortColumn}
              sortDirection={sortDirection}
              onSort={handleSort}
              emptyMessage="No tools match your filters"
            />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filteredTools.map((tool) => (
                <article key={tool.id} className="card-tool group">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-10 h-10 rounded-lg bg-base-elevated border border-border-subtle flex items-center justify-center flex-shrink-0">
                      <Box className="h-5 w-5 text-accent-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <h3 className="font-mono text-mono text-text-primary group-hover:text-accent-primary transition-colors truncate">{tool.name}</h3>
                        {tool.sponsored && <Badge variant="sponsored">Sponsored</Badge>}
                        {tool.verified && <Badge variant="verified"><Star className="h-3 w-3" /> Verified</Badge>}
                      </div>
                      <p className="text-body-sm text-text-secondary truncate">{tool.category}</p>
                    </div>
                  </div>
                  <p className="text-body-sm text-text-secondary mb-3 line-clamp-2">{tool.description}</p>
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {tool.bestFor.slice(0, 3).map((useCase) => (
                      <Badge variant="category" key={useCase} className="text-mono-xs">{useCase}</Badge>
                    ))}
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-border-subtle">
                    <div className="flex items-center gap-2 text-body-sm text-text-muted">
                      <Badge variant="pricing" className="text-mono-xs">{tool.pricing}</Badge>
                      {tool.metrics && (
                        <span className="flex items-center gap-1 font-mono text-mono-xs">
                          <Clock className="h-3 w-3" /> {tool.metrics.latency}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-1">
                      <Button variant="ghost" size="sm" href={`/tools/${tool.slug}`} className="text-body-sm">Details</Button>
                      <a href={tool.website} target="_blank" rel="noopener noreferrer" className="text-accent-primary hover:underline" aria-label={`Visit ${tool.name}`}>
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          <div className="mt-8 text-center text-body-sm text-text-muted">
            Showing {filteredTools.length} of {tools.length} tools
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}