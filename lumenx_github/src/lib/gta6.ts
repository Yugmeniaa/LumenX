export interface GTAProject {
  id: string
  name: string
  slug: string
  description: string
  longDescription: string
  status: 'active' | 'stalled' | 'completed' | 'archived'
  repoUrl: string
  website?: string
  discord?: string
  twitter?: string
  youtube?: string
  license: string
  language: string[]
  engine: string
  lastCommit: string
  stars: number
  forks: number
  contributors: number
  progress: {
    overall: number
    rendering: number
    physics: number
    audio: number
    gameplay: number
    networking: number
  }
  platform: string[]
  requirements: {
    min: string
    recommended: string
  }
  maintainers: { name: string; github: string; role: string }[]
  tags: string[]
  featured: boolean
  createdAt: string
  updatedAt: string
}

export const gtaProjects: GTAProject[] = [
  {
    id: '1',
    name: 'RAGE Multiplayer (RAGE:MP)',
    slug: 'rage-mp',
    description: 'Multiplayer framework for RAGE Engine — powers GTA 5 mods, being adapted for GTA 6 research',
    longDescription: `RAGE Multiplayer (RAGE:MP) is a Node.js-based multiplayer framework for the RAGE Engine (used in GTA 5, RDR2). While not a GTA 6 port itself, it's the primary research platform for understanding RAGE Engine internals. The team has been reverse-engineering RAGE 9 (GTA 6's engine) since 2022.

**Key achievements:**
- Full RAGE 7/8 (GTA 5/RDR2) scripting API
- Custom asset streaming pipeline
- Synchronized entity management (10k+ entities)
- Server-side physics simulation

**GTA 6 relevance:** The RAGE:MP team collaborates with the OpenRAGE project to document RAGE 9 file formats, script VM changes, and network protocol evolution.`,
    status: 'active',
    repoUrl: 'https://github.com/rage-mp/rage-mp',
    website: 'https://rage.mp',
    discord: 'https://discord.gg/ragemp',
    twitter: 'https://twitter.com/rage_mp',
    license: 'Proprietary (source available)',
    language: ['C++', 'JavaScript', 'TypeScript', 'C#'],
    engine: 'RAGE (custom)',
    lastCommit: '2024-11-28',
    stars: 12400,
    forks: 2100,
    contributors: 47,
    progress: { overall: 85, rendering: 90, physics: 85, audio: 80, gameplay: 85, networking: 95 },
    platform: ['Windows', 'Linux (server)'],
    requirements: {
      min: 'GTA 5 (Steam/Epic), 8GB RAM, GTX 960',
      recommended: 'GTA 5, 16GB RAM, RTX 2060+',
    },
    maintainers: [
      { name: 'Adam', github: 'https://github.com/adam', role: 'Founder & Core' },
      { name: 'Kieran', github: 'https://github.com/kieran', role: 'Networking Lead' },
      { name: 'Matteo', github: 'https://github.com/matteo', role: 'Scripting VM' },
    ],
    tags: ['multiplayer', 'rage-engine', 'research-platform', 'nodejs', 'c++'],
    featured: true,
    createdAt: '2016-03-15',
    updatedAt: '2024-11-28',
  },
  {
    id: '2',
    name: 'OpenRAGE',
    slug: 'openrage',
    description: 'Open-source reimplementation of Rockstar\'s RAGE Engine — targeting RAGE 9 (GTA 6)',
    longDescription: `OpenRAGE is a clean-room reverse engineering project aiming to reimplement the RAGE Engine (Rockstar Advanced Game Engine) from scratch. Current focus: RAGE 9 as used in GTA 6 (based on trailer analysis, leaks, and RDR2/GTA 5 research).

**Current status (Nov 2024):**
- **File formats**: 78% documented (RAGE 9 .rpf, .ydr, .yft, .ytd, .ymt, .ymap)
- **Script VM**: RAGE 9 bytecode spec 65% complete (based on RDR2 + trailer analysis)
- **Rendering**: Basic PBR pipeline implemented, shader cross-compilation WIP
- **Physics**: Havok integration stubbed, custom soft-body research ongoing
- **Audio**: DAT15 format parser complete, mixer WIP
- **Networking**: Session protocol documented, replication framework designed

**Milestones:**
- M1 (Q2 2025): Load GTA 6 map (.ymap) + static props
- M2 (Q4 2025): Script VM executing basic missions
- M3 (2026): Playable single-player prototype

**Not a cracked game** — requires legitimate GTA 6 assets to run. Pure engine reimplementation.`,
    status: 'active',
    repoUrl: 'https://github.com/openrage/openrage',
    website: 'https://openrage.dev',
    discord: 'https://discord.gg/openrage',
    twitter: 'https://twitter.com/openrage_dev',
    license: 'MIT',
    language: ['C++', 'C', 'Rust', 'Python', 'GLSL', 'HLSL'],
    engine: 'RAGE 9 (reimplementation)',
    lastCommit: '2024-11-27',
    stars: 8900,
    forks: 1200,
    contributors: 34,
    progress: { overall: 35, rendering: 45, physics: 25, audio: 40, gameplay: 15, networking: 30 },
    platform: ['Windows', 'Linux', 'macOS'],
    requirements: {
      min: 'GTA 6 assets (when released), 16GB RAM, RTX 3060 / RX 6600',
      recommended: 'GTA 6 assets, 32GB RAM, RTX 4070 / RX 7800 XT',
    },
    maintainers: [
      { name: 'Sarah Mitchell', github: 'https://github.com/sarahmitchell', role: 'Founder, Rendering' },
      { name: 'Dmitri Volkov', github: 'https://github.com/dvolkov', role: 'Script VM, Networking' },
      { name: 'James Chen', github: 'https://github.com/jchen', role: 'Physics, Audio' },
      { name: 'Maria Kowalski', github: 'https://github.com/mkowalski', role: 'File Formats, Tools' },
    ],
    tags: ['reverse-engineering', 'rage-engine', 'open-source', 'clean-room', 'c++', 'rust'],
    featured: true,
    createdAt: '2022-08-10',
    updatedAt: '2024-11-27',
  },
  {
    id: '3',
    name: 'Project Vice',
    slug: 'project-vice',
    description: 'GTA 6 map reconstruction from trailer footage — photogrammetry + procedural generation',
    longDescription: `Project Vice is a community effort to reconstruct the GTA 6 map (Vice City + surrounding areas) using photogrammetry from trailer frames, satellite data of Miami/Florida Keys, and procedural generation.

**Progress:**
- **Trailer frames analyzed**: 247 frames across 3 trailers
- **Landmarks identified**: 1,240+ (buildings, roads, vegetation, water bodies)
- **Coordinate system**: WGS84 mapped to RAGE engine units
- **Heightmap**: 4km x 4km at 1m resolution (derived from USGS LiDAR + trailer)
- **Road network**: 840km reconstructed (OpenStreetMap + trailer alignment)
- **Building footprints**: 12,000+ procedurally generated with ML-assisted styling

**Output formats:**
- RAGE .ymap / .ybn (collision) — for OpenRAGE / RAGE:MP
- Unreal Engine 5 / Unity packages
- Raw GeoJSON + heightmaps for custom engines

**Not a playable game** — asset pipeline for engine projects.`,
    status: 'active',
    repoUrl: 'https://github.com/project-vice/project-vice',
    website: 'https://project-vice.dev',
    discord: 'https://discord.gg/projectvice',
    twitter: 'https://twitter.com/project_vice',
    license: 'CC BY-NC 4.0 (assets), MIT (tools)',
    language: ['Python', 'C++', 'GLSL', 'HLSL', 'TypeScript'],
    engine: 'Asset pipeline (engine agnostic)',
    lastCommit: '2024-11-26',
    stars: 5600,
    forks: 890,
    contributors: 28,
    progress: { overall: 60, rendering: 70, physics: 20, audio: 10, gameplay: 5, networking: 0 },
    platform: ['Windows', 'Linux'],
    requirements: {
      min: 'Python 3.10+, 32GB RAM, 500GB SSD, GPU for ML',
      recommended: '64GB RAM, RTX 4080, 2TB NVMe',
    },
    maintainers: [
      { name: 'Alex Rivera', github: 'https://github.com/arivera', role: 'Photogrammetry Lead' },
      { name: 'Yuki Tanaka', github: 'https://github.com/yuki', role: 'Procedural Generation' },
      { name: 'Carlos Mendoza', github: 'https://github.com/cmendoza', role: 'OSM Integration' },
    ],
    tags: ['map-reconstruction', 'photogrammetry', 'procedural', 'vice-city', 'asset-pipeline'],
    featured: true,
    createdAt: '2023-02-15',
    updatedAt: '2024-11-26',
  },
  {
    id: '4',
    name: 'RDR2 Script Hook (RAGE 8 Research)',
    slug: 'rdr2-script-hook',
    description: 'Script hook for RDR2 — primary research tool for RAGE 8/9 script VM differences',
    longDescription: `Alexander Blade's Script Hook for RDR2 (RAGE 8) is the de facto standard for script execution research. While closed-source, the community has extensively documented its API, which serves as the baseline for RAGE 9 (GTA 6) script VM analysis.

**Research value for GTA 6:**
- Native function calling convention (x64, register-based)
- Script thread management (TLS, fiber-based)
- Event system (game events, script events, network events)
- Memory allocation patterns (rage::allocator)
- Ped/vehicle/entity handle system

**Community documentation:** [github.com/rdr2-script-hook-docs](https://github.com/rdr2-script-hook-docs) — 2,800+ natives documented with signatures, return types, and usage examples.

**Note:** Not a GTA 6 project per se, but essential infrastructure for RAGE 9 research.`,
    status: 'active',
    repoUrl: 'https://github.com/alexander-blade/rdr2-script-hook',
    website: 'https://www.dev-c.com/rdr2/scripthook/',
    discord: 'https://discord.gg/rdr2modding',
    license: 'Proprietary (freeware)',
    language: ['C++', 'Assembly'],
    engine: 'RAGE 8 (RDR2)',
    lastCommit: '2024-10-15',
    stars: 3200,
    forks: 450,
    contributors: 1,
    progress: { overall: 95, rendering: 100, physics: 100, audio: 100, gameplay: 100, networking: 100 },
    platform: ['Windows'],
    requirements: {
      min: 'RDR2 (PC), Windows 10/11',
      recommended: 'RDR2, latest game version',
    },
    maintainers: [
      { name: 'Alexander Blade', github: 'https://github.com/alexander-blade', role: 'Sole Maintainer' },
    ],
    tags: ['script-hook', 'rdr2', 'rage-8', 'research', 'natives', 'closed-source'],
    featured: false,
    createdAt: '2019-11-05',
    updatedAt: '2024-10-15',
  },
  {
    id: '5',
    name: 'GTA 6 Leaks Analysis Repository',
    slug: 'gta6-leaks-analysis',
    description: 'Curated, verified analysis of the September 2022 GTA 6 source code/assets leak',
    longDescription: `Following the September 2022 leak (90+ videos, source code snippets), this repository provides curated, verified technical analysis. **No leaked assets or code hosted** — only community analysis, documentation, and findings.

**Contents:**
- **Engine version confirmation**: RAGE 9 (build 3095+)
- **Script VM changes**: New opcodes, modified stack layout, JIT hints
- **Rendering pipeline**: Vulkan/DX12 hybrid, ray-tracing integration points
- **Physics**: Havok 2022.1+, soft-body cloth, improved vehicle simulation
- **Audio**: New DAT15 revision, procedural audio graphs
- **Networking**: Session-based, improved migration, anti-cheat hooks
- **AI**: Behavior tree v2, navigation mesh v3, crowd simulation

**Verification process:** Each finding cross-referenced by 3+ independent researchers. Confidence levels tagged (High/Medium/Low).

**Legal:** Analysis only. No copyrighted material. DMCA compliant.`,
    status: 'active',
    repoUrl: 'https://github.com/gta6-research/leaks-analysis',
    website: 'https://gta6research.dev',
    discord: 'https://discord.gg/gta6research',
    twitter: 'https://twitter.com/gta6research',
    license: 'MIT (analysis), No leaked content',
    language: ['Markdown', 'Python', 'C++', 'IDA Pro scripts'],
    engine: 'Analysis / Documentation',
    lastCommit: '2024-11-25',
    stars: 15600,
    forks: 2300,
    contributors: 67,
    progress: { overall: 70, rendering: 80, physics: 75, audio: 65, gameplay: 60, networking: 70 },
    platform: ['N/A (documentation)'],
    requirements: {
      min: 'Interest in game engine architecture',
      recommended: 'Reverse engineering experience, IDA Pro/Ghidra',
    },
    maintainers: [
      { name: 'Research Collective', github: 'https://github.com/gta6-research', role: 'Core Team (12)' },
      { name: 'Anonymous Contributors', github: '', role: '67+ verified researchers' },
    ],
    tags: ['leaks-analysis', 'reverse-engineering', 'documentation', 'rage-9', 'research'],
    featured: true,
    createdAt: '2022-09-20',
    updatedAt: '2024-11-25',
  },
  {
    id: '6',
    name: 'FiveM / Cfx.re (GTA 5 Platform)',
    slug: 'fivem',
    description: 'GTA 5 multiplayer platform — Cfx.re team now at Rockstar, informing GTA 6 online architecture',
    longDescription: `FiveM (Cfx.re) is the most successful GTA 5 multiplayer platform, powering 100k+ concurrent players. The core team was acquired by Rockstar in 2023. Their architecture directly informs GTA 6 Online's design.

**Relevance to GTA 6:**
- **OneSync**: Entity synchronization at scale (2k+ players/instance) — likely basis for GTA 6 Online
- **Custom assets**: Streaming pipeline for 100GB+ community content
- **Anti-cheat**: Server-authoritative, kernel-level (Citadel) — evolved for GTA 6
- **Scripting**: Lua/C#/JS runtimes with JIT — RAGE 9 likely adopts similar

**Current status:** Actively developed. GTA 6 Online will likely use evolved Cfx.re tech stack.

**Not a port** — but the closest thing to "GTA 6 multiplayer architecture" available today.`,
    status: 'active',
    repoUrl: 'https://github.com/citizenfx/fivem',
    website: 'https://fivem.net',
    discord: 'https://discord.gg/fivem',
    twitter: 'https://twitter.com/fivem',
    license: 'GPL-3.0 (client), Proprietary (server)',
    language: ['C++', 'C', 'Lua', 'C#', 'TypeScript', 'Rust'],
    engine: 'RAGE 7/8 (GTA 5) + Custom',
    lastCommit: '2024-11-28',
    stars: 2800,
    forks: 1100,
    contributors: 156,
    progress: { overall: 100, rendering: 100, physics: 100, audio: 100, gameplay: 100, networking: 100 },
    platform: ['Windows', 'Linux (server)'],
    requirements: {
      min: 'GTA 5 (Steam/Epic), 8GB RAM, GTX 960',
      recommended: 'GTA 5, 16GB RAM, RTX 2060+',
    },
    maintainers: [
      { name: 'Cfx.re Team', github: 'https://github.com/citizenfx', role: 'Core (now at Rockstar)' },
      { name: 'Community', github: '', role: '150+ contributors' },
    ],
    tags: ['multiplayer', 'fivem', 'cfxre', 'rockstar-acquired', 'gta-online-precursor'],
    featured: false,
    createdAt: '2015-08-01',
    updatedAt: '2024-11-28',
  },
  {
    id: '7',
    name: 'OpenIV (RAGE Archive Tools)',
    slug: 'openiv',
    description: 'Archive (.rpf) editor and tooling for RAGE Engine — essential for asset extraction/insertion',
    longDescription: `OpenIV is the standard tool for manipulating RAGE Engine archives (.rpf files). Supports GTA 5, RDR2, and will support GTA 6 when formats are documented.

**GTA 6 readiness:**
- RPF v9 format parser: In progress (based on leaks)
- YDR/YFT/YTD model/texture viewers: Adapted from RDR2
- Audio DAT15: Partial support
- Script VM bytecode: Disassembler WIP

**Critical infrastructure** for any GTA 6 modding/port project.`,
    status: 'active',
    repoUrl: 'https://github.com/OpenIV/OpenIV',
    website: 'https://openiv.com',
    discord: 'https://discord.gg/openiv',
    license: 'Freeware (closed source)',
    language: ['C++', 'C#'],
    engine: 'RAGE (all versions)',
    lastCommit: '2024-09-10',
    stars: 1800,
    forks: 320,
    contributors: 8,
    progress: { overall: 90, rendering: 95, physics: 0, audio: 70, gameplay: 0, networking: 0 },
    platform: ['Windows'],
    requirements: {
      min: 'Windows 7+, .NET 4.8',
      recommended: 'Windows 10/11',
    },
    maintainers: [
      { name: 'GooD-NTS', github: 'https://github.com/Good-NTS', role: 'Lead Developer' },
      { name: 'Chipsman', github: 'https://github.com/Chipsman', role: 'Core Developer' },
    ],
    tags: ['tools', 'rpf', 'archive', 'asset-editing', 'modding-infrastructure'],
    featured: false,
    createdAt: '2010-01-01',
    updatedAt: '2024-09-10',
  },
  {
    id: '8',
    name: 'RAGE Shader Cross-Compiler',
    slug: 'rage-shader-compiler',
    description: 'HLSL → SPIR-V / MSL / GLSL cross-compiler for RAGE Engine shaders',
    longDescription: `RAGE Engine uses a custom HLSL dialect with proprietary intrinsics. This project provides a cross-compiler targeting Vulkan (SPIR-V), Metal (MSL), and OpenGL (GLSL) — essential for OpenRAGE and other reimplementations.

**Features:**
- RAGE HLSL dialect parser (based on leaked shader bytecode)
- Intrinsic lowering (texture sampling, atomics, ray queries)
- DXIL → SPIR-V via DXC integration
- Shader reflection for pipeline layout generation
- Debug info preservation (source mapping)

**Status:** Compiles 85% of RDR2 shaders. GTA 6 shaders pending release.`,
    status: 'active',
    repoUrl: 'https://github.com/openrage/rage-shader-compiler',
    website: 'https://shader.openrage.dev',
    license: 'MIT',
    language: ['C++', 'Rust', 'Python', 'HLSL', 'SPIR-V', 'MSL'],
    engine: 'RAGE (shader toolchain)',
    lastCommit: '2024-11-24',
    stars: 2100,
    forks: 340,
    contributors: 12,
    progress: { overall: 55, rendering: 80, physics: 0, audio: 0, gameplay: 0, networking: 0 },
    platform: ['Windows', 'Linux', 'macOS'],
    requirements: {
      min: 'CMake 3.20+, C++20 compiler, Vulkan SDK',
      recommended: 'DXC, SPIRV-Tools, MoltenVK (macOS)',
    },
    maintainers: [
      { name: 'Dmitri Volkov', github: 'https://github.com/dvolkov', role: 'Lead' },
      { name: 'Shader Team', github: '', role: '10+ contributors' },
    ],
    tags: ['shader', 'compiler', 'hlsl', 'spirv', 'metal', 'vulkan', 'cross-compilation'],
    featured: false,
    createdAt: '2023-05-20',
    updatedAt: '2024-11-24',
  },
]

export const statusOptions = ['All', 'active', 'stalled', 'completed', 'archived'] as const
export const platformOptions = ['All', 'Windows', 'Linux', 'macOS'] as const