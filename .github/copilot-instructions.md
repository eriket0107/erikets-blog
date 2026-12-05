# GitHub Copilot Instructions

Workspace: `erikets-blog` (`eriket-blog-front`)

- **Single Source of Truth:** Follow [AGENTS.md](../AGENTS.md) for stack, architecture, commands, and known baseline issues.
- **Rules & Skills:** Project rules live in `.agents/rules/` and domain runbooks live in `.agents/skills/<name>/SKILL.md`.
- **Code Style:** TypeScript `strict: true` (no `any`), Tailwind CSS v4 with `cn()` from `@/utils`, Server Components by default, and colocated `<Component>/index.tsx` + `index.test.tsx`.
- **Localization:** Use `next-intl` (`@/i18n/navigation` for links/routing) and keep `messages/en.json` and `messages/br.json` keys in sync.
- **Verification:** Run `pnpm lint`, `pnpm test`, and `pnpm typecheck` (`next typegen && tsc --noEmit`).
