import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { tools } from '@/lib/data/tools'
import { Tool } from '@/lib/data/tools'
import { formatDate, formatNumber, getPricingColor } from '@/lib/utils'
import { ArrowRight, ExternalLink, Github, Star, Clock, DollarSign, Tag, CheckCircle, XCircle, ArrowLeft, Box } from 'lucide-react'
import Link from 'next/link'
import { clsx } from 'clsx'

interface ToolPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: ToolPageProps): Promise<Metadata> {
  const { slug } = await params
  const tool = tools.find(t => t.slug === slug)
  if (!tool) return { title: 'Tool Not Found' }
  return {
    title: `${tool.name} — LumenX`,
    description: tool.description,
    openGraph: {
      title: tool.name,
      description: tool.description,
      type: 'website',
    },
  }
}

export default async function ToolPage({ params }: ToolPageProps) {
  const { slug } = await params
  const tool = tools.find(t => t.slug === slug)
  
  if (!tool) notFound()

  const pros = [
    tool.metrics?.qualityScore && `Quality score: ${tool.metrics.qualityScore}/10`,
    tool.metrics?.latency && `Low latency: ${tool.metrics.latency}`,
    tool.verified && 'Verified by practitioner',
    tool.repo && 'Open source / source available',
    tool.docs && 'Comprehensive documentation',
  ].filter(Boolean)

  const cons = [
    tool.pricing === 'paid' && 'Paid only (no free tier)',
    tool.pricing === 'custom' && 'Custom pricing (contact sales)',
    !tool.repo && 'Closed source',
    tool.metrics && tool.metrics.latency && tool.metrics.latency.includes('s') && 'Higher latency',
  ].filter(Boolean)

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 pt-14">
        <div className="section-container py-10">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-body-sm text-text-muted mb-8" aria-label="Breadcrumb">
            <Link href="/tools" className="hover:text-accent-primary transition-colors">Tools</Link>
            <ArrowRight className="h-4 w-4" />
            <span className="text-text-primary">{tool.name}</span>
          </nav>

          {/* Header */}
          <div className="grid lg:grid-cols-3 gap-8 mb-10">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-16 h-16 rounded-xl bg-base-elevated border border-border-subtle flex items-center justify-center flex-shrink-0">
                  <Box className="h-8 w-8 text-accent-primary" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h1 className="font-mono text-display-l text-text-primary">{tool.name}</h1>
                    {tool.sponsored && <Badge variant="sponsored">Sponsored</Badge>}
                    {tool.verified && <Badge variant="verified"><Star className="h-3 w-3" /> Verified</Badge>}
                    {tool.featured && <Badge variant="beta">Featured</Badge>}
                  </div>
                  <p className="text-body text-text-secondary">{tool.category}</p>
                </div>
              </div>
              <p className="text-body-lg text-text-secondary mb-6 max-w-2xl">{tool.longDescription || tool.description}</p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {tool.bestFor.map((useCase) => (
                  <Badge variant="category" key={useCase} className="text-body-sm">{useCase}</Badge>
                ))}
              </div>

              <div className="flex flex-wrap gap-4 text-body-sm text-text-secondary">
                <span className="flex items-center gap-1">
                  <Badge variant="pricing" className="text-mono-xs">{tool.pricing.charAt(0).toUpperCase() + tool.pricing.slice(1)}</Badge>
                  {tool.priceDetails && <span className="text-text-muted">({tool.priceDetails})</span>}
                </span>
                {tool.metrics?.latency && (
                  <span className="flex items-center gap-1 font-mono text-mono">
                    <Clock className="h-4 w-4" /> {tool.metrics.latency}
                  </span>
                )}
                {tool.metrics?.costPer1k && (
                  <span className="flex items-center gap-1 font-mono text-mono">
                    <DollarSign className="h-4 w-4" /> {tool.metrics.costPer1k}
                  </span>
                )}
                {tool.metrics?.qualityScore && (
                  <span className="flex items-center gap-1 font-mono text-mono">
                    <Star className="h-4 w-4 text-accent-primary" /> {tool.metrics.qualityScore}/10
                  </span>
                )}
              </div>
            </div>

            <div className="lg:col-span-1 space-y-4">
              <Card variant="default" className="p-5">
                <h3 className="font-mono text-headline-s text-text-primary mb-4">Links</h3>
                <div className="space-y-3">
                  <Button variant="secondary" className="w-full justify-start gap-2" href={tool.website} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="h-4 w-4" /> Website
                  </Button>
                  {tool.repo && (
                    <Button variant="ghost" className="w-full justify-start gap-2" href={tool.repo} target="_blank" rel="noopener noreferrer">
                      <Github className="h-4 w-4" /> Repository
                    </Button>
                  )}
                  {tool.docs && (
                    <Button variant="ghost" className="w-full justify-start gap-2" href={tool.docs} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4" /> Documentation
                    </Button>
                  )}
                </div>
              </Card>

              <Card variant="default" className="p-5">
                <h3 className="font-mono text-headline-s text-text-primary mb-4">Meta</h3>
                <dl className="space-y-3 text-body-sm">
                  <div className="flex justify-between">
                    <dt className="text-text-secondary">Launched</dt>
                    <dd className="font-mono text-mono text-text-primary">{formatDate(tool.launchedAt)}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-text-secondary">Updated</dt>
                    <dd className="font-mono text-mono text-text-primary">{formatDate(tool.updatedAt)}</dd>
                  </div>
                  {tool.repo && (
                    <div className="flex justify-between">
                      <dt className="text-text-secondary">Stars</dt>
                      <dd className="font-mono text-mono text-text-primary">{formatNumber(0)}</dd>
                    </div>
                  )}
                </dl>
              </Card>

              {tool.verifiedBy && (
                <Card variant="default" className="p-5 border-accent-primary/30">
                  <h3 className="font-mono text-headline-s text-text-primary mb-3 flex items-center gap-2">
                    <Star className="h-4 w-4 text-accent-primary" /> Verified by Practitioner
                  </h3>
                  <div className="text-body-sm">
                    <p className="font-medium text-text-primary">{tool.verifiedBy.name}</p>
                    <p className="text-text-secondary">{tool.verifiedBy.role} @ {tool.verifiedBy.company}</p>
                  </div>
                </Card>
              )}
            </div>
          </div>

          {/* Pros/Cons */}
          <div className="grid lg:grid-cols-2 gap-8 mb-10">
            <Card variant="default">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-semantic-success" /> Pros
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {pros.map((pro, i) => (
                    <li key={i} className="flex items-center gap-2 text-body text-text-secondary">
                      <CheckCircle className="h-4 w-4 text-semantic-success flex-shrink-0" />
                      {pro}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card variant="default">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <XCircle className="h-5 w-5 text-semantic-danger" /> Cons
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {cons.map((con, i) => (
                    <li key={i} className="flex items-center gap-2 text-body text-text-secondary">
                      <XCircle className="h-4 w-4 text-semantic-danger flex-shrink-0" />
                      {con}
                    </li>
                  ))}
                  {cons.length === 0 && (
                    <li className="text-body text-text-muted">No significant drawbacks identified</li>
                  )}
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Metrics */}
          {tool.metrics && (
            <Card variant="default" className="mb-10">
              <CardHeader>
                <CardTitle>Benchmarks & Metrics</CardTitle>
                <CardDescription>Real-world measurements from our testing</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  <div className="text-center p-4 bg-base-elevated rounded-xl">
                    <div className="font-mono text-display-m text-accent-primary">{tool.metrics.latency}</div>
                    <div className="text-body-sm text-text-secondary mt-1">Avg Latency</div>
                  </div>
                  <div className="text-center p-4 bg-base-elevated rounded-xl">
                    <div className="font-mono text-display-m text-accent-primary">{tool.metrics.costPer1k}</div>
                    <div className="text-body-sm text-text-secondary mt-1">Cost / 1k Tokens</div>
                  </div>
                  <div className="text-center p-4 bg-base-elevated rounded-xl">
                    <div className="font-mono text-display-m text-accent-primary">{tool.metrics.qualityScore}/10</div>
                    <div className="text-body-sm text-text-secondary mt-1">Quality Score</div>
                  </div>
                  <div className="text-center p-4 bg-base-elevated rounded-xl">
                    <div className="font-mono text-display-m text-accent-primary">{tool.metrics.uptime}</div>
                    <div className="text-body-sm text-text-secondary mt-1">Uptime</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Tags */}
          <div className="mb-10">
            <h3 className="font-mono text-headline-s text-text-primary mb-4 flex items-center gap-2">
              <Tag className="h-5 w-5 text-accent-primary" /> Tags
            </h3>
            <div className="flex flex-wrap gap-2">
              {tool.tags.map((tag) => (
                <Badge variant="pricing" key={tag} className="text-body-sm">{tag}</Badge>
              ))}
            </div>
          </div>

          {/* Similar Tools */}
          <div>
            <h3 className="font-mono text-headline-s text-text-primary mb-4">Similar Tools</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {tools
                .filter(t => t.category === tool.category && t.id !== tool.id)
                .slice(0, 4)
                .map((similar) => (
                  <Card key={similar.id} variant="tool" className="p-5">
                    <Link href={`/tools/${similar.slug}`} className="block">
                      <div className="flex items-start gap-3 mb-3">
                        <div className="w-10 h-10 rounded-lg bg-base-elevated border border-border-subtle flex items-center justify-center flex-shrink-0">
                          <Box className="h-5 w-5 text-accent-primary" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-mono text-mono text-text-primary group-hover:text-accent-primary transition-colors truncate">{similar.name}</h4>
                          <p className="text-body-sm text-text-secondary truncate">{similar.category}</p>
                        </div>
                      </div>
                      <p className="text-body-sm text-text-secondary line-clamp-2">{similar.description}</p>
                    </Link>
                  </Card>
                ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}