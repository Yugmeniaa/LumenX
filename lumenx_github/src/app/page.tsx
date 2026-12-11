import { Metadata } from 'next'
import Link from 'next/link'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { tools } from '@/lib/data/tools'
import { articles } from '@/lib/data/articles'
import { gtaProjects } from '@/lib/data/gta6'
import { formatDate, formatNumber } from '@/lib/utils'
import { ArrowRight, Zap, FileText, Box, Mail, ExternalLink, Github, Star, Clock, Eye } from 'lucide-react'

export const metadata: Metadata = {
  title: 'LumenX — Tools, News & Deep Dives for AI Practitioners',
  description: 'The definitive AI platform for practitioners. Search 500+ verified tools, read expert analysis, track GTA 6 PC ports. No marketing fluff — just signal.',
}

const FEATURED_TOOLS = tools.filter(t => t.featured).slice(0, 3)
const LATEST_ARTICLES = articles.filter(a => !a.sponsored).slice(0, 3)
const FEATURED_GTA = gtaProjects.filter(p => p.featured).slice(0, 3)

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 pt-14">
        {/* Hero Section */}
        <section className="relative py-16 lg:py-24 overflow-hidden">
          <div className="section-container">
            <div className="max-w-3xl mx-auto text-center">
              <Badge variant="category" className="mb-6 inline-block" style={{ background: 'rgba(0, 212, 170, 0.08)' }}>
                <span className="mr-1">⚡</span>
                Now tracking GTA 6 PC port projects
              </Badge>
              <h1 className="font-mono font-light text-display-xl text-text-primary mb-6 text-balance">
                AI<span className="text-accent-primary">.</span>Nexus
              </h1>
              <p className="text-body-lg text-text-secondary mb-8 max-w-2xl mx-auto leading-relaxed">
                The definitive platform for AI practitioners. Search 500+ verified tools, read expert analysis, 
                track GTA 6 PC ports. No marketing fluff — just signal.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
                <Button size="lg" onClick={() => window.location.href='/tools'}">Explore Tools Directory</Button>
                <Button variant="secondary" size="lg" onClick={() => window.location.href='/news'}">Read Latest Analysis</Button>
              </div>
              <div className="flex items-center justify-center gap-8 text-body-sm text-text-muted">
                <div className="flex items-center gap-2">
                  <Box className="h-4 w-4 text-accent-primary" />
                  <span>500+ Tools</span>
                </div>
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-accent-primary" />
                  <span>50+ Deep Dives</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="h-4 w-4 text-accent-primary" />
                  <span>8 GTA 6 Projects</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-accent-primary" />
                  <span>15k+ Practitioners</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Tools */}
        <section className="py-16 border-t border-border-subtle">
          <div className="section-container">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="font-mono font-medium text-display-l text-text-primary">Featured Tools</h2>
                <p className="text-body text-text-secondary mt-1">Hand-picked by practitioners for daily workflows</p>
              </div>
              <Button variant="ghost" size="sm" onClick={() => window.location.href='/tools'}">
                View All <ArrowRight className="h-4 w-4 ml-1" />
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {FEATURED_TOOLS.map((tool) => (
                <article key={tool.id} className="card-tool group">
                  <div className="flex items-start gap-3 mb-4">
                    <div className="w-12 h-12 rounded-lg bg-base-elevated border border-border-subtle flex items-center justify-center flex-shrink-0">
                      <Box className="h-6 w-6 text-accent-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-mono text-display-m text-text-primary truncate">{tool.name}</h3>
                        {tool.sponsored && <Badge variant="sponsored">Sponsored</Badge>}
                        {tool.verified && <Badge variant="verified"><Star className="h-3 w-3" /> Verified</Badge>}
                        {tool.featured && <Badge variant="beta">Featured</Badge>}
                      </div>
                      <p className="text-body-sm text-text-secondary truncate">{tool.description}</p>
                    </div>
                  </div>
                  <p className="text-body text-text-secondary mb-4 line-clamp-2">{tool.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {tool.bestFor.slice(0, 3).map((useCase) => (
                      <Badge variant="category" key={useCase} className="text-mono-xs">{useCase}</Badge>
                    ))}
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-border-subtle">
                    <div className="flex items-center gap-4 text-body-sm text-text-muted">
                      <span className="flex items-center gap-1">
                        <Badge variant="pricing">{tool.pricing.charAt(0).toUpperCase() + tool.pricing.slice(1)}</Badge>
                      </span>
                      {tool.metrics && (
                        <span className="flex items-center gap-1 font-mono text-mono-xs">
                          <Clock className="h-3 w-3" /> {tool.metrics.latency}
                        </span>
                      )}
                    </div>
                    <Button variant="ghost" size="sm" onClick={() => window.location.href=`/tools/${tool.slug}`} className="w-auto">
                      Details <ArrowRight className="h-3 w-3 ml-1" />
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Latest Analysis */}
        <section className="py-16 border-t border-border-subtle">
          <div className="section-container">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="font-mono font-medium text-display-l text-text-primary">Latest Analysis</h2>
                <p className="text-body text-text-secondary mt-1">Deep dives, benchmarks, and comparisons from practitioners</p>
              </div>
              <Button variant="ghost" size="sm" onClick={() => window.location.href='/news'}">View All <ArrowRight className="h-4 w-4 ml-1" /></Button>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {LATEST_ARTICLES.map((article) => (
                <article key={article.id} className="card-article group">
                  <div className="flex items-center gap-2 mb-3">
                    <Badge variant="category" className="text-body-sm">
                      {article.category.charAt(0).toUpperCase() + article.category.slice(1)}
                    </Badge>
                    {article.featured && <Badge variant="beta">Featured</Badge>}
                    {article.sponsored && <Badge variant="sponsored">Sponsored</Badge>}
                  </div>
                  <h3 className="font-mono text-display-m text-text-primary mb-3 line-clamp-2 group-hover:text-accent-primary transition-colors">
                    <a href={`/news/${article.slug}`} className="hover:text-accent-primary transition-colors">{article.title}</a>
                  </h3>
                  <p className="text-body text-text-secondary mb-4 line-clamp-3">{article.description}</p>
                  <div className="flex items-center justify-between">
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
          </div>
        </section>

        {/* GTA 6 Tracker */}
        <section className="py-16 border-t border-border-subtle bg-base-elevated/30">
          <div className="section-container">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <Zap className="h-6 w-6 text-accent-primary" />
                <div>
                  <h2 className="font-mono font-medium text-display-l text-text-primary">GTA 6 PC Port Tracker</h2>
                  <p className="text-body text-text-secondary">Unofficial projects, reverse engineering, and community research</p>
                </div>
              </div>
              <Button variant="ghost" size="sm" onClick={() => window.location.href='/gta6'}">View All Projects <ArrowRight className="h-4 w-4 ml-1" /></Button>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {FEATURED_GTA.map((project) => (
                <article key={project.id} className="card-gta group">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-mono text-display-m text-text-primary truncate group-hover:text-accent-primary transition-colors">
                        <a href={`/gta6/${project.slug}`}>{project.name}</a>
                      </h3>
                      <p className="text-body-sm text-text-secondary mt-1 truncate">{project.description}</p>
                    </div>
                    <Badge variant="gta-status" style={{ background: `rgba(0, 212, 170, 0.08)`, color: 'accent-primary' }}>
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

                  <div className="flex items-center gap-2 pt-4 border-t border-border-subtle">
                    {project.language.slice(0, 3).map((lang) => (
                      <Badge variant="pricing" key={lang} className="text-mono-xs">{lang}</Badge>
                    ))}
                    <Button variant="ghost" size="sm" onClick={() => window.location.href=`/gta6/${project.slug}`} className="ml-auto">
                      Details <ArrowRight className="h-3 w-3 ml-1" />
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter */}
        <section className="py-16 border-t border-border-subtle">
          <div className="section-container">
            <div className="max-w-2xl mx-auto text-center">
              <Mail className="h-10 w-10 text-accent-primary mx-auto mb-6" />
              <h2 className="font-mono font-medium text-display-l text-text-primary mb-4">LumenX Digest</h2>
              <p className="text-body-lg text-text-secondary mb-8">
                Weekly curation: 5 tools worth your time, 3 articles that change how you think, 1 contrarian take. 
                No spam, unsubscribe anytime.
              </p>
              <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" action="/newsletter" method="POST">
                <input
                  type="email"
                  name="email"
                  placeholder="your@email.com"
                  required
                  className="flex-1 input-base text-body"
                  aria-label="Email address"
                />
                <Button type="submit" size="lg">Subscribe</Button>
              </form>
              <p className="text-body-sm text-text-muted mt-4">
                Join 15,000+ practitioners. <a href="/newsletter" className="text-accent-primary hover:underline">View archive</a>
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}