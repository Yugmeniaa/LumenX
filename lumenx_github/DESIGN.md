# AI Nexus — Design System

## 1. Visual Theme & Atmosphere
**Mode:** Persuade (landing, tools directory) + Operate (search, filters, account) + Read (articles, newsletters)
**Mood:** Technical precision, insider credibility, high information density without cognitive load
**Philosophy:** "Built by practitioners, for practitioners." Every pixel earns its place. No marketing fluff, no decorative gradients. Dark-first, code-native aesthetic.

## 2. Color Palette & Roles

| Role | Token | Hex | Usage |
|------|-------|-----|-------|
| **Background (base)** | `bg-base` | `#0a0a0f` | Page background, cards |
| **Background (elevated)** | `bg-elevated` | `#11111a` | Modals, dropdowns, hover states |
| **Background (interactive)** | `bg-interactive` | `#1a1a24` | Button hover, input focus, row hover |
| **Border (subtle)** | `border-subtle` | `#2a2a3a` | Card borders, dividers, input borders |
| **Border (emphasis)** | `border-emphasis` | `#00d4aa` | Focus rings, active states, accent borders |
| **Text (primary)** | `text-primary` | `#f0f0f5` | Headlines, body copy |
| **Text (secondary)** | `text-secondary` | `#a0a0b0` | Meta, descriptions, timestamps |
| **Text (muted)** | `text-muted` | `#6a6a7a` | Placeholders, disabled, footnotes |
| **Accent (primary)** | `accent-primary` | `#00d4aa` | CTAs, links, active indicators, key metrics |
| **Accent (hover)** | `accent-hover` | `#00e8bb` | Button hover, link hover |
| **Accent (subtle)** | `accent-subtle` | `#00d4aa15` | Badge backgrounds, highlight rows |
| **Warning** | `semantic-warning` | `#ffb800` | Beta tags, deprecation notices |
| **Danger** | `semantic-danger` | `#ff4d6a` | Deprecated tools, critical alerts |
| **Success** | `semantic-success` | `#00d4aa` | Verified badges, positive metrics |
| **Sponsored** | `semantic-sponsored` | `#7c3aed` | Sponsored listings, promoted badges |

**Dark-only.** No light mode. Practitioners work in dark.

## 3. Typography Rules

| Level | Font | Size | Weight | Line Height | Letter Spacing | Usage |
|-------|------|------|--------|-------------|----------------|-------|
| **Display XL** | `JetBrains Mono` | `clamp(2.5rem, 5vw, 4rem)` | 300 | 1.1 | `-0.03em` | Hero headlines, landing |
| **Display L** | `JetBrains Mono` | `clamp(1.75rem, 3.5vw, 2.5rem)` | 400 | 1.15 | `-0.02em` | Section headers, article titles |
| **Display M** | `JetBrains Mono` | `clamp(1.25rem, 2.5vw, 1.5rem)` | 400 | 1.2 | `-0.01em` | Card titles, tool names |
| **Headline S** | `Geist` | `1.125rem` | 600 | 1.3 | `0` | Subsections, sidebar headers |
| **Body LG** | `Geist` | `1.0625rem` | 400 | 1.6 | `0` | Article body, descriptions |
| **Body** | `Geist` | `0.9375rem` | 400 | 1.55 | `0` | Default body, tool descriptions |
| **Body SM** | `Geist` | `0.8125rem` | 400 | 1.5 | `0` | Meta, captions, footnotes |
| **Mono LG** | `JetBrains Mono` | `0.9375rem` | 400 | 1.5 | `0` | Code blocks, technical specs |
| **Mono** | `JetBrains Mono` | `0.8125rem` | 400 | 1.5 | `0` | Inline code, CLI commands, repo URLs |
| **Mono XS** | `JetBrains Mono` | `0.75rem` | 400 | 1.4 | `0` | Badges, version numbers, timestamps |
| **Label** | `Geist` | `0.75rem` | 500 | 1.4 | `0.02em` | Form labels, filter chips, nav items |
| **Button** | `Geist` | `0.875rem` | 500 | 1 | `0` | Buttons, CTAs |

**Font Loading:** `next/font` with `display: swap`, preload both. Variable fonts where available.

## 4. Component Stylings

