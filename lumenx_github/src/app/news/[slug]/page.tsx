import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { articles } from '@/lib/data/articles'
import { Article } from '@/lib/data/articles'
import { formatDate, formatRelativeTime } from '@/lib/utils'
import { ArrowLeft, Clock, ExternalLink, Mail, Share2, Twitter, Linkedin, ArrowRight, FileText, Star } from 'lucide-react'
import Link from 'next/link'
import { clsx } from 'clsx'

interface ArticlePageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params
  const article = articles.find(a => a.slug === slug)
  if (!article) return { title: 'Article Not Found' }
  return {
    title: `${article.title} — LumenX`,
    description: article.description,
    openGraph: {
      title: article.title,
      description: article.description,
      type: 'article',
      publishedTime: article.publishedAt,
      authors: [article.author.name],
      tags: article.tags,
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.description,
    },
  }
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params
  const article = articles.find(a => a.slug === slug)
  
  if (!article) notFound()

  const shareUrl = `https://ainexus.dev/news/${article.slug}`
  const shareText = encodeURIComponent(article.title)

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 pt-14">
        <article className="section-container py-10">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-body-sm text-text-muted mb-8" aria-label="Breadcrumb">
            <Link href="/news" className="hover:text-accent-primary transition-colors">News</Link>
            <span className="text-text-primary">{article.category.charAt(0).toUpperCase() + article.category.slice(1)}</span>
          </nav>

          {/* Header */}
          <header className="max-w-3xl mx-auto mb-10 text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Badge variant="category" className="text-body-sm">
                {article.category.charAt(0).toUpperCase() + article.category.slice(1)}
              </Badge>
              {article.featured && <Badge variant="beta">Featured</Badge>}
              {article.sponsored && article.sponsorName && (
                <Badge variant="sponsored">Sponsored: {article.sponsorName}</Badge>
              )}
            </div>
            <h1 className="font-mono font-light text-display-xl text-text-primary mb-6 text-balance">
              {article.title}
            </h1>
            <div className="flex items-center justify-center gap-6 text-body-sm text-text-secondary mb-6">
              <div className="flex items-center gap-2">
                <img 
                  src={article.author.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${article.author.name}`} 
                  alt="" 
                  className="w-8 h-8 rounded-full" 
                />
                <div className="text-left">
                  <p className="font-medium text-text-primary">{article.author.name}</p>
                  <p className="text-body-sm text-text-muted">{article.author.role} @ {article.author.company}</p>
                </div>
                {article.author.verified && <span className="text-accent-primary" title="Verified practitioner">✓</span>}
              </div>
              <div className="flex items-center gap-1 font-mono text-mono text-accent-primary">
                <Clock className="h-4 w-4" /> {formatDate(article.publishedAt)}
              </div>
              <div className="flex items-center gap-1 font-mono text-mono text-text-muted">
                <Clock className="h-4 w-4" /> {article.readingTime} min read
              </div>
            </div>
            {article.coverImage && (
              <div className="mt-6 rounded-xl overflow-hidden border border-border-subtle">
                <img src={article.coverImage} alt="" className="w-full h-auto" />
              </div>
            )}
          </header>

          {/* Share Bar */}
          <div className="max-w-3xl mx-auto mb-10 p-4 bg-base-elevated/50 rounded-xl border border-border-subtle">
            <div className="flex items-center justify-between">
              <span className="text-body-sm text-text-secondary">Share this article:</span>
              <div className="flex items-center gap-2">
                <a
                  href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${shareText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-secondary hover:text-accent-primary transition-colors"
                  aria-label="Share on Twitter"
                >
                  <Twitter className="h-5 w-5" />
                </a>
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-secondary hover:text-accent-primary transition-colors"
                  aria-label="Share on LinkedIn"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
                <Button variant="ghost" size="sm" className="gap-1">
                  <Share2 className="h-4 w-4" /> Copy Link
                </Button>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="max-w-3xl mx-auto prose prose-invert max-w-none">
            <div dangerouslySetInnerHTML={{ __html: article.content.replace(/\n/g, '<br />') }} />
          </div>

          {/* Tags */}
          <footer className="max-w-3xl mx-auto mt-12 pt-8 border-t border-border-subtle">
            <div className="flex flex-wrap gap-2 mb-6">
              {article.tags.map((tag) => (
                <Badge variant="pricing" key={tag} className="text-body-sm">{tag}</Badge>
              ))}
            </div>

            {/* Author Bio */}
            <Card variant="default" className="mb-6">
              <CardContent className="flex items-start gap-4 p-5">
                <img 
                  src={article.author.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${article.author.name}`} 
                  alt={article.author.name}
                  className="w-12 h-12 rounded-full flex-shrink-0" 
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <p className="font-medium text-text-primary">{article.author.name}</p>
                    {article.author.verified && (
                      <span className="flex items-center gap-1 text-accent-primary text-body-sm">
                        <Star className="h-3 w-3" /> Verified practitioner
                      </span>
                    )}
                  </div>
                  <p className="text-body text-text-secondary">{article.author.role} at {article.author.company}</p>
                </div>
              </CardContent>
            </Card>

            {/* Newsletter CTA */}
            <Card variant="default" className="border-accent-primary/30">
              <CardContent className="p-6 text-center">
                <FileText className="h-10 w-10 text-accent-primary mx-auto mb-4" />
                <h3 className="font-mono text-headline-s text-text-primary mb-2">Get the Weekly Digest</h3>
                <p className="text-body text-text-secondary mb-4 max-w-md mx-auto">
                  5 tools worth your time, 3 articles that change how you think, 1 contrarian take. Every Monday.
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
                  <Button type="submit">Subscribe</Button>
                </form>
                <p className="text-body-sm text-text-muted mt-4">
                  Join 15,000+ practitioners. <a href="/newsletter" className="text-accent-primary hover:underline">View archive</a>
                </p>
              </CardContent>
            </Card>
          </footer>
        </article>
      </main>

      <Footer />
    </div>
  )
}