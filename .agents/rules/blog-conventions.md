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

6. **Deployment & Environment Variables (Vercel Env + GitHub CD Redeploy)**:
   - Configure `.env` variables for `preview` and `production` in **Vercel** (`.github/workflows/cd.yml` pulls them via `vercel pull` before `vercel build` + `vercel deploy --prebuilt`) and keep `.env.example` in sync.
   - Because deployments run from GitHub Actions (`cd.yml`) rather than Vercel Git integration, after updating any env variable in Vercel you must trigger a new deploy via **GitHub Actions (`cd.yml`)** — redeploying from the Vercel dashboard will not rebuild with the new values.

7. **Personal Workspace Privacy Boundary**:
   - **NEVER** publish, expose, link, or reference `eriket-agentic-space` (its repository name, URL, internal `.agents/` skills, or personal agent workspace setup) anywhere in `erikets-blog` pages, components, copy, or public metadata.

8. **UI & Prose Copy Style (No Dashes in Texts)**:
   - **NEVER** use em dashes (`—`), en dashes (`–`), or standalone dashes (`-`) in user-facing UI copy, subtitles, descriptions, or blog texts. Prefer periods, commas, colons, or middle dots (`·`).

9. **Avoid Regular Expressions**:
   - Do not use regular expressions (`RegExp`, `/pattern/`, `new RegExp(...)`) unless there is no viable native or readable alternative. Follow `.agents/rules/avoid-regex.md`.

10. **Guided Ownership & Incremental Approval**:
    - Decompose changes into atomic micro-tasks, get approval before each edit, walk through intent, data flow, key blocks, and trade-offs, and never write tests until explicitly asked. Follow `.agents/rules/guided-ownership.md` and `.agents/skills/guided-ownership/SKILL.md`.
