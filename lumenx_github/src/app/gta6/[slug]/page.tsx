import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { gtaProjects } from '@/lib/data/gta6'
import { GTAProject } from '@/lib/data/gta6'
import { formatDate, formatNumber } from '@/lib/utils'
import { ArrowLeft, Star, GitFork, Github, ExternalLink, Clock, Eye, Code, Server, Globe, Zap, ArrowRight, CheckCircle, XCircle, Cpu, HardDrive, Download, Link as LinkIcon } from 'lucide-react'
import Link from 'next/link'
import { clsx } from 'clsx'

interface GTAProjectPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: GTAProjectPageProps): Promise<Metadata> {
  const { slug } = await params
  const project = gtaProjects.find(p => p.slug === slug)
  if (!project) return { title: 'Project Not Found' }
  return {
    title: `${project.name} — GTA 6 PC Port Tracker | LumenX`,
    description: project.description,
    openGraph: {
      title: project.name,
      description: project.description,
      type: 'website',
    },
  }
}

const statusColors: Record<string, string> = {
  active: 'accent-primary',
  stalled: 'semantic-warning',
  completed: 'semantic-success',
  archived: 'text-text-muted',
}

export default async function GTAProjectPage({ params }: GTAProjectPageProps) {
  const { slug } = await params
  const project = gtaProjects.find(p => p.slug === slug)
  
  if (!project) notFound()

  const progressItems = [
    { label: 'Rendering', value: project.progress.rendering, icon: Cpu },
    { label: 'Physics', value: project.progress.physics, icon: HardDrive },
    { label: 'Audio', value: project.progress.audio, icon: Download },
    { label: 'Gameplay', value: project.progress.gameplay, icon: Code },
    { label: 'Networking', value: project.progress.networking, icon: Globe },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 pt-14">
        <div className="section-container py-10">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-body-sm text-text-muted mb-8" aria-label="Breadcrumb">
            <Link href="/gta6" className="hover:text-accent-primary transition-colors">GTA 6 Tracker</Link>
            <ArrowRight className="h-4 w-4" />
            <span className="text-text-primary">{project.name}</span>
          </nav>

          {/* Header */}
          <div className="grid lg:grid-cols-3 gap-8 mb-10">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-16 h-16 rounded-xl bg-base-elevated border border-border-subtle flex items-center justify-center flex-shrink-0">
                  <Zap className="h-8 w-8 text-accent-primary" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h1 className="font-mono text-display-l text-text-primary">{project.name}</h1>
                    <Badge variant="gta-status" style={{ background: `rgba(0, 212, 170, 0.08)`, color: statusColors[project.status] }}>
                      {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
                    </Badge>
                    {project.featured && <Badge variant="beta">Featured</Badge>}
                  </div>
                  <p className="text-body text-text-secondary">{project.description}</p>
                </div>
              </div>
              <p className="text-body-lg text-text-secondary mb-6 max-w-2xl">{project.longDescription}</p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map((tag) => (
                  <Badge variant="pricing" key={tag} className="text-body-sm">{tag}</Badge>
                ))}
              </div>

              <div className="flex flex-wrap gap-4 text-body-sm text-text-secondary mb-6">
                <span className="flex items-center gap-1">
                  <Badge variant="pricing" className="text-mono-xs">{project.license}</Badge>
                </span>
                <span className="flex items-center gap-1 font-mono text-mono">
                  <Code className="h-4 w-4" /> {project.engine}
                </span>
                <span className="flex items-center gap-1 font-mono text-mono">
                  <Server className="h-4 w-4" /> {project.platform.join(', ')}
                </span>
              </div>
            </div>

            <div className="lg:col-span-1 space-y-4">
              <Card variant="default" className="p-5">
                <h3 className="font-mono text-headline-s text-text-primary mb-4">Links</h3>
                <div className="space-y-3">
                  <Button variant="secondary" className="w-full justify-start gap-2" href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                    <Github className="h-4 w-4" /> Repository
                  </Button>
                  {project.website && (
                    <Button variant="ghost" className="w-full justify-start gap-2" href={project.website} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4" /> Website
                    </Button>
                  )}
                  {project.discord && (
                    <Button variant="ghost" className="w-full justify-start gap-2" href={project.discord} target="_blank" rel="noopener noreferrer">
                      <Globe className="h-4 w-4" /> Discord
                    </Button>
                  )}
                  {project.twitter && (
                    <Button variant="ghost" className="w-full justify-start gap-2" href={project.twitter} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4" /> Twitter
                    </Button>
                  )}
                  {project.youtube && (
                    <Button variant="ghost" className="w-full justify-start gap-2" href={project.youtube} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4" /> YouTube
                    </Button>
                  )}
                </div>
              </Card>

              <Card variant="default" className="p-5">
                <h3 className="font-mono text-headline-s text-text-primary mb-4">Stats</h3>
                <dl className="space-y-3 text-body-sm">
                  <div className="flex justify-between">
                    <dt className="text-text-secondary">Stars</dt>
                    <dd className="font-mono text-mono text-text-primary">{formatNumber(project.stars)}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-text-secondary">Forks</dt>
                    <dd className="font-mono text-mono text-text-primary">{formatNumber(project.forks)}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-text-secondary">Contributors</dt>
                    <dd className="font-mono text-mono text-text-primary">{project.contributors}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-text-secondary">Last Commit</dt>
                    <dd className="font-mono text-mono text-text-primary">{formatDate(project.lastCommit)}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-text-secondary">Created</dt>
                    <dd className="font-mono text-mono text-text-primary">{formatDate(project.createdAt)}</dd>
                  </div>
                </dl>
              </Card>

              <Card variant="default" className="p-5">
                <h3 className="font-mono text-headline-s text-text-primary mb-4">Requirements</h3>
                <div className="space-y-4 text-body-sm">
                  <div>
                    <dt className="text-text-secondary font-medium mb-1">Minimum</dt>
                    <dd className="font-mono text-mono text-text-primary">{project.requirements.min}</dd>
                  </div>
                  <div>
                    <dt className="text-text-secondary font-medium mb-1">Recommended</dt>
                    <dd className="font-mono text-mono text-text-primary">{project.requirements.recommended}</dd>
                  </div>
                </div>
              </Card>

              {project.maintainers.length > 0 && (
                <Card variant="default" className="p-5">
                  <h3 className="font-mono text-headline-s text-text-primary mb-4">Maintainers</h3>
                  <div className="space-y-3">
                    {project.maintainers.map((maintainer, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-base-elevated border border-border-subtle flex items-center justify-center">
                          <Zap className="h-4 w-4 text-accent-primary" />
                        </div>
                        <div>
                          <p className="font-medium text-text-primary">{maintainer.name}</p>
                          <p className="text-body-sm text-text-secondary">{maintainer.role}</p>
                        </div>
                        {maintainer.github && (
                          <a href={maintainer.github} target="_blank" rel="noopener noreferrer" className="ml-auto text-accent-primary hover:underline text-body-sm">
                            <Github className="h-4 w-4" />
                          </a>
                        )}
                      </div>
                    ))}
                  </div>
                </Card>
              )}
            </div>
          </div>

          {/* Progress Breakdown */}
          <div className="mb-10">
            <h2 className="font-mono text-headline-s text-text-primary mb-6">Progress Breakdown</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {progressItems.map((item) => (
                <Card key={item.label} variant="default" className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <item.icon className="h-5 w-5 text-accent-primary" />
                      <span className="font-mono text-mono text-text-primary">{item.label}</span>
                    </div>
                    <span className="font-mono text-display-m text-accent-primary">{item.value}%</span>
                  </div>
                  <div className="h-3 bg-base-interactive rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-accent-primary rounded-full transition-all duration-500" 
                      style={{ width: `${item.value}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-body-sm text-text-muted mt-2">
                    <span>Not started</span>
                    <span>Complete</span>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Tech Stack */}
          <div className="mb-10">
            <h2 className="font-mono text-headline-s text-text-primary mb-4">Tech Stack</h2>
            <div className="flex flex-wrap gap-2">
              {project.language.map((lang) => (
                <Badge key={lang} variant="pricing" className="text-body-sm">{lang}</Badge>
              ))}
            </div>
          </div>

          {/* Disclaimer */}
          <Card variant="default" className="border-semantic-warning/30">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <Zap className="h-6 w-6 text-semantic-warning flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-mono text-headline-s text-text-primary mb-2">Important Disclaimer</h3>
                  <p className="text-body text-text-secondary">
                    This is an <strong>unofficial community project</strong> — not affiliated with Rockstar Games or Take-Two Interactive. 
                    It is a reverse engineering effort for educational and research purposes. 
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