### Buttons
| Variant | Background | Text | Border | Hover | Focus | Usage |
|---------|------------|------|--------|-------|-------|-------|
| **Primary** | `accent-primary` | `bg-base` | none | `accent-hover` | `ring-2 ring-accent-primary` | Main CTAs |
| **Secondary** | `transparent` | `text-primary` | `border-subtle` | `bg-interactive` | `ring-2 ring-accent-primary` | Secondary actions |
| **Ghost** | `transparent` | `text-secondary` | none | `text-primary` + `bg-interactive` | `ring-2 ring-accent-primary` | Tertiary, inline |
| **Danger** | `semantic-danger` | `bg-base` | none | `brightness-110` | `ring-2 ring-semantic-danger` | Delete, destructive |
| **Sponsored** | `semantic-sponsored` | `white` | none | `brightness-110` | `ring-2 ring-semantic-sponsored` | Sponsored CTAs |

**States:** `disabled` = `opacity-40 cursor-not-allowed`. `loading` = spinner + `pointer-events-none`.
**Sizes:** `sm` (h-8 px-3), `md` (h-10 px-4), `lg` (h-12 px-6).

### Cards
| Variant | Background | Border | Padding | Radius | Shadow | Usage |
|---------|------------|--------|---------|--------|--------|-------|
| **Tool Card** | `bg-base` | `border-subtle` | `p-5` | `rounded-xl` | `shadow-sm` | Tools directory grid |
| **Tool Card (hover)** | `bg-elevated` | `border-emphasis` | `p-5` | `rounded-xl` | `shadow-md` | Hover state |
| **Article Card** | `bg-base` | `border-subtle` | `p-6` | `rounded-xl` | `shadow-sm` | News/articles grid |
| **Featured Card** | `bg-elevated` | `border-emphasis` | `p-8` | `rounded-2xl` | `shadow-lg` | Hero featured tool |
| **Sponsored Card** | `bg-elevated` | `border-semantic-sponsored` | `p-5` | `rounded-xl` | `shadow-sm` | Sponsored listings |
| **GTA Project Card** | `bg-base` | `border-subtle` | `p-5` | `rounded-xl` | `shadow-sm` | GTA 6 tracker |

**Interactive:** All cards have `transition-colors duration-150` on hover.

### Inputs & Controls
| Element | Base | Focus | Error | Disabled |
|---------|------|-------|-------|----------|
| **Text Input** | `bg-base border-subtle` | `border-accent-primary ring-2 ring-accent-primary/20` | `border-semantic-danger` | `bg-interactive opacity-50` |
| **Select** | `bg-base border-subtle` | `border-accent-primary ring-2 ring-accent-primary/20` | `border-semantic-danger` | `bg-interactive opacity-50` |
| **Checkbox** | `bg-base border-subtle` | `border-accent-primary ring-2 ring-accent-primary/20` | — | `opacity-50` |
| **Radio** | `bg-base border-subtle` | `border-accent-primary ring-2 ring-accent-primary/20` | — | `opacity-50` |
| **Switch** | `bg-interactive border-subtle` | `ring-2 ring-accent-primary/20` | — | `opacity-50` |
| **Slider** | `bg-interactive` | `ring-2 ring-accent-primary/20` | — | `opacity-50` |

**Accent color** for checked/active states: `accent-primary`.

### Navigation
- **Top Bar:** Fixed, `bg-base/80 backdrop-blur-lg border-b border-subtle`, height `h-14`
- **Logo:** `JetBrains Mono` 300, `text-primary`, accent dot in `accent-primary`
- **Nav Items:** `Label` font, `text-secondary` → `text-primary` on hover
- **Search:** Command palette style (⌘K), `bg-elevated border-subtle rounded-xl`
- **Mobile:** Slide-over drawer, same styling

### Tables (Tools Directory, GTA Tracker)
| Element | Styling |
|---------|---------|
| **Container** | `overflow-x-auto rounded-xl border border-subtle` |
| **Header** | `bg-elevated text-secondary Label font uppercase tracking-wider` |
| **Row** | `border-t border-subtle hover:bg-interactive transition-colors` |
| **Cell** | `px-4 py-3 Body` |
| **Sortable** | `cursor-pointer select-none` with chevron indicator |
| **Pinned Columns** | `sticky left-0 bg-base z-10 shadow-md` |

