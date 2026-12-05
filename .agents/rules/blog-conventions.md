# Eriket Blog Project Conventions

> **ALWAYS ACTIVE**: Applies to all edits and refactors inside `erikets-blog`.

## Enforced Engineering Guardrails

1. **Architecture & Boundaries**:
   - Keep route entrypoints thin in `src/app/[locale]/` and place page compositions in `src/templates/`.
   - Prefer Server Components; use `'use client'` only for interactive UI, hooks, or browser APIs.
   - Use `@/*` path aliases configured in `tsconfig.json` and merge conditional classes via `cn` (`src/utils/cn.ts`).

2. **Internationalization Parity (`next-intl`)**:
   - Never hardcode user-facing copy in components or templates.
   - Whenever adding, renaming, or removing keys in `messages/en.json`, apply the exact corresponding structural change in `messages/br.json`.
   - Use localized navigation helpers from `@/i18n/navigation` (or `src/hooks/`) instead of raw `next/navigation`.

3. **Colocated Tests & Strict Typing**:
   - Place component and hook tests alongside their implementation (`<Name>/index.test.tsx` or `index.test.ts`).
   - Maintain `tsconfig.json` `strict: true` compliance; avoid `any`.

4. **Verification Gate**:
   - Before concluding any code change, run:
     - `pnpm lint` (or `./node_modules/.bin/eslint .`)
     - `pnpm test` (or `./node_modules/.bin/vitest --watch=false`)
     - `pnpm typecheck` (or `./node_modules/.bin/next typegen && ./node_modules/.bin/tsc --noEmit`)
   - See `AGENTS.md` Section 7 for pre-existing baseline failures until resolved.

5. **Branch & Commit Hygiene**:
   - Never commit or push directly to `master`, `main`, or `develop`.
   - Use Conventional Commits (`<type>(<scope>): <description>`) and `.github/PULL_REQUEST_TEMPLATE.md` for PRs.
