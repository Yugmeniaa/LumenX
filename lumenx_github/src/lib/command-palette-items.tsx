import { Tool } from '@/lib/data/tools'
import { Article } from '@/lib/data/articles'
import { GTAProject } from '@/lib/data/gta6'
import { tools } from '@/lib/data/tools'
import { articles } from '@/lib/data/articles'
import { gtaProjects } from '@/lib/data/gta6'
import { Box, FileText, Zap, Mail, Github, ExternalLink } from 'lucide-react'
import { CommandPaletteItem } from '@/components/ui/command-palette'

export function getCommandPaletteItems(): CommandPaletteItem[] {
  const items: CommandPaletteItem[] = []

  // Tools
  tools.slice(0, 20).forEach((tool: Tool) => {
    items.push({
      id: `tool-${tool.id}`,
      title: tool.name,
      description: tool.description,
      category: 'tools',
      href: `/tools/${tool.slug}`,
      icon: <Box className="h-4 w-4" />,
    })
  })

  // Articles
  articles.slice(0, 15).forEach((article: Article) => {
    items.push({
      id: `article-${article.id}`,
      title: article.title,
      description: article.description,
      category: 'articles',
      href: `/news/${article.slug}`,
      icon: <FileText className="h-4 w-4" />,
    })
  })

  // GTA Projects
  gtaProjects.forEach((project: GTAProject) => {
    items.push({
      id: `gta-${project.id}`,
      title: project.name,
      description: project.description,
      category: 'gta',
      href: `/gta6/${project.slug}`,
      icon: <Zap className="h-4 w-4" />,
    })
  })

  // Shortcuts
  items.push(
    {
      id: 'shortcut-tools',
      title: 'Tools Directory',
      description: 'Browse all 500+ AI tools',
      category: 'shortcut',
      href: '/tools',
      icon: <Box className="h-4 w-4" />,
      shortcut: 'T',
    },
    {
      id: 'shortcut-news',
      title: 'Latest News',
      description: 'Read latest AI news and analysis',
      category: 'shortcut',
      href: '/news',
      icon: <FileText className="h-4 w-4" />,
      shortcut: 'N',
    },
    {
      id: 'shortcut-gta',
      title: 'GTA 6 Tracker',
      description: 'Track unofficial PC port projects',
      category: 'shortcut',
      href: '/gta6',
      icon: <Zap className="h-4 w-4" />,
      shortcut: 'G',
    },
    {
      id: 'shortcut-newsletter',
      title: 'Newsletter Archive',
      description: 'Browse past issues',
      category: 'shortcut',
      href: '/newsletter',
      icon: <Mail className="h-4 w-4" />,
      shortcut: 'L',
    },
    {
      id: 'shortcut-submit',
      title: 'Submit a Tool',
      description: 'Add your AI tool to the directory',
      category: 'shortcut',
      href: '/submit',
      icon: <Github className="h-4 w-4" />,
      shortcut: 'S',
    },
    {
      id: 'shortcut-github',
      title: 'GitHub Repository',
      description: 'View source code on GitHub',
      category: 'shortcut',
      href: 'https://github.com/ainexus',
      icon: <ExternalLink className="h-4 w-4" />,
    }
  )

  return items
}