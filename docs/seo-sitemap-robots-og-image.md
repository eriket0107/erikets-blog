# SEO Deep Dive: `sitemap.xml`, `robots.txt`, and Localized OG Images

This guide explains the SEO fundamentals, Next.js 16 App Router mechanics, and engineering choices behind the `feat/sitemap-robots-og-image` branch on **Coffee & Vanilla Code**.

---

## 1. Why These Three Pieces Matter Together

Search engine crawlers (Googlebot, Bingbot) and social media link unfurlers (LinkedIn, X/Twitter, WhatsApp, Slack, Discord) do not experience your site the way a human browser does. They rely on a small set of machine-readable entry points:

1. **`/robots.txt`** tells crawlers what they are allowed to fetch and where to find your sitemap.
2. **`/sitemap.xml`** hands crawlers a canonical inventory of your pages, their update dates, and their language alternates (`hreflang`).
3. **HTML `<head>` metadata + OpenGraph / Twitter images** tell social platforms and messaging apps how to render rich preview cards when someone shares a link.
4. **Canonical origin resolution (`getSiteUrl`)** glues all three together so every emitted URL is absolute, consistent, and environment-aware.

```mermaid
flowchart TD
    Bot["Search Crawler or Social Unfurler"]

    Bot -->|"1. GET /robots.txt"| Proxy["src/proxy.ts (next-intl middleware)"]
    Bot -->|"2. GET /sitemap.xml"| Proxy
    Bot -->|"3. GET /en or /br"| Proxy
    Bot -->|"4. GET /en/opengraph-image"| Proxy

    Proxy -->|"Bypass (contains dot)"| Robots["src/app/robots.ts"]
    Proxy -->|"Bypass (contains dot)"| Sitemap["src/app/sitemap.ts"]
    Proxy -->|"Locale route"| Layout["src/app/[locale]/layout.tsx"]
    Proxy -->|"Locale route"| OgRoute["src/app/[locale]/opengraph-image.tsx\n& twitter-image.tsx"]

    SiteUrl["src/lib/seo/siteUrl.ts"] --> Robots
    SiteUrl --> Sitemap
    SiteUrl --> Layout
    SiteUrl --> OgLib["src/lib/seo/ogImage.tsx"]

    Posts["src/lib/posts/index.ts"] --> Sitemap
    OgLib --> OgRoute
```

---

## 2. Pillar 1: Canonical Site URL & Host Resolution (`src/lib/seo/siteUrl.ts`)

### The SEO Problem

Search engines and social scrapers require **absolute URLs** (`https://example.com/en/about`, not `/en/about`) in three critical places:

- The `Sitemap:` directive in `robots.txt`
- Every `<loc>` and `hreflang` `<xhtml:link>` entry in `sitemap.xml`
- The `og:image` and `twitter:image` meta tags in `<head>`

If a site emits relative URLs, or mixes `http://` with `https://`, or alternates between `https://domain.com/` and `https://domain.com`, crawlers can treat them as separate URLs, split ranking signals, or fail to fetch social preview images altogether.

### How `siteUrl.ts` Works

`src/lib/seo/siteUrl.ts` centralizes origin resolution with a strict precedence chain:

1. `process.env.NEXT_PUBLIC_SITE_URL` (explicit canonical production domain, e.g. `https://erikoliveira.dev`)
2. `process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL` (Vercel's production domain without scheme, prefixed with `https://`)
3. `process.env.VERCEL_URL` (Vercel preview deployment domain without scheme, prefixed with `https://`)
4. `"http://localhost:3000"` (local development fallback)

### Key Engineering Choices

- **Trailing slash normalization (`normalizeOrigin`)**: `rawUrl.trim().replace(/\/+$/, "")` strips accidental spaces and trailing slashes. Without this, `${siteUrl}/sitemap.xml` could silently become `https://domain.com//sitemap.xml`.
- **Single source of truth**: `robots.ts`, `sitemap.ts`, `layout.tsx`, and `ogImage.tsx` all import from `siteUrl.ts`. Changing the domain in one environment variable updates every SEO surface simultaneously.
- **Safe host extraction (`getSiteHost`)**: Uses `new URL(getSiteUrl()).host` wrapped in a `try/catch` returning `"localhost:3000"`. The OG image footer displays the clean domain (e.g. `erikoliveira.dev`) without the protocol, and the fallback ensures a malformed env var never crashes image generation.
- **CI/CD reminder**: Because `NEXT_PUBLIC_SITE_URL` is inlined at build time and deployments run through GitHub Actions (`cd.yml`), updating this variable in Vercel requires triggering a fresh GitHub Actions build rather than clicking Redeploy in the Vercel dashboard.

---

## 3. Pillar 2: Dynamic `/robots.txt` (`src/app/robots.ts`)

### The SEO Fundamentals

`robots.txt` follows the Robots Exclusion Protocol. Crawlers fetch `/robots.txt` before crawling other paths on a host.

- **`User-agent: *`**: Applies the rules to all compliant crawlers.
- **`Allow: /`**: Explicitly permits crawling the public site.
- **`Disallow: /api/` and `/admin/`**: Keeps bots out of API endpoints and admin routes so they do not waste crawl budget or trigger unnecessary serverless invocations.
- **`Sitemap: <origin>/sitemap.xml`**: Points crawlers directly to the XML sitemap without requiring manual submission for every search engine.

> **Important SEO distinction**: `robots.txt` controls **crawling**, not **indexing** and not **security**. If an external site links to a disallowed URL, Google can still index the URL (without its content). To guarantee a page is never indexed, use a `noindex` meta tag or `X-Robots-Tag: noindex` HTTP header. To protect sensitive endpoints, use authentication.

### Why We Replaced `public/robots.txt` with `src/app/robots.ts`

Previously, the repository shipped a static `public/robots.txt` that only blocked `/admin/` and had **no `Sitemap:` line**.

Moving to Next.js's Metadata File Convention (`src/app/robots.ts`) gives us:

1. **Dynamic `Sitemap:` URL**: In production it points to the production domain; in Vercel previews it points to the preview URL; locally it points to `http://localhost:3000/sitemap.xml`.
2. **Type safety**: `MetadataRoute.Robots` guarantees valid structure at compile time.
3. **Unit testability**: `robots()` is a pure function that can be tested directly in Vitest (`src/app/robots.test.ts`).
4. **Zero conflict**: Deleting `public/robots.txt` was required because static files in `public/` can shadow or conflict with App Router metadata routes.

### How `src/proxy.ts` Interacts with `/robots.txt` and `/sitemap.xml`

This project uses `next-intl` middleware in `src/proxy.ts` to route users into `/en/...` or `/br/...`. Its matcher is:

```ts
matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)";
```

Because `.*\\..*` excludes any path containing a dot (`.`), requests to `/robots.txt` and `/sitemap.xml` automatically bypass `next-intl` locale rewrites and hit `src/app/robots.ts` and `src/app/sitemap.ts` directly. No middleware changes were needed.

---

## 4. Pillar 3: Dynamic Bilingual `/sitemap.xml` (`src/app/sitemap.ts`)

### The SEO Fundamentals

An XML sitemap is a structured list of canonical URLs you want search engines to discover and index. For a bilingual site, it also solves a crucial international SEO problem: **duplicate and cross-language targeting**.

Without `hreflang` annotations, a search engine might:

- Serve the English `/en/about` page to a Portuguese-speaking user in Brazil.
- Misinterpret translated pages as competing versions of the same content.

Next.js's `MetadataRoute.Sitemap` supports `alternates.languages`, which Next.js serializes into standard `<xhtml:link rel="alternate" hreflang="..." href="..." />` tags inside each `<url>` block in `/sitemap.xml`.

### Key Engineering Choices in `src/app/sitemap.ts`

#### 1. Mapping `br` to BCP 47 `pt-BR` (`HREFLANG_MAP`)

The site's URL structure uses `/en` and `/br` (defined in `src/i18n/routing.ts`). However, the `hreflang` specification requires **ISO 639-1 language codes** optionally paired with **ISO 3166-1 alpha-2 region codes**.

- `"br"` in ISO 639-1 is **Breton** (a Celtic language spoken in France), not Brazilian Portuguese!
- `"pt-BR"` is the valid BCP 47 code for Portuguese (Brazil).

`HREFLANG_MAP` decouples the internal route segment (`br`) from the SEO protocol code (`pt-BR`):

```ts
const HREFLANG_MAP: Record<LanguageType, string> = {
  en: "en",
  br: "pt-BR",
};
```

Each static route entry emits both alternates (`en` -> `/en/...` and `pt-BR` -> `/br/...`), which satisfies Google's requirement that `hreflang` annotations be **bidirectional** (each language version references both itself and its counterpart).

#### 2. Static Routes, `priority`, and `changeFrequency`

`STATIC_ROUTES` defines the core evergreen pages:

- `""` (`/en`, `/br`): `priority: 1.0`, `changeFrequency: "monthly"`
- `"/about"`: `priority: 0.8`, `changeFrequency: "monthly"`
- `"/setup"`: `priority: 0.7`, `changeFrequency: "monthly"`

Notice `/resume` is intentionally omitted if it is an external redirect or utility route rather than an indexable content page.

> **Reality check on `priority` and `changeFrequency`**: Google publicly states that Googlebot ignores `<priority>` and `<changefreq>` because webmasters historically abused them (marking every page `1.0`). Google **does** pay attention to `<lastmod>` when it accurately reflects meaningful content updates. Other search engines (such as Bing and Yandex) still parse all fields, so keeping sensible values is harmless and clean.

#### 3. Conditional `/blog` and Draft Filtering

The sitemap inspects `getPostsData(lang)` for each locale and filters by `post.isPublished`:

- **Drafts are excluded**: Unpublished posts (`isPublished: false`) never leak into `/sitemap.xml`.
- **Empty `/blog` is omitted**: Because `posts/ready/` has no production posts yet, `hasAnyPublishedPosts` is `false` in production. Including an empty `/en/blog` and `/br/blog` page would invite search engines to index thin/empty pages ("Soft 404" risk in Google Search Console). The moment at least one published post exists in `posts/ready/`, `/blog` and all published `/post/[id]` entries automatically appear with their `lastModified` date parsed from frontmatter.

#### 4. Current Scope & Future Enhancements

- **Per-post `hreflang`**: Right now, individual `/post/[id]` entries do not emit `alternates.languages` because English and Portuguese posts can have different slugs (`hello-world` vs. `ola-mundo`) without a shared translation key yet. Adding a `translationKey` frontmatter field later will allow cross-linking translated posts in `sitemap.ts`.
- **`x-default` alternate**: If you later want to specify a fallback URL for users whose language is neither English nor Portuguese, you can add `"x-default": buildLocalizedUrl(siteUrl, "en", path)` to `buildAlternates`.

---

## 5. Pillar 4: Localized OpenGraph & Twitter Share Images

### How Social Link Previews Work

When someone pastes `https://erikoliveira.dev/br` into LinkedIn, X/Twitter, WhatsApp, Slack, or Discord:

1. The platform's scraper sends an HTTP `GET` to `/br` (usually without executing JavaScript).
2. It parses `<head>` for OpenGraph (`og:title`, `og:description`, `og:image`, `og:image:width`, `og:image:height`, `og:image:alt`) and Twitter (`twitter:card`, `twitter:title`, `twitter:description`, `twitter:image`) tags.
3. It performs a second HTTP `GET` to the `og:image` / `twitter:image` URL and caches the resulting image on its own CDN.

If the image URL is relative (like `/coffee.png`), many scrapers reject it or fail to resolve it. If the image is square (`512x512`) while `twitter:card` is `summary_large_image`, platforms awkwardly crop or upscale it.

### How Next.js File-Based Metadata Wires Everything Automatically

In `src/app/[locale]/`, we added two special Next.js App Router files:

- `src/app/[locale]/opengraph-image.tsx` -> serves `/en/opengraph-image` and `/br/opengraph-image`
- `src/app/[locale]/twitter-image.tsx` -> serves `/en/twitter-image` and `/br/twitter-image`

In `src/app/[locale]/layout.tsx`, we made three critical changes:

1. **Added `metadataBase: new URL(getSiteUrl())`**: Tells Next.js how to turn file-based metadata routes into full absolute URLs (e.g. `https://erikoliveira.dev/en/opengraph-image?...`).
2. **Removed the hardcoded `<meta property="og:image" content="/coffee.png" />` from `<head>`** and removed the manual `images: [...]` arrays from `metadata.openGraph` and `metadata.twitter`: Manual tags override or duplicate Next.js's generated tags. Removing them lets Next.js automatically inject the exact `og:image`, `og:image:type`, `og:image:width`, `og:image:height`, `og:image:alt`, and `twitter:image` tags matching our exported `alt`, `size`, and `contentType`.
3. **Fixed branding and card metadata**: Corrected `"Coffe & Vanilla Code"` typos to `"Coffee & Vanilla Code"`, set `openGraph.type: "website"` and `siteName`, and kept `twitter.card: "summary_large_image"`.

### How `src/lib/seo/ogImage.tsx` Renders the PNG

`next/og` exports `ImageResponse`, which wraps **Satori** (JSX/CSS layout engine -> SVG) and **Resvg** (SVG -> PNG).

Key engineering choices in `ogImage.tsx`:

- **Standard `1200x630` PNG (`1.91:1` aspect ratio)**: The universal sweet spot recommended by OpenGraph, LinkedIn, X (`summary_large_image`), Facebook, and Discord. PNG keeps crisp typography and subtle gradients without JPEG compression artifacts around text.
- **Explicit `display: "flex"` everywhere**: Satori does not support CSS Grid or block flow the way a full browser does. Every container `<div>` with multiple children must explicitly set `display: "flex"` and inline `style` objects rather than Tailwind classes.
- **Localized copy with safe fallback (`getOgCopy`)**: Returns Portuguese (`br`) or English (`en`) strings for role and tagline, falling back to English for any unexpected locale string.
- **Base64 cached icon (`getCoffeeIconDataUri`)**: Instead of pointing `<img src="https://.../coffee.png" />` at our own server (which adds network latency and breaks on password-protected Vercel preview deployments), `ogImage.tsx` reads `public/coffee.png` directly from disk using `node:fs/promises` and caches the `data:image/png;base64,...` URI in module scope (`cachedCoffeeDataUri`). Subsequent requests in the same warm Node.js worker skip disk I/O completely.
- **DRY Twitter route (`twitter-image.tsx`)**: A single line `export { alt, size, contentType, default } from "./opengraph-image";` gives Twitter its own conventional route while sharing 100% of the rendering logic.
- **Next.js 16 async `params`**: `OpenGraphImage` types `params` as `Promise<{ locale: string }>` and awaits it (`const { locale } = await params`), matching Next.js 16's async dynamic APIs.

### Future Enhancement to Keep in Mind

Right now, `src/app/[locale]/layout.tsx` exports a static `metadata` object whose `openGraph.description` and `twitter.description` are in English, while the rendered PNG image is localized for both `en` and `br`. Converting `metadata` in `layout.tsx` to `export async function generateMetadata({ params })` using `getTranslations` will make the HTML `<meta>` title and description match the localized OG image for `/br` links as well.

---

## 6. Testing & Verification Strategy

Each layer has focused unit tests in Vitest:

| File                          | What It Verifies                                                                                                                                                                                                  |
| :---------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/lib/seo/siteUrl.test.ts` | Env precedence (`NEXT_PUBLIC_SITE_URL` > `NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL` > `VERCEL_URL` > localhost), trailing slash stripping, and `getSiteHost()` extraction.                                       |
| `src/app/robots.test.ts`      | `userAgent: "*"`, `allow: "/"`, `disallow: ["/api/", "/admin/"]`, and canonical `sitemap` URL resolution.                                                                                                         |
| `src/app/sitemap.test.ts`     | Static localized URLs, `en` and `pt-BR` `hreflang` alternates, omission of `/blog` when no posts exist, inclusion of `/blog` + published posts with `lastModified`, and exclusion of `isPublished: false` drafts. |
| `src/lib/seo/ogImage.test.ts` | Localized `en`/`br` copy, unknown locale fallback, `1200x630` PNG constants, and actual `Response` creation with `content-type: image/png`.                                                                       |

### Manual Inspection Commands

After running `pnpm dev` (or `pnpm build && pnpm start`), you can verify the live HTTP output directly:

```bash
# 1. Inspect robots.txt
curl -i http://localhost:3000/robots.txt

# 2. Inspect sitemap.xml (verify <loc> and xhtml:link hreflang="pt-BR")
curl -s http://localhost:3000/sitemap.xml

# 3. Verify OG & Twitter image headers (200 OK, image/png)
curl -I http://localhost:3000/en/opengraph-image
curl -I http://localhost:3000/br/opengraph-image
curl -I http://localhost:3000/en/twitter-image

# 4. Inspect <head> meta tags on /en and /br
curl -s http://localhost:3000/en | grep -iE "og:|twitter:"
curl -s http://localhost:3000/br | grep -iE "og:|twitter:"
```

After deploying to production, validate with:

- **Google Search Console**: Submit `https://<your-domain>/sitemap.xml` and inspect URL indexing.
- **OpenGraph / Social Debuggers**: Test `/en` and `/br` in LinkedIn Post Inspector and opengraph.xyz to confirm the `1200x630` preview cards render cleanly.
