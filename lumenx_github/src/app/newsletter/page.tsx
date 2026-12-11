import { Metadata } from 'next'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { articles } from '@/lib/data/articles'
import { formatDate } from '@/lib/utils'
import { Mail, ArrowRight, Clock, FileText, Star, CheckCircle, ArrowLeft, Rss } from 'lucide-react'
import Link from 'next/link'
import { clsx } from 'clsx'

const NEWSLETTER_ISSUES = [
  {
    number: 47,
    date: '2024-11-25',
    title: 'OpenAI o1, Anthropic Computer Use, Nemotron 3 Ultra',
    description: 'Major releases from OpenAI, Anthropic, NVIDIA plus 12 tool launches this week.',
    tools: ['Warp AI', 'Raycast AI', 'Linear Ask', 'Notion AI Connectors'],
    articles: ['claude-35-sonnet-coding-benchmarks', 'rag-architecture-patterns-2024'],
    contrarian: 'o1 is overpriced for daily coding. Use Sonnet for architecture, GPT-4o for boilerplate.',
    featured: true,
  },
  {
    number: 46,
    date: '2024-11-18',
    title: 'Cursor vs Copilot: 6 Months, 3 Teams, 1 Winner',
    description: 'We migrated 47 engineers from Copilot to Cursor. Here\'s what happened to velocity and code quality.',
    tools: ['Cursor 0.41', 'Trigger.dev v2', 'Turso Edge Functions', 'Clerk Organizations'],
    articles: ['cursor-vs-copilot-2024', 'local-llm-benchmarks-november-2024'],
    contrarian: 'VS Code forks are a maintenance burden. Copilot\'s native integration wins for enterprise.',
    featured: false,
  },
  {
    number: 45,
    date: '2024-11-11',
    title: 'Local LLM Benchmarks: Llama 3.2, Qwen 2.5, Phi-3.5, Nemotron 3 Ultra',
    description: '20 models on identical hardware (RTX 4090). DeepSeek Coder V2 and Qwen 2.5 14B lead for coding.',
    tools: ['Ollama 0.3.12', 'Modal GPU Autoscaling', 'Weaviate 1.25', 'ElevenLabs Dubbing Studio'],
    articles: ['local-llm-benchmarks-november-2024', 'building-voice-agents-elevenlabs'],
    contrarian: 'Nemotron 3 Ultra is amazing but needs 24GB VRAM. Qwen 2.5 7B is the practical choice.',
    featured: false,
  },
  {
    number: 44,
    date: '2024-11-04',
    title: 'RAG Architecture Patterns That Actually Work in Production',
    description: 'After auditing 43 production RAG systems, here are the 5 patterns that scale — and 3 that don\'t.',
    tools: ['Pinecone', 'Weaviate', 'Cohere Rerank v3', 'LangGraph'],
    articles: ['rag-architecture-patterns-2024', 'claude-35-sonnet-coding-benchmarks'],
    contrarian: 'Vector databases are overused. Most RAG systems work better with PostgreSQL + pgvector.',
    featured: true,
  },
]

export const metadata: Metadata = {
  title: 'LumenX Digest — Weekly Newsletter for AI Practitioners',
  description: 'Weekly curation: 5 tools worth your time, 3 articles that change how you think, 1 contrarian take. Join 15,000+ practitioners.',
}

