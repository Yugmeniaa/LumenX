'use client'

import { useState, useMemo } from 'react'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { articles, categories as articleCategories } from '@/lib/data/articles'
import { Article } from '@/lib/data/articles'
import { formatDate, formatRelativeTime } from '@/lib/utils'
import { FileText, Clock, Search, Filter, ChevronDown, ExternalLink, ArrowRight, Mail, Rss } from 'lucide-react'
import Link from 'next/link'
import { clsx } from 'clsx'

export default function NewsPage() {
  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('All')
  const [view, setView] = useState<'grid' | 'list'>('grid')

  const filteredArticles = useMemo(() => {
    return articles
      .filter((article) => {
        const matchesSearch = !search || 
          article.title.toLowerCase().includes(search.toLowerCase()) ||
          article.description.toLowerCase().includes(search.toLowerCase()) ||
          article.tags.some(t => t.toLowerCase().includes(search.toLowerCase()))
        
        const matchesCategory = categoryFilter === 'All' || article.category === categoryFilter.toLowerCase()
        
        return matchesSearch && matchesCategory
      })
      .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
  }, [search, categoryFilter])

  const categoryOptions = ['All', ...articleCategories.slice(1)]

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 pt-14">
        <div className="section-container py-10">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="font-mono font-light text-display-xl text-text-primary mb-2">News & Analysis</h1>
              <p className="text-body-lg text-text-secondary">
                Deep dives, benchmarks, and comparisons from practitioners. No press releases rewritten.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" href="/newsletter">
                <Mail className="h-4 w-4 mr-1" /> Newsletter
              </Button>
              <Button variant="ghost" size="sm" href="/rss.xml" target="_blank" rel="noopener noreferrer">
                <Rss className="h-4 w-4 mr-1" /> RSS
              </Button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-text-muted" aria-hidden="true" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search articles..."
                className="input-base pl-10"
                aria-label="Search articles"
              />
            </div>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="select-base min-w-[180px]"
              aria-label="Filter by category"
            >
              {categoryOptions.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            <div className="flex items-center gap-1 bg-base-interactive rounded-lg p-1" role="group" aria-label="View mode">
              <button
                onClick={() => setView('grid')}
                className={clsx(
                  'px-3 py-1.5 rounded-md text-body-sm transition-colors',
                  view === 'grid'
                    ? 'bg-base text-text-primary shadow-sm'
                    : 'text-text-secondary hover:text-text-primary'
                )}
                aria-pressed={view === 'grid'}
                aria-label="Grid view"
              >
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
              </button>
              <button
                onClick={() => setView('list')}
                className={clsx(
                  'px-3 py-1.5 rounded-md text-body-sm transition-colors',
                  view === 'list'
                    ? 'bg-base text-text-primary shadow-sm'
                    : 'text-text-secondary hover:text-text-primary'
                )}
                aria-pressed={view === 'list'}
                aria-label="List view"
              >
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>

          {view === 'grid' ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredArticles.map((article) => (
                <article key={article.id} className="card-article group">
                  <div className="flex items-center gap-2 mb-3">
                    <Badge variant="category" className="text-body-sm">
                      {article.category.charAt(0).toUpperCase() + article.category.slice(1)}
                    </Badge>
                    {article.featured && <Badge variant="beta">Featured</Badge>}
                    {article.sponsored && <Badge variant="sponsored">Sponsored</Badge>}
                  </div>
                  <h2 className="font-mono text-display-m text-text-primary mb-3 line-clamp-2 group-hover:text-accent-primary transition-colors">
                    <Link href={`/news/${article.slug}`}>{article.title}</Link>
                  </h2>
                  <p className="text-body text-text-secondary mb-4 line-clamp-3">{article.description}</p>
                  <div className="flex items-center justify-between pt-4 border-t border-border-subtle">
                    <div className="flex items-center gap-3 text-body-sm text-text-muted">
                      <span className="flex items-center gap-1">
                        <img 
                          src={article.author.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${article.author.name}`} 
                          alt="" 
                          className="w-5 h-5 rounded-full" 
                        />
                        {article.author.name}
                        {article.author.verified && <span className="text-accent-primary">✓</span>}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" /> {article.readingTime} min
                      </span>
                    </div>
                    <span className="font-mono text-mono text-accent-primary">
                      {formatDate(article.publishedAt)}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredArticles.map((article) => (
                <article key={article.id} className="card-article group flex flex-col sm:flex-row gap-6 p-6">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="category" className="text-body-sm">
                        {article.category.charAt(0).toUpperCase() + article.category.slice(1)}
                      </Badge>
                      {article.featured && <Badge variant="beta">Featured</Badge>}
                      {article.sponsored && <Badge variant="sponsored">Sponsored</Badge>}
                    </div>
                    <h2 className="font-mono text-display-m text-text-primary mb-2 line-clamp-2 group-hover:text-accent-primary transition-colors">
                      <Link href={`/news/${article.slug}`}>{article.title}</Link>
                    </h2>
                    <p className="text-body text-text-secondary mb-3 line-clamp-2">{article.description}</p>
                    <div className="flex items-center gap-4 text-body-sm text-text-muted">
                      <span className="flex items-center gap-1">
                        <img 
                          src={article.author.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${article.author.name}`} 
                          alt="" 
                          className="w-5 h-5 rounded-full" 
                        />
                        {article.author.name}
                        {article.author.verified && <span className="text-accent-primary">✓</span>}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" /> {article.readingTime} min
                      </span>
                      <span className="font-mono text-mono text-accent-primary">{formatDate(article.publishedAt)}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 sm:ml-auto">
                    <Button variant="ghost" size="sm" href={`/news/${article.slug}`}>Read <ArrowRight className="h-3 w-3 ml-1" /></Button>
                  </div>
                </article>
              ))}
            </div>
          )}

          <div className="mt-8 text-center text-body-sm text-text-muted">
            Showing {filteredArticles.length} of {articles.length} articles
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}