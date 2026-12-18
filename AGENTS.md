# Universal Agent Guide (`AGENTS.md`)

Welcome, Agent. This repository (`erikets-blog` / package `eriket-blog-front`) is Erik Oliveira's personal website and bilingual technical blog (**Coffee & Vanilla Code**), built with Next.js 16, React 19, and TypeScript.

Regardless of whether you are running as **Google Antigravity / Gemini (`agy`)**, **Anthropic Claude Code (`claude`)**, **GitHub Copilot**, **OpenAI Codex**, or **Cursor / Windsurf**, follow these operational protocols.

---

## 1. Tech Stack

- **Framework:** Next.js `16.1.1` (App Router, Turbopack in dev)
- **UI Library:** React `^19.2.3` (uses Server Components and React 19 `<Activity>`)
- **Language:** TypeScript `^5` (`strict: true`, `@/*` path aliases in `tsconfig.json`)
- **Styling:** Tailwind CSS `^4` (`@tailwindcss/postcss`, `tw-animate-css`), Shadcn UI (`new-york` style in `components.json`, Radix UI primitives), `lucide-react`, `motion` (`12.24.5`)
- **State Management:** Zustand `5.0.9` (theme persistence in `src/hooks/useTheme/`)
- **Internationalization:** `next-intl` `4.7.0` (`en` and `br` locales; `defaultLocale: 'en'`)
- **Content / MDX:** `gray-matter` (frontmatter parsing), `next-mdx-remote` (`6.0.0`, RSC entrypoint), `@next/mdx`, `bright` (syntax highlighting)
- **Virtualization & Visuals:** `@tanstack/react-virtual`, `@tsparticles/react`, `nextjs-toploader`
- **Testing & Quality:** Vitest `3.2.4`, `@testing-library/react`, `@testing-library/jest-dom`, `happy-dom`, ESLint `^9` (`eslint-config-next`), Prettier `3.7.4` (`prettier-plugin-tailwindcss`), Husky `9.1.7`
- **Package Manager / Runtime:** `pnpm` (CI uses `pnpm` v9 and Node 26; `engines.node >= 26.0.0`)

---

## 2. Repository Layout

```text
erikets-blog/
├── .agents/                           # Project-specific agent rules, skills, and manifest
│   ├── skills.json                    # Explicit skill directory registration
│   ├── rules/                         # Project guardrails
│   └── skills/                        # Domain runbooks (e.g., create-blog-post)
├── .github/
│   ├── PULL_REQUEST_TEMPLATE.md       # Standard PR checklist template
│   ├── copilot-instructions.md        # GitHub Copilot entrypoint
│   └── workflows/
│       ├── ci.yml                     # CI: format, lint, typecheck, test, build
│       └── cd.yml                     # CD: Vercel preview & production deploys
├── .husky/pre-commit                  # Runs `pnpm test` and `pnpm lint`
├── messages/
│   ├── en.json                        # English UI copy & metadata strings
│   └── br.json                        # Portuguese (BR) UI copy & metadata strings
├── posts/
│   └── mock/
│       ├── en/                        # Development/mock English Markdown/MDX posts
│       └── br/                        # Development/mock Portuguese Markdown/MDX posts
├── public/                            # Static assets (robots.txt, coffee.png)
├── src/
│   ├── actions/posts.ts               # Server Actions: getAllPosts, getPostById
│   ├── api/index.ts                   # Generic fetch wrapper (NEXT_PUBLIC_API / MOCK)
│   ├── app/
│   │   ├── globals.css                # Tailwind v4 global styles & theme tokens
│   │   ├── api/posts/                 # Route Handlers: GET /api/posts, GET /api/posts/[id]
│   │   └── [locale]/                  # Localized App Router tree (layout, page, not-found, [...rest])
│   │       └── (pages)/               # about/, blog/, post/[id]/, resume/
│   ├── assets/                        # Local images & tech stack icons (.webp, .png)
│   ├── components/                    # Feature components + ui/ (Shadcn primitives)
│   ├── constants/                     # cookies.ts, Links.tsx, Stack.tsx, emojis.tsx, revalidate.ts
│   ├── hooks/                         # Custom React hooks (useTheme, usePostSearch, i18n wrappers, etc.)
│   ├── i18n/                          # routing.ts, request.ts, navigation.ts
│   ├── interfaces/                    # Shared TypeScript interfaces (post, career, milestone, etc.)
│   ├── lib/posts/                     # Filesystem post loader (getPostsData, getPostData)
│   ├── proxy.ts                       # Next.js 16 proxy (next-intl locale routing middleware)
│   ├── scripts/ThemeScript/           # Inline/head script to prevent theme FOUC
│   ├── templates/                     # Page-level templates: Home, About, Blog, Post
│   └── utils/                         # cn, debounce, delay, mdx-components, cookie/date/string helpers
├── test/setup.ts                      # Vitest global setup (@testing-library/jest-dom/vitest)
├── AGENTS.md                          # Universal agent guide (this file)
├── CLAUDE.md                          # Claude Code entrypoint
├── GEMINI.md                          # Antigravity / Gemini entrypoint
├── .cursorrules                       # Cursor / Windsurf entrypoint
├── next.config.ts                     # Next.js config wrapped with withMDX(withNextIntl(nextConfig))
├── tsconfig.json                      # Strict TS config & @/* path aliases
└── vitest.config.mts                  # Vitest config (happy-dom, tsconfigPaths, next-intl inline)
```