export default function NewsletterPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 pt-14">
        <div className="section-container py-10">
          {/* Hero */}
          <div className="max-w-2xl mx-auto text-center mb-16">
            <Mail className="h-12 w-12 text-accent-primary mx-auto mb-6" />
            <h1 className="font-mono font-light text-display-xl text-text-primary mb-4">LumenX Digest</h1>
            <p className="text-body-lg text-text-secondary mb-8">
              Weekly curation: 5 tools worth your time, 3 articles that change how you think, 1 contrarian take. 
              No spam, unsubscribe anytime.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto mb-8">
              <form action="/newsletter" method="POST" className="flex flex-col sm:flex-row gap-3 w-full">
                <input
                  type="email"
                  name="email"
                  placeholder="your@email.com"
                  required
                  className="flex-1 input-base text-body"
                  aria-label="Email address"
                />
                <Button type="submit">Subscribe</Button>
              </form>
              <Button variant="secondary" href="/rss.xml" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                <Rss className="h-4 w-4 mr-1" /> RSS Feed
              </Button>
            </div>
            <p className="text-body-sm text-text-muted">
              Join 15,000+ practitioners. <a href="#archive" className="text-accent-primary hover:underline">View archive</a>
            </p>
          </div>

          {/* What you get */}
          <div className="grid md:grid-cols-3 gap-6 mb-16 max-w-4xl mx-auto">
            <Card variant="default" className="p-6 text-center">
              <div className="w-12 h-12 rounded-xl bg-accent-subtle flex items-center justify-center mx-auto mb-4">
                <FileText className="h-6 w-6 text-accent-primary" />
              </div>
              <h3 className="font-mono text-headline-s text-text-primary mb-2">5 Tools</h3>
              <p className="text-body text-text-secondary">Curated tools with real benchmarks, pricing, and practitioner verdicts. No affiliate spam.</p>
            </Card>
            <Card variant="default" className="p-6 text-center">
              <div className="w-12 h-12 rounded-xl bg-accent-subtle flex items-center justify-center mx-auto mb-4">
                <Clock className="h-6 w-6 text-accent-primary" />
              </div>
              <h3 className="font-mono text-headline-s text-text-primary mb-2">3 Articles</h3>
              <p className="text-body text-text-secondary">Deep dives, benchmarks, and comparisons from practitioners who actually use this stuff.</p>
            </Card>
            <Card variant="default" className="p-6 text-center">
              <div className="w-12 h-12 rounded-xl bg-accent-subtle flex items-center justify-center mx-auto mb-4">
                <Star className="h-6 w-6 text-accent-primary" />
              </div>
              <h3 className="font-mono text-headline-s text-text-primary mb-2">1 Contrarian Take</h3>
              <p className="text-body text-text-secondary">An opinion that goes against the hype. Evidence-backed, not engagement-bait.</p>
            </Card>
          </div>

          {/* Latest Issue Preview */}
          <div className="mb-16">
            <div className="flex items-center justify-between mb-8">
              <h2 className="font-mono font-medium text-display-l text-text-primary">Latest Issue</h2>
              <Button variant="ghost" href="#archive"><ArrowRight className="h-4 w-4 ml-1" /> View Archive</Button>
            </div>
            <Card variant="featured" className="p-8">
              <div className="flex items-center gap-2 mb-4">
                <Badge variant="beta">Issue #{NEWSLETTER_ISSUES[0].number}</Badge>
                <span className="font-mono text-mono text-accent-primary">{formatDate(NEWSLETTER_ISSUES[0].date)}</span>
              </div>
              <h3 className="font-mono text-display-l text-text-primary mb-4">{NEWSLETTER_ISSUES[0].title}</h3>
              <p className="text-body-lg text-text-secondary mb-6">{NEWSLETTER_ISSUES[0].description}</p>
              
              <div className="grid md:grid-cols-3 gap-6 mb-6">
                <div>
                  <h4 className="font-mono text-headline-s text-text-primary mb-3 flex items-center gap-2">
                    <FileText className="h-5 w-5 text-accent-primary" /> Tools This Week
                  </h4>
                  <ul className="space-y-2">
                    {NEWSLETTER_ISSUES[0].tools.map((tool) => (
                      <li key={tool} className="flex items-center gap-2 text-body text-text-secondary">
                        <CheckCircle className="h-4 w-4 text-semantic-success" /> {tool}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-mono text-headline-s text-text-primary mb-3 flex items-center gap-2">
                    <Clock className="h-5 w-5 text-accent-primary" /> Articles
                  </h4>
                  <ul className="space-y-2">
                    {NEWSLETTER_ISSUES[0].articles.map((slug) => {
                      const article = articles.find(a => a.slug === slug)
                      return article ? (
                        <li key={slug} className="text-body text-text-secondary">
                          <Link href={`/news/${article.slug}`} className="hover:text-accent-primary transition-colors">
                            {article.title}
                          </Link>
                        </li>
                      ) : null
                    })}
                  </ul>
                </div>
                <div className="bg-base-elevated/50 p-4 rounded-xl border border-border-subtle">
                  <h4 className="font-mono text-headline-s text-text-primary mb-3 flex items-center gap-2">
                    <Star className="h-5 w-5 text-accent-primary" /> Contrarian Take
                  </h4>
                  <p className="text-body text-text-secondary italic">"{NEWSLETTER_ISSUES[0].contrarian}"</p>
                </div>
              </div>
              
              <Button size="lg" href="/newsletter">Read Full Issue <ArrowRight className="h-4 w-4 ml-1" /></Button>
            </Card>
          </div>

          {/* Archive */}
          <div id="archive">
            <h2 className="font-mono font-medium text-display-l text-text-primary mb-8">Archive</h2>
            <div className="space-y-4">
              {NEWSLETTER_ISSUES.map((issue) => (
                <Card key={issue.number} variant="default" className="p-6">
                  <div className="grid md:grid-cols-4 gap-6 items-start">
                    <div className="md:col-span-1">
                      <div className="flex items-center gap-2 mb-3">
                        <Badge variant={issue.featured ? 'beta' : 'category'} className="text-body-sm">
                          Issue #{issue.number}
                        </Badge>
                        {issue.featured && <Badge variant="beta">Featured</Badge>}
                      </div>
                      <span className="font-mono text-mono text-accent-primary">{formatDate(issue.date)}</span>
                    </div>
                    <div className="md:col-span-2">
                      <h3 className="font-mono text-display-m text-text-primary mb-2">{issue.title}</h3>
                      <p className="text-body text-text-secondary">{issue.description}</p>
                    </div>
                    <div className="md:col-span-1 text-right">
                      <Button variant="ghost" size="sm" href={`/newsletter/issue-${issue.number}`}>Read Issue <ArrowRight className="h-3 w-3 ml-1" /></Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Subscribe Form */}
          <div className="mt-16 max-w-2xl mx-auto text-center">
            <Card variant="default" className="p-8 border-accent-primary/30">
              <Mail className="h-10 w-10 text-accent-primary mx-auto mb-4" />
              <h3 className="font-mono text-headline-s text-text-primary mb-2">Ready to join?</h3>
              <p className="text-body text-text-secondary mb-6">
                Get the LumenX Digest every Monday. 15,000+ practitioners already subscribed.
              </p>
              <form action="/newsletter" method="POST" className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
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
                No spam. Unsubscribe anytime. <a href="/privacy" className="text-accent-primary hover:underline">Privacy Policy</a>
              </p>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}