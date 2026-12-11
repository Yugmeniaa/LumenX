import Link from 'next/link'
import { clsx } from 'clsx'
import { Github, Twitter, Mail, Rss, ExternalLink } from 'lucide-react'

const FOOTER_LINKS = {
  product: [
    { label: 'Tools Directory', href: '/tools' },
    { label: 'News & Analysis', href: '/news' },
    { label: 'GTA 6 PC Tracker', href: '/gta6' },
    { label: 'Newsletter', href: '/newsletter' },
    { label: 'Submit a Tool', href: '/submit' },
  ],
  company: [
    { label: 'About', href: '/about' },
    { label: 'Sponsorship', href: '/sponsor' },
    { label: 'Careers', href: '/careers' },
    { label: 'Press', href: '/press' },
    { label: 'Contact', href: '/contact' },
  ],
  legal: [
    { label: 'Privacy', href: '/privacy' },
    { label: 'Terms', href: '/terms' },
    { label: 'Cookie Policy', href: '/cookies' },
  ],
  social: [
    { label: 'GitHub', href: 'https://github.com/ainexus', icon: Github, external: true },
    { label: 'Twitter', href: 'https://twitter.com/ainexus', icon: Twitter, external: true },
    { label: 'Email', href: 'mailto:hello@ainexus.dev', icon: Mail, external: true },
    { label: 'RSS', href: '/rss.xml', icon: Rss, external: false },
  ],
}

export function Footer() {
  return (
    <footer className="border-t border-border-subtle bg-base-elevated/50" role="contentinfo">
      <div className="section-container py-12 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
          <div className="col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4" aria-label="LumenX Home">
              <span className="font-mono font-light text-display-m text-text-primary">
                AI<span className="text-accent-primary">.</span>Nexus
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-accent-primary" aria-hidden="true" />
            </Link>
            <p className="text-body text-text-secondary mb-6 max-w-xs">
              The definitive AI platform for practitioners. Search tools, read expert analysis, track GTA 6 ports. No fluff — just signal.
            </p>
            <div className="flex items-center gap-4">
              {FOOTER_LINKS.social.slice(0, 3).map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-text-secondary hover:text-accent-primary transition-colors"
                  aria-label={item.label}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                >
                  <item.icon className="h-5 w-5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Product links">
            <h3 className="font-mono text-headline-s text-text-primary mb-4">Product</h3>
            <ul className="space-y-3" role="list">
              {FOOTER_LINKS.product.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-body text-text-secondary hover:text-accent-primary transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company links">
            <h3 className="font-mono text-headline-s text-text-primary mb-4">Company</h3>
            <ul className="space-y-3" role="list">
              {FOOTER_LINKS.company.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-body text-text-secondary hover:text-accent-primary transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Legal links">
            <h3 className="font-mono text-headline-s text-text-primary mb-4">Legal</h3>
            <ul className="space-y-3" role="list">
              {FOOTER_LINKS.legal.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-body text-text-secondary hover:text-accent-primary transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="pt-8 border-t border-border-subtle">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-body-sm text-text-muted">
              © {new Date().getFullYear()} LumenX. Built by practitioners, for practitioners.
            </p>
            <div className="flex items-center gap-6 text-body-sm text-text-muted">
              <span>Dark mode only — by design</span>
              <a
                href="/rss.xml"
                className="flex items-center gap-1.5 hover:text-accent-primary transition-colors"
              >
                <Rss className="h-4 w-4" aria-hidden="true" />
                RSS Feed
              </a>
              <a
                href="https://github.com/ainexus"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-accent-primary transition-colors"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                Open Source
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}