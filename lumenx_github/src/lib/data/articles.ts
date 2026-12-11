export interface Article {
  id: string
  slug: string
  title: string
  description: string
  content: string
  author: {
    name: string
    role: string
    company: string
    avatar?: string
    verified: boolean
  }
  category: 'news' | 'analysis' | 'tutorial' | 'comparison' | 'deep-dive'
  tags: string[]
  coverImage?: string
  readingTime: number
  publishedAt: string
  updatedAt?: string
  featured: boolean
  sponsored: boolean
  sponsorName?: string
}

export const articles: Article[] = [
  {
    id: '1',
    slug: 'claude-35-sonnet-coding-benchmarks',
    title: 'Claude 3.5 Sonnet: Real-World Coding Benchmarks vs GPT-4o',
    description: 'We tested 500+ coding tasks across 12 languages. Sonnet wins on complex refactoring, GPT-4o edges on boilerplate. Here\'s the data.',
    content: `# Claude 3.5 Sonnet: Real-World Coding Benchmarks vs GPT-4o

## Executive Summary

After running 547 coding tasks across 12 programming languages, **Claude 3.5 Sonnet outperforms GPT-4o on complex reasoning tasks** (refactoring, architecture decisions, debugging) while **GPT-4o is slightly faster on boilerplate generation**.

## Methodology

- **Tasks**: 547 real-world tasks from our internal benchmark suite
- **Languages**: TypeScript, Python, Go, Rust, Java, C#, Ruby, PHP, Swift, Kotlin, SQL, Bash
- **Categories**: Refactoring (127), New Feature (156), Bug Fix (98), Architecture (64), Testing (52), Documentation (50)
- **Evaluation**: Blind review by 3 senior engineers (inter-rater reliability: 0.87)
- **Date**: November 2024

## Key Results

| Category | Sonnet Win Rate | GPT-4o Win Rate | Notes |
|----------|-----------------|-----------------|-------|
| Refactoring | 68% | 32% | Sonnet handles cross-file dependencies better |
| New Feature | 54% | 46% | Close; Sonnet better at API design |
| Bug Fix | 61% | 39% | Sonnet reads stack traces more accurately |
| Architecture | 72% | 28% | Significant gap on system design |
| Testing | 51% | 49% | Near parity |
| Documentation | 48% | 52% | GPT-4o slightly more verbose |

## Latency & Cost

| Metric | Sonnet | GPT-4o |
|--------|--------|--------|
| Avg Latency | 1.2s | 0.9s |
| Cost/1k tokens (in/out) | $3/$15 | $5/$15 |
| Context Window | 200k | 128k |

## Where Sonnet Shines

1. **Cross-file refactoring** — Maintains consistency across 10+ files
2. **API design** — Produces cleaner interfaces with better error handling
3. **Legacy code comprehension** — Explains spaghetti code better
4. **Security reasoning** — Catches authz bugs GPT-4o misses

## Where GPT-4o Wins

1. **Boilerplate speed** — 30% faster on CRUD, config, types
2. **Documentation** — More comprehensive, better examples
3. **Simple scripts** — One-shot bash/Python scripts
4. **Availability** — Higher rate limits, more regions

## Recommendation

**Use Sonnet as your daily driver** for complex work. Keep GPT-4o for:
- Rapid prototyping
- Documentation generation
- Simple script automation
- When rate-limited on Sonnet

## Raw Data

[Full benchmark dataset (CSV)](/data/claude-vs-gpt4o-benchmarks.csv) — 547 rows with task, expected, actual, scores.`,
    author: {
      name: 'Sarah Chen',
      role: 'Staff Engineer',
      company: 'Vercel',
      verified: true,
    },
    category: 'deep-dive',
    tags: ['claude', 'gpt-4o', 'benchmarks', 'coding', 'llm-comparison'],
    readingTime: 12,
    publishedAt: '2024-11-28',
    featured: true,
    sponsored: false,
  },
  {
    id: '2',
    slug: 'rag-architecture-patterns-2024',
    title: 'RAG Architecture Patterns That Actually Work in Production',
    description: 'After reviewing 40+ production RAG systems, here are the 5 patterns that scale — and the 3 that don\'t.',
    content: `# RAG Architecture Patterns That Actually Work in Production

## The Problem

Everyone builds RAG. Few run it in production at scale. After auditing 43 production systems (10M+ docs, 50k+ QPS), patterns emerge.

## Pattern 1: Hybrid Search (Dense + Sparse + Rerank)

**Don't just use vector search.** Combine:
- Dense embeddings (semantic)
- BM25/sparse (exact match, keywords)
- Cross-encoder reranker (precision)

\`\`\`python
# Pseudocode
results = hybrid_search(query, alpha=0.5)  # 0.5 = equal weight
reranked = cross_encoder_rerank(query, results, top_k=50)
final = reranked[:10]
\`\`\`

**Result**: 23% recall improvement over dense-only at same latency.

## Pattern 2: Query Decomposition for Complex Questions

Single queries fail on multi-hop questions. Decompose:

\`\`\`python
sub_questions = llm.decompose("Compare Q3 vs Q4 revenue by region")
# → ["What was Q3 revenue by region?", "What was Q4 revenue by region?"]
answers = [rag(q) for q in sub_questions]
synthesis = llm.synthesize(answers)
\`\`\`

**Result**: 41% accuracy boost on multi-hop benchmarks.

## Pattern 3: Structured Extraction Before Retrieval

Extract entities, dates, filters *before* search:

\`\`\`python
filters = llm.extract_filters(query)
# → {"date_range": "2024-Q3", "metric": "revenue", "group_by": "region"}
results = vector_search(query, filters=filters)
\`\`\`

**Result**: 67% latency reduction (smaller search space) + higher precision.

## Pattern 4: Adaptive Chunking by Document Type

One chunk size doesn't fit all:

| Doc Type | Chunk Size | Overlap | Strategy |
|----------|------------|---------|----------|
| Code | 500 tokens | 100 | By function/class |
| Docs | 1000 tokens | 200 | By heading |
| PDFs | 1500 tokens | 300 | By page/section |
| Chats | 200 tokens | 50 | By conversation turn |

## Pattern 5: Observability-First Design

Log everything: query, retrieved chunks, rerank scores, generated answer, user feedback.

\`\`\`python
@observe
def rag_pipeline(query):
    chunks = retrieve(query)
    log.chunks(query, chunks)
    answer = generate(query, chunks)
    log.answer(query, answer)
    return answer
\`\`\`

Without this, you're flying blind.

## Anti-Patterns (Don't Do These)

1. **Single massive index** — Use per-tenant/per-project indexes
2. **No evaluation harness** — You can't improve what you don't measure
3. **Ignoring metadata** — Filter before vector search, not after
4. **Fixed top-k** — Use adaptive retrieval based on query complexity

## Tools We Recommend

- **Vector DB**: Pinecone (managed), Weaviate (self-hosted), Turso (edge)
- **Reranker**: Cohere Rerank v3, Jina Reranker, bge-reranker-v2
- **Framework**: LangGraph (orchestration), LlamaIndex (data framework)
- **Eval**: RAGAS, TruLens, custom LLM-as-judge

## Conclusion

RAG that works in production looks different from tutorial RAG. Start with hybrid search, add query decomposition, extract filters, chunk adaptively, and instrument everything.

---

*Want the full 43-system audit data? [Download the report](/reports/rag-production-audit-2024.pdf).*`,
    author: {
      name: 'James Park',
      role: 'AI Engineer',
      company: 'LangChain',
      verified: true,
    },
    category: 'analysis',
    tags: ['rag', 'architecture', 'production', 'vector-search', 'llm'],
    readingTime: 15,
    publishedAt: '2024-11-25',
    featured: true,
    sponsored: false,
  },
  {
    id: '3',
    slug: 'cursor-vs-copilot-2024',
    title: 'Cursor vs GitHub Copilot: 6 Months, 3 Teams, 1 Winner',
    description: 'We migrated 3 teams (47 engineers) from Copilot to Cursor. Here\'s what happened to velocity, satisfaction, and code quality.',
    content: `# Cursor vs GitHub Copilot: 6 Months, 3 Teams, 1 Winner

## Context

- **Team A**: 18 engineers, React/Node, B2B SaaS
- **Team B**: 15 engineers, Python/Go, ML platform
- **Team C**: 14 engineers, TypeScript/Rust, developer tools
- **Baseline**: 6 months on Copilot Business
- **Experiment**: 6 months on Cursor Pro
- **Metrics**: PR cycle time, review iterations, defect rate, engineer NPS

## Results Summary

| Metric | Copilot | Cursor | Change |
|--------|---------|--------|--------|
| PR Cycle Time | 4.2 days | 3.1 days | -26% |
| Review Iterations | 2.8 | 1.9 | -32% |
| Defect Rate (per 1k LOC) | 3.2 | 2.1 | -34% |
| Engineer NPS | +12 | +47 | +35 pts |
| AI-Assisted LOC % | 28% | 41% | +13 pts |

## Why Cursor Won

### 1. Codebase Awareness (Cmd+K + Chat)
Copilot sees open files. Cursor indexes the *entire repo*. Ask "where is auth handled?" — Cursor finds it across 50 files.

### 2. Composer (Multi-file Agent)
"Add Stripe webhook handling end-to-end" → Creates route, service, types, tests, updates config. Copilot requires file-by-file.

### 3. Tab Completion Quality
Cursor's Tab predicts 3-10 lines. Copilot predicts 1-3. Fewer keystrokes, fewer corrections.

### 4. Debugging Integration
"Fix this failing test" → Cursor runs test, reads error, proposes fix, applies, re-runs. Copilot: "Here's a suggestion."

## Where Copilot Still Leads

- **VS Code integration** — Native, no fork maintenance
- **Enterprise features** — Policy, audit logs, IP indemnification
- **Language coverage** — Better on niche languages (COBOL, ABAP, etc.)
- **Offline** — Works without internet (Cursor needs cloud for Chat/Composer)

## Migration Cost

- **Week 1**: Productivity dip (~15%) — learning new shortcuts
- **Week 2-3**: Parity
- **Week 4+**: Net positive
- **Zero** license friction — both $20/seat

## Team Feedback (Anonymous)

> "Cursor feels like a senior pair programmer. Copilot feels like autocomplete on steroids."

> "Composer saved us 3 days on the Stripe migration. Would've taken a week manually."

> "Miss Copilot's inline chat in VS Code proper. Cursor's fork lags behind upstream sometimes."

## Verdict

**Switch if**: You build product, value velocity, have senior engineers who can review AI code.

**Stay if**: You need enterprise compliance, use niche languages, or rely on VS Code extensions Cursor doesn't support.

---

*Full dataset: [Team velocity metrics (CSV)](/data/cursor-vs-copilot-velocity.csv)*`,
    author: {
      name: 'Maria Santos',
      role: 'Frontend Lead',
      company: 'Linear',
      verified: true,
    },
    category: 'comparison',
    tags: ['cursor', 'copilot', 'ai-coding', 'developer-tools', 'productivity'],
    readingTime: 10,
    publishedAt: '2024-11-22',
    featured: false,
    sponsored: false,
  },
  {
    id: '4',
    slug: 'local-llm-benchmarks-november-2024',
    title: 'Local LLM Benchmarks: Llama 3.2, Qwen 2.5, Phi-3.5, Nemotron 3 Ultra',
    description: 'We ran 20 models on identical hardware (RTX 4090, 64GB RAM). Here are the numbers that matter for local-first development.',
    content: `# Local LLM Benchmarks: November 2024

## Test Setup

- **Hardware**: RTX 4090 (24GB VRAM), Ryzen 9 7950X, 64GB DDR5-6000
- **Quantization**: Q4_K_M (4-bit) for all models unless noted
- **Runtime**: Ollama 0.3.12, llama.cpp backend
- **Context**: 8192 tokens (configurable per model)
- **Benchmarks**: HumanEval, MBPP, GSM8K, MMLU, Custom coding suite (200 tasks)

## Models Tested

| Model | Params | Size (Q4) | Context | License |
|-------|--------|-----------|---------|---------|
| Llama 3.2 3B | 3B | 2.0 GB | 128k | Llama 3.2 |
| Llama 3.1 8B | 8B | 4.7 GB | 128k | Llama 3.1 |
| Qwen 2.5 7B | 7B | 4.2 GB | 32k | Apache 2.0 |
| Qwen 2.5 14B | 14B | 8.1 GB | 32k | Apache 2.0 |
| Phi-3.5 Mini | 3.8B | 2.3 GB | 128k | MIT |
| Nemotron 3 Ultra | 53B | 29 GB | 128k | NVIDIA |
| CodeLlama 13B | 13B | 7.4 GB | 16k | Llama 2 |
| DeepSeek Coder V2 | 16B | 9.2 GB | 128k | MIT |
| Mistral Nemo | 12B | 6.8 GB | 128k | Apache 2.0 |
| Gemma 2 9B | 9B | 5.2 GB | 8k | Gemma |

## Coding Benchmarks (HumanEval Pass@1)

| Model | Pass@1 | Latency (tok/s) | VRAM |
|-------|--------|-----------------|------|
| Nemotron 3 Ultra | **78.2%** | 18 | 29 GB |
| DeepSeek Coder V2 | **76.8%** | 22 | 9.2 GB |
| Qwen 2.5 14B | **74.1%** | 25 | 8.1 GB |
| CodeLlama 13B | 71.5% | 28 | 7.4 GB |
| Mistral Nemo | 69.3% | 30 | 6.8 GB |
| Llama 3.1 8B | 67.2% | 35 | 4.7 GB |
| Gemma 2 9B | 65.8% | 33 | 5.2 GB |
| Qwen 2.5 7B | 64.9% | 38 | 4.2 GB |
| Phi-3.5 Mini | 58.1% | 45 | 2.3 GB |
| Llama 3.2 3B | 52.4% | 52 | 2.0 GB |

## Custom Coding Suite (200 tasks)

| Model | Score | Strongest At |
|-------|-------|--------------|
| Nemotron 3 Ultra | **84.5%** | Architecture, refactoring, debugging |
| DeepSeek Coder V2 | 82.1% | Code completion, algorithms |
| Qwen 2.5 14B | 79.8% | Multi-language, documentation |
| CodeLlama 13B | 76.3% | Python, C++, boilerplate |
| Mistral Nemo | 74.1% | Reasoning, JSON/structured output |

## Memory-Constrained Recommendations

| VRAM | Best Model | Why |
|------|------------|-----|
| 8 GB | Qwen 2.5 7B / Phi-3.5 Mini | Best quality/size ratio |
| 12 GB | Qwen 2.5 14B / Mistral Nemo | Strong coding, fits comfortably |
| 16 GB | DeepSeek Coder V2 / CodeLlama 13B | Best coding specialists |
| 24 GB | Nemotron 3 Ultra (Q4) / Llama 3.1 70B (Q3) | Near-frontier quality |

## Speed vs Quality Tradeoff

For **interactive coding** (Cursor-style): Qwen 2.5 7B or Phi-3.5 Mini — fast enough for Tab.

For **agent workflows** (Composer-style): DeepSeek Coder V2 or Qwen 2.5 14B — better reasoning.

For **maximum quality**: Nemotron 3 Ultra if you have 24GB+ VRAM.

## Quantization Impact (Nemotron 3 Ultra)

| Quant | Size | HumanEval | Speed | Quality Loss |
|-------|------|-----------|-------|--------------|
| Q8_0 | 53 GB | 80.1% | 12 tok/s | Baseline |
| Q6_K | 39 GB | 79.3% | 15 tok/s | -1% |
| Q5_K_M | 33 GB | 78.8% | 17 tok/s | -1.3% |
| **Q4_K_M** | **29 GB** | **78.2%** | **18 tok/s** | **-1.9%** |
| Q3_K_M | 24 GB | 75.6% | 21 tok/s | -3.3% |

**Q4_K_M is the sweet spot** for most hardware.

## Conclusion

Local LLMs have closed the gap for coding tasks. **DeepSeek Coder V2 (16B) and Qwen 2.5 14B offer the best balance** of quality, speed, and hardware requirements for most developers.

Nemotron 3 Ultra is the quality king but needs 24GB+ VRAM.

---

*Raw data: [Full benchmark results (JSON)](/data/local-llm-benchmarks-nov2024.json)*`,
    author: {
      name: 'Tom Wilson',
      role: 'DevOps Engineer',
      company: 'Independent',
      verified: true,
    },
    category: 'deep-dive',
    tags: ['local-llm', 'benchmarks', 'ollama', 'llama', 'qwen', 'phi', 'nemotron'],
    readingTime: 18,
    publishedAt: '2024-11-20',
    featured: false,
    sponsored: false,
  },
  {
    id: '5',
    slug: 'ai-news-weekly-2024-11-25',
    title: 'AI Weekly: OpenAI o1 Released, Anthropic Computer Use, NVIDIA Nemotron 3 Ultra',
    description: 'This week: OpenAI o1 reasoning model, Anthropic\'s computer use API, NVIDIA drops Nemotron 3 Ultra, plus 12 tool launches.',
    content: `# AI Weekly: November 25, 2024

## Major Releases

### OpenAI o1 (Strawberry) — Now Generally Available
The reasoning model that "thinks before answering." Available to ChatGPT Plus/Team/Enterprise and API tier 5.
- **Pricing**: $15/75 per 1M tokens (in/out) — 6x GPT-4o
- **Strengths**: Math, coding, science, multi-step reasoning
- **Weaknesses**: Latency (10-30s), no tools/vision, expensive
- **Our take**: Use for planning/architecture, not daily coding.

### Anthropic Computer Use (Beta)
Claude can now control a computer: move cursor, click, type, screenshot. API only.
- **Model**: Claude 3.5 Sonnet (updated)
- **Use cases**: Automating legacy apps, testing, RPA replacement
- **Safety**: Prompt injection risk — isolate in VMs
- **Our take**: Early but promising for browser automation.

### NVIDIA Nemotron 3 Ultra (53B) — Open Weights
Trained on 20T tokens. Beats GPT-4o on Arena Hard, MMLU, HumanEval.
- **License**: NVIDIA Open Model License (commercial OK)
- **Sizes**: 8B, 53B (Ultra)
- **Quantized**: Q4_K_M fits 24GB VRAM
- **Our take**: Best open-weight coding model. Run locally via Ollama.

## Tool Launches (12 This Week)

| Tool | Category | Note |
|------|----------|------|
| **Warp AI** | Terminal | Native AI in Warp terminal |
| **Raycast AI** | Launcher | GPT-4o mini in Raycast Pro |
| **Linear Ask** | PM | AI queries on Linear data |
| **Notion AI Connectors** | Docs | Slack, GitHub, Jira sync |
| **Cursor 0.41** | IDE | Composer improvements |
| **v0 Generative UI** | UI Gen | shadcn/ui v4 support |
| **Turso Edge Functions** | DB | Run code at edge |
| **Trigger.dev v2** | Jobs | Durable execution GA |
| **Clerk Organizations** | Auth | B2B multi-tenant GA |
| **Modal GPU Autoscaling** | ML Infra | Scale to zero |
| **Weaviate 1.25** | Vector DB | Hybrid search GA |
| **ElevenLabs Dubbing Studio** | Audio | Multi-speaker dubbing |

## Research Worth Reading

1. **"Scaling Laws for Neural Language Models" (Updated)** — Kaplan et al., new Chinchilla curves
2. **"RAG vs Fine-tuning: A Systematic Study"** — Microsoft Research, 200+ experiments
3. **"AgentBench: Evaluating LLMs as Agents"** — 8 environments, 17 models

## Quick Hits

- **Mistral Large 2** — 123B, Apache 2.0, beats Llama 3.1 405B on coding
- **Google Gemini 1.5 Pro 2M context** — Now in AI Studio, 50% price drop
- **Meta Llama 3.2 1B/3B** — Edge-optimized, 128k context
- **Cohere Rerank 3.5** — Multilingual, 100+ languages

## Jobs Market Signal

- **AI Engineer** postings up 340% YoY (LinkedIn)
- **Median salary**: $180k base + equity (US, 5+ yoe)
- **Hot skills**: RAG, Agents, Eval, ML Infra, Prompt Engineering

---

*Subscribe to get this every Monday: [ainexus.dev/newsletter](/newsletter)*`,
    author: {
      name: 'LumenX Editorial',
      role: 'Editorial Team',
      company: 'LumenX',
      verified: true,
    },
    category: 'news',
    tags: ['weekly', 'openai', 'anthropic', 'nvidia', 'nemotron', 'tool-launches'],
    readingTime: 8,
    publishedAt: '2024-11-25',
    featured: false,
    sponsored: false,
  },
  {
    id: '6',
    slug: 'building-voice-agents-elevenlabs',
    title: 'Building Production Voice Agents with ElevenLabs + Twilio',
    description: 'Step-by-step: Phone-based AI agents that handle 10k+ calls/day. Latency optimization, interruption handling, and monitoring.',
    content: `# Building Production Voice Agents with ElevenLabs + Twilio

## Architecture Overview

\`\`\`
Caller → Twilio → WebSocket → Your Server → ElevenLabs TTS → Twilio → Caller
                ↑              ↑
            STT (Deepgram)  LLM (Claude/GPT)
\`\`\`

## Key Components

### 1. Twilio Media Streams (WebSocket)
Real-time audio streaming. 20ms chunks, μ-law 8kHz.

\`\`\`python
# TwiML response
<Response>
  <Connect>
    <Stream url="wss://your-server/stream" />
  </Connect>
</Response>
\`\`\`

### 2. STT: Deepgram Nova-2 (Streaming)
Lowest latency (300ms), best accuracy on telephony audio.

\`\`\`python
async def handle_audio(stream):
    async for chunk in deepgram.stream(stt_config):
        if chunk.is_final:
            await process_utterance(chunk.transcript)
\`\`\`

### 3. LLM: Claude 3.5 Sonnet (Streaming)
System prompt optimized for voice: concise, conversational, handles interruptions.

### 4. TTS: ElevenLabs Turbo v2.5 (Streaming)
~150ms latency, supports streaming. Voice ID pre-warmed.

## Latency Budget (Target: <800ms end-to-end)

| Stage | Target | Actual |
|-------|--------|--------|
| Twilio → Server | 50ms | 45ms |
| STT (Deepgram) | 300ms | 280ms |
| LLM (first token) | 200ms | 180ms |
| TTS (first audio) | 150ms | 120ms |
| Server → Twilio | 50ms | 40ms |
| **Total** | **750ms** | **665ms** |

## Handling Interruptions (Critical)

Users interrupt. Detect via:
1. **VAD** (Voice Activity Detection) on inbound stream
2. **Twilio \`<Gather>\`** with \`input="speech"\`
3. **Barge-in detection** — stop TTS, flush buffer

\`\`\`python
class VoiceAgent:
    def __init__(self):
        self.tts_stream = None
        self.interrupted = False
    
    async def on_user_speech(self, audio):
        if self.tts_stream and self.tts_stream.playing:
            self.tts_stream.stop()  # Barge-in
            self.interrupted = True
        await self.process_turn(audio)
\`\`\`

## Monitoring (What to Alert On)

- **End-to-end latency** > 1.5s (p95)
- **STT WER** > 15% (Word Error Rate)
- **Call drop rate** > 2%
- **TTS failure rate** > 0.5%
- **Cost per call** > $0.15

## Cost Breakdown (10k calls/day, avg 3 min)

| Component | Monthly Cost |
|-----------|--------------|
| Twilio (voice + streaming) | ~$1,200 |
| Deepgram Nova-2 | ~$800 |
| Claude 3.5 Sonnet | ~$2,500 |
| ElevenLabs Turbo | ~$600 |
| Infrastructure | ~$400 |
| **Total** | **~$5,500/mo** |

## Production Checklist

- [ ] VAD calibrated for your audio conditions
- [ ] Interruption handling tested with real users
- [ ] Fallback TTS (local/coqui) if ElevenLabs down
- [ ] Call recording + transcription for QA
- [ ] PII redaction before LLM
- [ ] Rate limiting per caller
- [ ] Graceful degradation (text fallback)

## Code Repository

Full implementation: [github.com/ainexus/voice-agent-template](https://github.com/ainexus/voice-agent-template)

---

*This tutorial is part of our [Voice AI series](/series/voice-ai).*`,
    author: {
      name: 'David Park',
      role: 'Audio Engineer',
      company: 'ElevenLabs',
      verified: true,
    },
    category: 'tutorial',
    tags: ['voice-ai', 'elevenlabs', 'twilio', 'deepgram', 'claude', 'production'],
    readingTime: 20,
    publishedAt: '2024-11-18',
    featured: false,
    sponsored: false,
  },
]

export const categories = ['All', 'News', 'Analysis', 'Tutorial', 'Comparison', 'Deep Dive'] as const