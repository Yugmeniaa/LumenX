# LumenX — Product Context

## What is this?
**LumenX** — A hybrid AI news + tools platform. The destination for AI practitioners, builders, and enthusiasts to discover tools, stay current on breakthroughs, and go deeper with expert analysis. Plus a dedicated tracking section for the unofficial GTA 6 PC port scene.

## Who is it for?
**Primary:** AI engineers, researchers, product builders, technical founders — people who *build* with AI daily
**Secondary:** Power users, creators, students tracking the AI landscape
**Tertiary:** GTA modding community tracking PC port progress

## What does it need to do?
1. **Tools Directory** — Searchable, filterable catalog of 500+ AI tools with categories, pricing, verified reviews, "best for" tags
2. **News & Analysis** — Daily AI news, weekly deep-dives, model release breakdowns, industry analysis
3. **Newsletter Hub** — Weekly "LumenX Digest" with 5-tool spotlight, 3 must-read articles, 1 contrarian take
4. **GTA 6 PC Port Tracker** — Live tracker of unofficial port projects with repo links, progress, compatibility
5. **Sponsored Listings** — Native-feeling featured placements for tool vendors (primary revenue)

## Visual Premise
Technical, precise, developer-native aesthetic. Dark-first with a single electric accent (cyan/teal). Monospace for code/technical data, clean sans for reading. High information density without clutter. Feels like a tool you'd use daily, not a marketing page.

## Tone & Voice
- **Direct, no fluff** — "This tool does X" not "Unlock the power of X"
- **Opinionated but evidence-backed** — "Best for solo devs" with benchmarks
- **Insider perspective** — Written by practitioners, not content marketers
- **Skeptical of hype** — Calls out vaporware, benchmarks real performance

## Technical Constraints
- **Framework:** Next.js 15 (App Router) + TypeScript + Tailwind CSS
- **Deployment:** Vercel (edge functions for search, ISR for articles)
- **CMS:** MDX for articles, JSON for tools directory, headless for newsletter
- **Search:** Algolia or Meilisearch (tools + articles)
- **Auth:** NextAuth (GitHub, Discord for community features)
- **Database:** PostgreSQL (Prisma) for user data, newsletter, sponsored listings
- **Analytics:** Plausible (privacy-first)

## Differentiators
- **No affiliate links in main directory** — Trust signal. Sponsored = clearly labeled, separate section
- **Real benchmarks** — We test tools, publish latency/quality/cost data
- **GTA 6 tracker** — Unique cross-audience pull (gamers + devs)
- **Community annotations** — Verified practitioners add "field notes" to tools
- **Weekly "Signal vs Noise"** — Curated, not aggregated

## Success Metrics
- 50k MAU by month 6
- 15k newsletter subs (40%+ open rate)
- 200+ verified practitioner contributors
- 10+ sponsored listings/month at $500-2000 each
- Top 3 for "AI tools directory", "AI news", "GTA 6 PC port" queries

## Design References
- **Linear** — Precision, density, purple accent → our cyan/teal
- **Vercel** — Black/white precision, Geist font → our monospace + sans
- **Stripe** — Refined gradients, weight-300 elegance → subtle depth
- **GitHub** — Code-native density, Mona Sans → our technical tables
- **Tailwind** — White drafting sheet → our dark-first inverse