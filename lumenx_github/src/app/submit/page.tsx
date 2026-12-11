import { Metadata } from 'next'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Github, CheckCircle, ExternalLink, Star, DollarSign, Clock, Tag } from 'lucide-react'
import Link from 'next/link'
import { clsx } from 'clsx'

export const metadata: Metadata = {
  title: 'Submit a Tool — LumenX',
  description: 'Submit your AI tool for inclusion in the LumenX directory. Free for organic listings, sponsored options available.',
}

export default function SubmitPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 pt-14">
        <div className="section-container py-10">
          <div className="max-w-2xl mx-auto">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-body-sm text-text-muted mb-8" aria-label="Breadcrumb">
              <Link href="/tools" className="hover:text-accent-primary transition-colors">Tools</Link>
              <ArrowLeft className="h-4 w-4 rotate-180" />
              <span className="text-text-primary">Submit a Tool</span>
            </nav>

            <header className="text-center mb-10">
              <h1 className="font-mono font-light text-display-xl text-text-primary mb-4">Submit Your AI Tool</h1>
              <p className="text-body-lg text-text-secondary">
                Get your tool in front of 15,000+ practitioners. Free organic listings for qualified tools. 
                Sponsored placements available for immediate visibility.
              </p>
            </header>

            {/* Submission Options */}
            <div className="grid md:grid-cols-2 gap-6 mb-10">
              <Card variant="default" className="p-6 h-full border-2 border-accent-primary/30">
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <Star className="h-5 w-5 text-accent-primary" />
                    <CardTitle className="text-text-primary">Organic Listing (Free)</CardTitle>
                  </div>
                  <CardDescription>
                    For tools that meet our quality bar. No payment, no guaranteed placement.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <ul className="space-y-2">
                    {[
                      'Free forever if approved',
                      'Listed in relevant category',
                      'Full tool detail page',
                      'Practitioner verification badge (if qualified)',
                      'No affiliate links or tracking',
                      'Review within 2-3 weeks',
                    ].map((item) => (
                      <li key={item} className="flex items-center gap-2 text-body text-text-secondary">
                        <CheckCircle className="h-4 w-4 text-semantic-success" /> {item}
                      </li>
                    ))}
                  </ul>
                  <div className="pt-4 border-t border-border-subtle">
                    <h4 className="font-mono text-headline-s text-text-primary mb-3">Requirements</h4>
                    <ul className="space-y-2 text-body-sm text-text-secondary">
                      {[
                        'Publicly accessible (no waitlist-only)',
                        'Clear pricing (free/freemium/paid)',
                        'Working product (not vaporware)',
                        'Relevant to AI/ML practitioners',
                        'Documentation or demo available',
                      ].map((req) => (
                        <li key={req} className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-semantic-success" /> {req}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Button variant="secondary" className="w-full mt-4" href="#organic-form">Submit Free</Button>
                </CardContent>
              </Card>

              <Card variant="default" className="p-6 h-full border-2 border-semantic-sponsored/30">
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <DollarSign className="h-5 w-5 text-semantic-sponsored" />
                    <CardTitle className="text-text-primary">Sponsored Placement</CardTitle>
                  </div>
                  <CardDescription>
                    Guaranteed visibility with clear "Sponsored" labeling. Transparent, not deceptive.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <ul className="space-y-2">
                    {[
                      'Featured in "Sponsored" section on homepage',
                      'Top placement in category pages',
                      'Included in newsletter sponsor slot',
                      'Dedicated detail page with your branding',
                      'Performance dashboard (clicks, conversions)',
                      'Live within 48 hours of approval',
                    ].map((item) => (
                      <li key={item} className="flex items-center gap-2 text-body text-text-secondary">
                        <CheckCircle className="h-4 w-4 text-semantic-sponsored" /> {item}
                      </li>
                    ))}
                  </ul>
                  <div className="pt-4 border-t border-border-subtle">
                    <h4 className="font-mono text-headline-s text-text-primary mb-3">Pricing</h4>
                    <div className="space-y-2 text-body-sm text-text-secondary">
                      <div className="flex justify-between">
                        <span>Homepage featured (1 week)</span>
                        <span className="font-mono text-mono text-semantic-sponsored">$500</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Category top placement (1 month)</span>
                        <span className="font-mono text-mono text-semantic-sponsored">$1,500</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Newsletter sponsor (1 issue)</span>
                        <span className="font-mono text-mono text-semantic-sponsored">$2,000</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Run of site (1 month)</span>
                        <span className="font-mono text-mono text-semantic-sponsored">$3,500</span>
                      </div>
                    </div>
                  </div>
                  <Button variant="secondary" className="w-full mt-4" href="#sponsored-form">Inquire About Sponsorship</Button>
                </CardContent>
              </Card>
            </div>

            {/* Organic Submission Form */}
            <Card variant="default" id="organic-form" className="mb-10">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Github className="h-5 w-5 text-accent-primary" /> Organic Submission Form
                </CardTitle>
                <CardDescription>
                  Fill out this form for free consideration. We'll review within 2-3 weeks.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-6" action="/api/submit" method="POST">
                  <div className="grid md:grid-cols-2 gap-6">
                    <Input label="Tool Name" name="name" required placeholder="e.g., Cursor" />
                    <Input label="Website URL" name="website" type="url" required placeholder="https://yourtool.com" />
                  </div>
                  <Input label="Repository URL (optional)" name="repo" type="url" placeholder="https://github.com/your/repo" />
                  <Input label="Documentation URL (optional)" name="docs" type="url" placeholder="https://docs.yourtool.com" />
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <Input label="Category" name="category" required placeholder="e.g., Code Generation, Vector Databases" />
                    <Input label="Pricing Model" name="pricing" required placeholder="free / freemium / paid / custom" />
                  </div>
                  
                  <Input label="Price Details" name="priceDetails" placeholder="e.g., $20/mo Pro, $40/mo Business" />
                  
                  <div>
                    <label className="label text-text-secondary mb-1.5 block">Description</label>
                    <textarea
                      name="description"
                      required
                      rows={4}
                      className="input-base min-h-[100px] resize-y"
                      placeholder="What does your tool do? Who is it for? What makes it different?"
                    />
                  </div>

                  <div>
                    <label className="label text-text-secondary mb-1.5 block">Best For (comma-separated)</label>
                    <input
                      name="bestFor"
                      type="text"
                      className="input-base"
                      placeholder="e.g., Full-time developers, Teams adopting AI, Complex refactoring"
                    />
                  </div>

                  <div>
                    <label className="label text-text-secondary mb-1.5 block">Tags (comma-separated)</label>
                    <input
                      name="tags"
                      type="text"
                      className="input-base"
                      placeholder="e.g., vscode-fork, autocomplete, chat, agent, typescript, python"
                    />
                  </div>

                  <div>
                    <label className="label text-text-secondary mb-1.5 block">Your Email (for follow-up)</label>
                    <input
                      name="email"
                      type="email"
                      required
                      className="input-base"
                      placeholder="you@company.com"
                    />
                  </div>

                  <div>
                    <label className="label text-text-secondary mb-1.5 block">Why should practitioners use this? (optional)</label>
                    <textarea
                      name="why"
                      rows={3}
                      className="input-base min-h-[80px] resize-y"
                      placeholder="Benchmarks, unique features, real-world usage stories..."
                    />
                  </div>

                  <Button type="submit" className="w-full md:w-auto" size="lg">
                    Submit for Review
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Sponsored Inquiry Form */}
            <Card variant="default" id="sponsored-form" className="border-semantic-sponsored/30">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5 text-semantic-sponsored" /> Sponsored Placement Inquiry
                </CardTitle>
                <CardDescription>
                  Interested in sponsored placement? Fill this out and our partnerships team will reach out within 24 hours.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-6" action="/api/sponsor" method="POST">
                  <div className="grid md:grid-cols-2 gap-6">
                    <Input label="Company Name" name="company" required />
                    <Input label="Tool Name" name="toolName" required />
                  </div>
                  <Input label="Website URL" name="website" type="url" required />
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <Input label="Your Name" name="contactName" required />
                    <Input label="Your Email" name="contactEmail" type="email" required />
                  </div>
                  
                  <div>
                    <label className="label text-text-secondary mb-1.5 block">Interested Placements</label>
                    <div className="flex flex-wrap gap-2">
                      {[
                        'Homepage Featured',
                        'Category Top Placement',
                        'Newsletter Sponsor',
                        'Run of Site',
                        'Custom Package',
                      ].map((opt) => (
                        <label key={opt} className="cursor-pointer">
                          <input type="checkbox" name="placements" value={opt} className="sr-only peer" />
                          <span className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-border-subtle text-body-sm text-text-secondary peer-checked:border-semantic-sponsored peer-checked:bg-semantic-sponsored/15 peer-checked:text-semantic-sponsored transition-colors">
                            {opt}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="label text-text-secondary mb-1.5 block">Budget Range (monthly)</label>
                    <select name="budget" className="select-base">
                      <option value="">Select budget</option>
                      <option value="500-1500">$500 - $1,500</option>
                      <option value="1500-3500">$1,500 - $3,500</option>
                      <option value="3500-10000">$3,500 - $10,000</option>
                      <option value="10000+">$10,000+</option>
                    </select>
                  </div>

                  <div>
                    <label className="label text-text-secondary mb-1.5 block">Additional Details</label>
                    <textarea
                      name="details"
                      rows={4}
                      className="input-base min-h-[100px] resize-y"
                      placeholder="Campaign goals, timeline, target audience, specific requirements..."
                    />
                  </div>

                  <Button type="submit" variant="secondary" className="w-full md:w-auto" size="lg">
                    Send Inquiry
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Guidelines */}
            <Card variant="default">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ExternalLink className="h-5 w-5 text-accent-primary" /> Editorial Guidelines
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="prose prose-invert max-w-none text-body text-text-secondary">
                  <h4>What We Look For</h4>
                  <ul>
                    <li><strong>Real utility:</strong> Tools that solve actual problems for AI practitioners</li>
                    <li><strong>Transparency:</strong> Clear pricing, honest capabilities, no vaporware</li>
                    <li><strong>Quality:</strong> Working product with documentation or demo</li>
                    <li><strong>Relevance:</strong> Focused on AI/ML engineering, not general productivity</li>
                  </ul>
                  <h4>What We Reject</h4>
                  <ul>
                    <li>Waitlist-only products with no public access</li>
                    <li>Tools without clear pricing</li>
                    <li>Generic wrappers with no differentiation</li>
                    <li>Affiliate-driven submissions</li>
                    <li>Marketing fluff without technical substance</li>
                  </ul>
                  <h4>Our Promise</h4>
                  <ul>
                    <li>No pay-to-play for organic listings</li>
                    <li>Sponsored content always clearly labeled</li>
                    <li>Practitioner verification based on real usage</li>
                    <li>Benchmarks published regardless of outcome</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}