---

## 3. Commands & Verification

### Standard Commands

```bash
pnpm dev          # Start Next.js dev server with Turbopack
pnpm build        # Production build
pnpm start        # Start production server
pnpm lint         # Run ESLint across the repository
pnpm lint:fix     # Run ESLint with auto-fix
pnpm test         # Run Vitest suite once (vitest --watch=false)
pnpm test:watch   # Run Vitest in watch mode
pnpm typecheck    # Generate Next.js route/asset types (`next typegen`) and run `tsc --noEmit`
```

### TypeScript Verification Note

- `next-env.d.ts` and `.next/types/` are git-ignored. Running `tsc --noEmit` without first running `next typegen` will fail on static image imports (`.webp`, `.png`). Always use `pnpm typecheck` (or `./node_modules/.bin/next typegen && ./node_modules/.bin/tsc --noEmit`).

### Sandboxed Environment Note

- If `pnpm <script>` fails in a restricted sandbox with `ERR_SQLITE_ERROR` (pnpm store index access outside the workspace), invoke the local binaries directly:
  - `./node_modules/.bin/eslint .`
  - `./node_modules/.bin/vitest --watch=false`
  - `./node_modules/.bin/next typegen && ./node_modules/.bin/tsc --noEmit`

### Legacy / Inactive Scripts

- `pnpm server-mock` and `pnpm dev-mock` reference `mocks/db.json`, which does not exist in the repository. Posts are currently loaded from the filesystem (`posts/`).

---

## 4. Architecture & Domain Rules

### Routing & Internationalization (`next-intl`)

- Supported locales live in `src/i18n/routing.ts`: `['en', 'br']` with `defaultLocale: 'en'`.
- `src/proxy.ts` configures `next-intl/middleware` for all non-API/static routes.
- Always use navigation helpers from `src/i18n/navigation.ts` (or their wrappers in `src/hooks/`) rather than raw `next/navigation` when navigating between localized pages.
- Every user-facing string must exist in **both** `messages/en.json` and `messages/br.json` with identical key structure.
- Use `useTranslations` in Client Components and `getTranslations` in Server Components / `generateMetadata`.

### Posts & MDX Pipeline

- Filesystem loading lives in `src/lib/posts/index.ts` (`getPostsData`, `getPostData`), exposed to pages via Server Actions (`src/actions/posts.ts`) and API routes (`src/app/api/posts/`).
- Environment directory switch in `src/lib/posts/index.ts`:
  - `NODE_ENV === 'production'` reads `posts/ready/<locale>/`
  - All other environments read `posts/mock/<locale>/`
  - **Important:** Only `posts/mock/` currently exists in version control; `posts/ready/` does not exist yet.
- Post frontmatter must match `PostType` (`src/interfaces/post.ts`): `title`, `date` (`YYYY-MM-DD`), `description`, `imgSrc`, `isPublished`, plus optional `tags`, `references`, and `author`.
- MDX is rendered via `MDXRemote` (`src/components/MDXContent/index.tsx`) using `COMPONENT_MAP` in `src/utils/mdx-components.tsx`.
- Note on remote images (`next.config.ts`): currently only `https://picsum.photos/**` is configured in `images.remotePatterns`.

### Components, Styling & State

