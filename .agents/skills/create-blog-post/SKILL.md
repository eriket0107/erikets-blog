---
name: create-blog-post
description: >-
  Guides creation and validation of bilingual (en and br) Markdown/MDX blog posts
  in erikets-blog, enforcing PostType frontmatter, COMPONENT_MAP MDX components,
  and Next.js image host configuration.
---

# Create Blog Post (`create-blog-post`)

Use this runbook whenever creating, translating, or updating blog posts in `erikets-blog`.

---

## 1. Target Directories

Posts are loaded by `src/lib/posts/index.ts`:

- **Development / Mock:** `posts/mock/en/<slug>.md` and `posts/mock/br/<slug>.md`
- **Production (`NODE_ENV === 'production'`):** `posts/ready/en/<slug>.md` and `posts/ready/br/<slug>.md`

Use identical `<slug>.md` filenames across `en/` and `br/` so language switching resolves cleanly.

---

## 2. Required Frontmatter (`PostType`)

Frontmatter is parsed with `gray-matter` and typed by `PostType` (`src/interfaces/post.ts`):

```yaml
---
title: "Post Title"
date: "YYYY-MM-DD"
description: "Concise summary shown in post cards and metadata."
imgSrc: "https://picsum.photos/600/400?random=1"
isPublished: true
tags: ["nextjs", "typescript"]
author: "Erik Oliveira"
references:
  - name: "Reference Title"
    src: "https://example.com"
---
```

### Rules:

- `date` must sort lexicographically (`YYYY-MM-DD`) because `getPostsData` compares `a.date < b.date`.
- `imgSrc`: If using a remote URL, verify its hostname is allowed in `next.config.ts` (`images.remotePatterns`). Currently only `picsum.photos` is configured.
- `isPublished`: Set to `false` for drafts, `true` when ready.

---

## 3. Supported MDX Components

`src/components/MDXContent/index.tsx` renders posts using `COMPONENT_MAP` in `src/utils/mdx-components.tsx`:

- Standard Markdown: `h1`, `h2`, `h3`, `p`, `a` (opens in new tab), `ul`, `ol`, `li`, `code`, `pre` (wrapped with `CopyButton`), `blockquote`.
- Custom JSX components available directly in MDX:
  - `<CodeSnippet />`
  - `<Link href="..." />`
  - `<ArticleImage src="..." alt="..." />`
  - `<Button />`
  - `<YoutubeEmbed />`

Do **not** reference commented-out components (`TextPopover`, `ExpandableContent`) unless re-enabled in `src/utils/mdx-components.tsx`.

---

## 4. Verification

After creating or updating posts:

1. Ensure both `en/<slug>.md` and `br/<slug>.md` exist with matching slug and valid frontmatter.
2. Run `pnpm test` and `pnpm lint` (or `./node_modules/.bin/vitest --watch=false` and `./node_modules/.bin/eslint .`).
3. Verify the post renders at `/en/post/<slug>` and `/br/post/<slug>` in `pnpm dev`.
