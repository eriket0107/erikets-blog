# Claude Code Workspace Instructions (`CLAUDE.md`)

Workspace: `erikets-blog` (`eriket-blog-front`)

## Operational Guidelines

1. **Primary Agent Manifest:** Read and follow [AGENTS.md](./AGENTS.md) for architecture, conventions, commands, and baseline caveats.
2. **Project Rules & Skills:** Respect `.agents/rules/` and load runbooks from `.agents/skills/<skill-name>/SKILL.md` when a task matches a skill domain.
3. **Verification:** Run `pnpm lint`, `pnpm test`, and `pnpm typecheck` (`next typegen && tsc --noEmit`) after changes.
4. **i18n & Content:** Maintain parity between `messages/en.json` and `messages/br.json`, and follow `PostType` (`src/interfaces/post.ts`) for MDX frontmatter.
5. **Git & PR Discipline:** Never commit or push directly to `master`, `main`, or `develop`. Use Conventional Commits and `.github/PULL_REQUEST_TEMPLATE.md`.