- **Colocation:** Components live under `src/components/<ComponentName>/index.tsx` with colocated `index.test.tsx` (and component-specific subhooks/subcomponents when needed).
- **Server vs. Client:** Prefer Server Components for data fetching and static rendering; add `'use client'` only when browser APIs, hooks, or interactivity are required.
- **Styling:** Use Tailwind CSS v4 utility classes and `cn` from `@/utils` (`src/utils/cn.ts`) for conditional class merging.
- **Theme:** SSR reads `themeKeyCookie` (`erikets-blog-theme` in `src/constants/cookies.ts`) in `src/app/[locale]/layout.tsx`; `ThemeScript` sets initial attributes before paint; `useTheme` (`src/hooks/useTheme/index.ts`) manages Zustand persisted state and document/cookie synchronization.
- **Type Safety:** Keep `strict: true` satisfied; avoid `any`. Prefer `@/*` aliases defined in `tsconfig.json`.

### Environment Variables

> **Vercel Env + GitHub Actions Redeploy:** Environment variables (`.env` values for `preview` and `production`) are still configured in **Vercel** — `.github/workflows/cd.yml` fetches them via `vercel pull --yes --environment="$TARGET_ENV"` before running `vercel build` and `vercel deploy --prebuilt`. However, because deployments are triggered from **GitHub Actions** (not Vercel Git integration, `"git": { "deploymentEnabled": false }` in `vercel.json`), redeploying from the Vercel dashboard will **not** rebuild with updated `NEXT_PUBLIC_*` variables. After adding or updating an env variable in Vercel (and `.env.example` locally), trigger a fresh deploy via GitHub Actions (`cd.yml` via `workflow_dispatch`, PR, or push).

See `.env.example`:

- `NEXT_PUBLIC_NODE_ENV`
- `NEXT_PUBLIC_API`
- `NEXT_PUBLIC_API_MOCK`
- `NEXT_PUBLIC_API_DELAY`
- `NEXT_PUBLIC_RESUME_URL` (used by `src/app/[locale]/(pages)/resume/page.tsx`)
- `NEXT_PUBLIC_SITE_URL`

---

## 5. Git, CI & PR Workflow

- **Branch Protection:** Never commit or push directly to `master`, `main`, or `develop`. Always branch (`feat/...`, `fix/...`, `refactor/...`, `docs/...`, `chore/...`).
- **Commit Convention:** Follow Conventional Commits v1.0.0 (`<type>(<scope>): <description>`).
- **Pre-commit Hook:** `.husky/pre-commit` executes `pnpm test` and `pnpm lint`.
- **CI/CD Pipeline:** `.github/workflows/ci.yml` runs `format:check` (when configured), `pnpm lint`, `pnpm typecheck`, `pnpm test`, and `pnpm build` on every push (and via `workflow_call`), while `.github/workflows/cd.yml` runs `ci.yml` first before deploying to Vercel (`preview` on PRs, `production` on `master`).
- **PR Format:** Use `.github/PULL_REQUEST_TEMPLATE.md` (`Changelog`, `Notes to reviewer`, `How to test`, `Test Cases`).

---

## 6. Project Skills & Rules (`.agents/`)

- `.agents/rules/blog-conventions.md` — Always-on project guardrails for Next.js, i18n parity, verification, and git hygiene.
- `.agents/rules/avoid-regex.md` — Always-on rule to avoid regular expressions unless no viable native or maintainable alternative exists.
- `.agents/rules/guided-ownership.md` — Always-on rule enforcing atomic micro-task slicing, pre/post approval gates, pair-programmer walkthroughs, and no unsolicited tests.
- `.agents/skills/create-blog-post/SKILL.md` — Runbook for authoring bilingual (`en` & `br`) MDX blog posts conforming to `PostType` and `COMPONENT_MAP`.
- `.agents/skills/guided-ownership/SKILL.md` — Detailed step-by-step workflow for incremental, approval-gated pair-programming and code ownership walkthroughs.

---

## 7. Known Baseline Issues (Pre-Refactor Snapshot)

As verified against the repository baseline:

1. **TypeScript error (1):** `src/components/Timeline/Milestone/index.test.tsx:182` spreads `...mockUseTimeline` instead of `...mockUseTimelineReturn`.
2. **ESLint warnings (4, 0 errors):** 3 `react-hooks/set-state-in-effect` warnings (`src/components/Timeline/Milestone/useMilestone.ts`, `src/hooks/useHash/index.ts`, `src/hooks/usePostSearch/index.ts`) and 1 `react-hooks/incompatible-library` warning (`src/components/VirtualizedPostFeed/index.tsx`).
3. **Content path mismatch:** `src/lib/posts/index.ts` expects `posts/ready/<locale>` in production, which is not yet created, and `.gitignore` ignores `posts/mocks/*` (plural) rather than `posts/mock/*`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