### Badges & Tags
| Variant | Background | Text | Border | Usage |
|---------|------------|------|--------|-------|
| **Category** | `accent-subtle` | `accent-primary` | none | Tool categories |
| **Pricing** | `bg-interactive` | `text-secondary` | `border-subtle` | Free/Freemium/Paid |
| **Verified** | `accent-subtle` | `semantic-success` | none | Practitioner verified |
| **Sponsored** | `semantic-sponsored/15` | `semantic-sponsored` | none | Sponsored listings |
| **Beta** | `semantic-warning/15` | `semantic-warning` | none | Beta tools |
| **Deprecated** | `semantic-danger/15` | `semantic-danger` | none | Deprecated tools |
| **GTA Status** | `accent-subtle` | `accent-primary` | none | Active/Stalled/Complete |

### Article/Newsletter Components
- **Prose:** `prose prose-invert max-w-none` with custom token mapping
- **Code Blocks:** `bg-elevated border border-subtle rounded-xl p-4 Mono LG`
- **Callouts:** `border-l-4 pl-4 my-4` with accent colors (info/warning/danger)
- **Blockquotes:** `border-l-2 border-accent-primary pl-4 italic text-secondary`
- **Newsletter Card:** `bg-elevated border border-subtle rounded-xl p-6` with issue meta

## 5. Layout Principles

### Spacing Scale (4px base)
| Token | Value | Usage |
|-------|-------|-------|
| `space-1` | `4px` | Inline gaps, icon-text |
| `space-2` | `8px` | Tight groups, badge stacks |
| `space-3` | `12px` | Form field gaps, card internal |
| `space-4` | `16px` | Standard rhythm, section gaps |
| `space-5` | `20px` | Card padding, comfortable gaps |
| `space-6` | `24px` | Section spacing, grid gaps |
| `space-8` | `32px` | Major section breaks |
| `space-10` | `40px` | Page-level margins |
| `space-12` | `48px` | Hero vertical padding |
| `space-16` | `64px` | Landing section breaks |

### Grid System
- **Container:** `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`
- **Tools Grid:** `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5`
- **Articles Grid:** `grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6`
- **Dashboard:** `grid-cols-1 lg:grid-cols-4 gap-6` (sidebar + main)
- **GTA Tracker:** `grid-cols-1 lg:grid-cols-2 gap-5`

### Breakpoints
| Token | Value | Target |
|-------|-------|--------|
| `sm` | `640px` | Mobile landscape |
| `md` | `768px` | Tablet |
| `lg` | `1024px` | Desktop |
| `xl` | `1280px` | Wide desktop |
| `2xl` | `1536px` | Ultra-wide |

### Whitespace Philosophy
**Generous but not wasteful.** High information density for practitioners. Reduce chrome, maximize signal. Cards breathe with `p-5` not `p-8`. Tables compact with `py-3` not `py-4`.

## 6. Depth & Elevation

| Level | Shadow | Border | Usage |
|-------|--------|--------|-------|
| **0 (Base)** | `none` | `border-subtle` | Cards, inputs, default surfaces |
| **1 (Raised)** | `shadow-sm` | `border-subtle` | Hover cards, dropdowns |
| **2 (Overlay)** | `shadow-md` | `border-emphasis` | Modals, command palette, tooltips |
| **3 (Modal)** | `shadow-lg` | `border-emphasis` | Full-screen modals, drawers |
| **4 (Pinned)** | `shadow-xl` | `border-emphasis` | Sticky headers, pinned columns |

**No colored shadows.** Only neutral depth. Accent color reserved for borders/rings on interactive states.

## 7. Do's and Don'ts

