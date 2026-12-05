# Google Antigravity & Gemini Guide (`GEMINI.md`)

Workspace: `erikets-blog` (`eriket-blog-front`)

## Directives

- **Universal Manifest:** Follow [AGENTS.md](./AGENTS.md) as the single source of truth for stack, directory layout, commands, architecture, and known baseline issues.
- **Progressive Disclosure:** Discover and load project-specific skills dynamically from `.agents/skills/<skill-name>/SKILL.md`, and obey `.agents/rules/*.md`.
- **Verification Gate:** Before reporting work done or committing, run `pnpm lint`, `pnpm test`, and `pnpm typecheck` (`next typegen && tsc --noEmit`). In sandboxed environments where `pnpm` hits store-index restrictions, invoke `./node_modules/.bin/` binaries directly.
- **Bilingual Parity:** Keep `messages/en.json` and `messages/br.json` strictly synchronized when adding or changing UI copy.
- **Branch Safety:** Never commit or push directly to `master`, `main`, or `develop`.
