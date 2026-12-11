'use client'

import { useState, useMemo } from 'react'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { gtaProjects, statusOptions, platformOptions } from '@/lib/data/gta6'
import { GTAProject } from '@/lib/data/gta6'
import { formatDate, formatNumber } from '@/lib/utils'
import { Zap, Star, GitFork, Github, ExternalLink, Clock, Eye, Search, Filter, ChevronDown, ArrowRight, ArrowLeft, Globe, Code, Server, Cpu } from 'lucide-react'
import Link from 'next/link'
import { clsx } from 'clsx'

export default function GTA6Page() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [platformFilter, setPlatformFilter] = useState('All')
  const [view, setView] = useState<'grid' | 'list'>('grid')

  const filteredProjects = useMemo(() => {
    return gtaProjects
      .filter((project) => {
        const matchesSearch = !search || 
          project.name.toLowerCase().includes(search.toLowerCase()) ||
          project.description.toLowerCase().includes(search.toLowerCase()) ||
          project.tags.some(t => t.toLowerCase().includes(search.toLowerCase()))
        
        const matchesStatus = statusFilter === 'All' || project.status === statusFilter
        const matchesPlatform = platformFilter === 'All' || project.platform.includes(platformFilter)
        
        return matchesSearch && matchesStatus && matchesPlatform
      })
      .sort((a, b) => b.stars - a.stars)
  }, [search, statusFilter, platformFilter])

  const statusColors: Record<string, string> = {
    active: 'accent-primary',
    stalled: 'semantic-warning',
    completed: 'semantic-success',
    archived: 'text-text-muted',
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 pt-14">
        <div className="section-container py-10">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <Zap className="h-8 w-8 text-accent-primary" />
              <div>
                <h1 className="font-mono font-light text-display-xl text-text-primary">GTA 6 PC Port Tracker</h1>
                <p className="text-body text-text-secondary">Unofficial projects, reverse engineering, and community research</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" href="https://github.com/topics/gta6-port" target="_blank" rel="noopener noreferrer">
                <Github className="h-4 w-4 mr-1" /> GitHub Topic
              </Button>
              <Button variant="ghost" size="sm" href="https://discord.gg/gta6research" target="_blank" rel="noopener noreferrer">
                <Globe className="h-4 w-4 mr-1" /> Discord
              </Button>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <Card variant="default" className="p-4 text-center">
              <div className="font-mono text-display-l text-accent-primary">{gtaProjects.length}</div>
              <div className="text-body-sm text-text-secondary">Tracked Projects</div>
            </Card>
            <Card variant="default" className="p-4 text-center">
              <div className="font-mono text-display-l text-accent-primary">
                {gtaProjects.reduce((sum, p) => sum + p.stars, 0).toLocaleString()}
              </div>
              <div className="text-body-sm text-text-secondary">Total Stars</div>
            </Card>
            <Card variant="default" className="p-4 text-center">
              <div className="font-mono text-display-l text-accent-primary">
                {gtaProjects.reduce((sum, p) => sum + p.contributors, 0)}
              </div>
              <div className="text-body-sm text-text-secondary">Total Contributors</div>
            </Card>
            <Card variant="default" className="p-4 text-center">
              <div className="font-mono text-display-l text-accent-primary">
                {gtaProjects.filter(p => p.status === 'active').length}
              </div>
              <div className="text-body-sm text-text-secondary">Active Projects</div>
            </Card>
          </div>

          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-text-muted" aria-hidden="true" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search projects..."
                className="input-base pl-10"
                aria-label="Search projects"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="select-base min-w-[160px]"
              aria-label="Filter by status"
            >
              {statusOptions.map((status) => (
                <option key={status} value={status}>{status.charAt(0).toUpperCase() + status.slice(1)}</option>
              ))}
            </select>
            <select
              value={platformFilter}
              onChange={(e) => setPlatformFilter(e.target.value)}
              className="select-base min-w-[160px]"
              aria-label="Filter by platform"
            >
              {platformOptions.map((platform) => (
                <option key={platform} value={platform}>{platform}</option>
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
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {filteredProjects.map((project) => (
                <article key={project.id} className="card-gta group">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-mono text-display-m text-text-primary truncate group-hover:text-accent-primary transition-colors">
                        <Link href={`/gta6/${project.slug}`}>{project.name}</Link>
                      </h3>
                      <p className="text-body-sm text-text-secondary mt-1 truncate">{project.description}</p>
                    </div>
                    <Badge variant="gta-status" style={{ background: `rgba(0, 212, 170, 0.08)`, color: statusColors[project.status] }}>
                      {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
                    </Badge>
                  </div>
                  
                  <div className="flex items-center gap-4 text-body-sm text-text-muted mb-4">
                    <span className="flex items-center gap-1 font-mono text-mono-xs">
                      <Star className="h-3 w-3" /> {formatNumber(project.stars)}
                    </span>
                    <span className="flex items-center gap-1 font-mono text-mono-xs">
                      <GitFork className="h-3 w-3" /> {formatNumber(project.forks)}
                    </span>
                    <span className="flex items-center gap-1 font-mono text-mono-xs">
                      <Eye className="h-3 w-3" /> {project.contributors} contributors
                    </span>
                  </div>

                  <div className="mb-4">
                    <div className="flex items-center justify-between text-body-sm text-text-muted mb-1">
                      <span>Overall Progress</span>
                      <span className="font-mono text-mono text-accent-primary">{project.progress.overall}%</span>
                    </div>
                    <div className="h-2 bg-base-interactive rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-accent-primary rounded-full transition-all duration-500" 
                        style={{ width: `${project.progress.overall}%` }}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 mb-4 text-center">
                    <div className="p-2 bg-base-elevated rounded-lg">
                      <div className="font-mono text-mono text-accent-primary">{project.progress.rendering}%</div>
                      <div className="text-body-sm text-text-muted">Rendering</div>
                    </div>
                    <div className="p-2 bg-base-elevated rounded-lg">
                      <div className="font-mono text-mono text-accent-primary">{project.progress.physics}%</div>
                      <div className="text-body-sm text-text-muted">Physics</div>
                    </div>
                    <div className="p-2 bg-base-elevated rounded-lg">
                      <div className="font-mono text-mono text-accent-primary">{project.progress.gameplay}%</div>
                      <div className="text-body-sm text-text-muted">Gameplay</div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.language.slice(0, 4).map((lang) => (
                      <Badge variant="pricing" key={lang} className="text-mono-xs">{lang}</Badge>
                    ))}
                    {project.language.length > 4 && <Badge variant="pricing" className="text-mono-xs">+{project.language.length - 4}</Badge>}
                  </div>

                  <div className="flex items-center gap-2 pt-4 border-t border-border-subtle">
                    <Button variant="ghost" size="sm" href={`/gta6/${project.slug}`} className="flex-1">
                      View Details <ArrowRight className="h-3 w-3 ml-1" />
                    </Button>
                    <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="text-accent-primary hover:underline" aria-label={`View ${project.name} on GitHub`}>
                      <Github className="h-4 w-4" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredProjects.map((project) => (
                <article key={project.id} className="card-gta group flex flex-col lg:flex-row gap-6 p-6">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-mono text-display-m text-text-primary group-hover:text-accent-primary transition-colors">
                          <Link href={`/gta6/${project.slug}`}>{project.name}</Link>
                        </h3>
                        <p className="text-body-sm text-text-secondary mt-1">{project.description}</p>
                      </div>
                      <Badge variant="gta-status" style={{ background: `rgba(0, 212, 170, 0.08)`, color: statusColors[project.status] }}>
                        {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-body-sm text-text-muted mb-3">
                      <span className="flex items-center gap-1 font-mono text-mono-xs">
                        <Star className="h-3 w-3" /> {formatNumber(project.stars)}
                      </span>
                      <span className="flex items-center gap-1 font-mono text-mono-xs">
                        <GitFork className="h-3 w-3" /> {formatNumber(project.forks)}
                      </span>
                      <span className="flex items-center gap-1 font-mono text-mono-xs">
                        <Eye className="h-3 w-3" /> {project.contributors} contributors
                      </span>
                      <span className="flex items-center gap-1 font-mono text-mono-xs">
                        <Code className="h-3 w-3" /> {project.language.slice(0, 3).join(', ')}
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-2 mb-3">
                      <div className="p-2 bg-base-elevated rounded-lg">
                        <div className="font-mono text-mono text-accent-primary">{project.progress.rendering}%</div>
                        <div className="text-body-sm text-text-muted">Rendering</div>
                      </div>
                      <div className="p-2 bg-base-elevated rounded-lg">
                        <div className="font-mono text-mono text-accent-primary">{project.progress.physics}%</div>
                        <div className="text-body-sm text-text-muted">Physics</div>
                      </div>
                      <div className="p-2 bg-base-elevated rounded-lg">
                        <div className="font-mono text-mono text-accent-primary">{project.progress.gameplay}%</div>
                        <div className="text-body-sm text-text-muted">Gameplay</div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 lg:ml-auto lg:flex-col lg:items-end">
                    <Button variant="ghost" size="sm" href={`/gta6/${project.slug}`} className="w-full lg:w-auto">
                      Details <ArrowRight className="h-3 w-3 ml-1" />
                    </Button>
                    <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="text-accent-primary hover:underline flex items-center gap-1 text-body-sm" aria-label={`View ${project.name} on GitHub`}>
                      <Github className="h-4 w-4" /> Repo
                    </a>
                  </div>
                </article>
              ))}
            </div>
          )}

          <div className="mt-8 text-center text-body-sm text-text-muted">
            Showing {filteredProjects.length} of {gtaProjects.length} projects
          </div>

          {/* Disclaimer */}
          <Card variant="default" className="mt-10 border-semantic-warning/30">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <Zap className="h-6 w-6 text-semantic-warning flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-mono text-headline-s text-text-primary mb-2">Important Disclaimer</h3>
                  <p className="text-body text-text-secondary">
                    These are <strong>unofficial community projects</strong> — not affiliated with Rockstar Games or Take-Two Interactive. 
                    They are reverse engineering efforts for educational and research purposes. 
                    <strong>No leaked source code or assets are hosted here.</strong> All projects require legitimate game ownership when GTA 6 releases on PC.
                    Respect intellectual property. Support the official release.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  )
}