### Do
- Use `JetBrains Mono` for all technical data (versions, dates, repo URLs, CLI commands, metrics)
- Use `Geist` for all reading content (articles, descriptions, UI labels)
- Keep `accent-primary` (#00d4aa) exclusive to interactive/active states
- Mark sponsored content with `semantic-sponsored` purple — transparent, not deceptive
- Show real benchmarks: latency (ms), cost ($/1k tokens), quality scores
- Let practitioners add "field notes" — verified badge + name + affiliation
- Use density: tables > cards for comparison, lists > grids for scanning
- Command palette (⌘K) for power users — search tools, articles, GTA projects
- Respect `prefers-reduced-motion` — instant transitions for those users

### Don't
- Don't use purple-to-blue gradients (AI cliché)
- Don't use floating cards with soft shadows everywhere
- Don't use rounded-2xl on everything — `rounded-xl` for cards, `rounded-lg` for inputs
- Don't hide pricing — show "Free / $20/mo / Custom" prominently
- Don't use "Unlock," "Revolutionize," "Seamless," "Game-changer"
- Don't mix `accent-primary` with other accent colors
- Don't use light mode — dark-only is a feature, not a bug
- Don't paginate — infinite scroll with URL sync for tools/articles
- Don't require auth to browse — only for newsletter, bookmarks, field notes

## 8. Responsive Behavior

| Component | Mobile (<640) | Tablet (640-1024) | Desktop (>1024) |
|-----------|---------------|-------------------|-----------------|
| **Tools Grid** | 1 col, stacked cards | 2 cols | 3-4 cols |
| **Articles Grid** | 1 col | 2 cols | 3 cols |
| **Nav** | Hamburger → drawer | Full horizontal | Full horizontal |
| **Search** | Full-screen modal | Command palette | Command palette |
| **Tables** | Horizontal scroll, pinned first col | Horizontal scroll, 2 pinned | Full, 2-3 pinned |
| **GTA Tracker** | Stacked cards | 2-col grid | 2-col grid + sidebar |
| **Newsletter Form** | Full width | Inline with hero | Inline with hero |
| **Article Prose** | `prose-sm` | `prose-base` | `prose-lg` |

**Touch Targets:** Minimum `44x44px` (h-11 w-11). Buttons `h-10` min.

## 9. Agent Prompt Guide

### Quick Color Reference
```css
/* Copy-paste for quick prototyping */
--bg-base: #0a0a0f;
--bg-elevated: #11111a;
--bg-interactive: #1a1a24;
--border-subtle: #2a2a3a;
--border-emphasis: #00d4aa;
--text-primary: #f0f0f5;
--text-secondary: #a0a0b0;
--text-muted: #6a6a7a;
--accent-primary: #00d4aa;
--accent-hover: #00e8bb;
--accent-subtle: rgba(0, 212, 170, 0.08);
--sponsored: #7c3aed;
```

### Ready-to-Use Prompts

**New Tool Card:**
> Create a tool card component following AI Nexus design system. Dark base (#0a0a0f), subtle border (#2a2a3a), hover elevates to #11111a with cyan accent border (#00d4aa). JetBrains Mono for tool name/version, Geist for description. Badges: category (cyan/10%), pricing (neutral), verified (green), sponsored (purple/10%). Hover: border cyan, subtle shadow. Clickable row → tool detail page.

**Article List Item:**
> Article card: dark base, subtle border, p-6, rounded-xl. JetBrains Mono display-m for title (clamp 1.25-1.5rem), Geist body for excerpt. Meta row: source badge (category style), author (mono XS), date (mono XS), read time. Hover: bg-elevated, border-accent. Full card link.

**GTA 6 Project Tracker Card:**
> Project card for unofficial GTA 6 PC ports. Dark base, subtle border. Top: project name (JetBrains Mono display-m), status badge (Active/Stalled/Complete). Row: repo link (mono, external icon), last commit (mono XS), progress bar (cyan accent). Body: description (Geist body). Footer: contributors count, stars, license. Hover: border cyan.

**Newsletter Signup:**
> Inline form: email input (dark base, subtle border, focus cyan ring), submit button (primary cyan, hover brighter). Ghost link "See past issues" → archive. Success toast: "Welcome to 15,000+ practitioners" with accent checkmark.

**Sponsored Tool Row:**
> Sponsored listing card: elevated bg (#11111a), purple border (#7c3aed), "Sponsored" badge (purple/10% bg, purple text). Same structure as tool card but visually distinct. CTA button: purple bg, white text. Hover: purple brighter. Clear separation from organic results.

**Command Palette (⌘K):**
> Full-screen overlay: bg-elevated/95 backdrop-blur, border-subtle. Input: full width, mono LG, focus ring cyan. Results: grouped by Tools/Articles/GTA Projects/Newsletter. Keyboard nav: ↑↓, Enter to open, Esc to close. Recent searches, shortcuts hints.

### Anti-Patterns to Flag
- Any gradient background → replace with solid `bg-base` or `bg-elevated`
- `rounded-2xl` on standard cards → use `rounded-xl`
- Light mode colors → this is dark-only
- Generic "card grid" for tools directory → prefer dense table view with card toggle
- Affiliate links in organic results → sponsored section only, clearly labeled
- Marketing copy ("unlock," "revolutionize") → direct, evidence-based language