import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { getPostsData } from "@/lib/posts";
import { getSiteUrl } from "@/lib/seo/siteUrl";
import type { LanguageType } from "@/interfaces/post";

const STATIC_ROUTES = [
  { path: "", changeFrequency: "monthly" as const, priority: 1.0 },
  { path: "/about", changeFrequency: "monthly" as const, priority: 0.8 },
  { path: "/setup", changeFrequency: "monthly" as const, priority: 0.7 },
];

const HREFLANG_MAP: Record<LanguageType, string> = {
  en: "en",
  br: "pt-BR",
};

const buildLocalizedUrl = (
  siteUrl: string,
  locale: LanguageType,
  path: string,
): string => `${siteUrl}/${locale}${path}`;

const buildAlternates = (siteUrl: string, path: string) => ({
  languages: Object.fromEntries(
    routing.locales.map((locale) => {
      const lang = locale as LanguageType;
      return [HREFLANG_MAP[lang], buildLocalizedUrl(siteUrl, lang, path)];
    }),
  ),
});

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const entries: MetadataRoute.Sitemap = [];

  for (const route of STATIC_ROUTES) {
    for (const locale of routing.locales) {
      const lang = locale as LanguageType;
      entries.push({
        url: buildLocalizedUrl(siteUrl, lang, route.path),
        changeFrequency: route.changeFrequency,
        priority: route.priority,
        alternates: buildAlternates(siteUrl, route.path),
      });
    }
  }

  const publishedByLocale = new Map<
    LanguageType,
    ReturnType<typeof getPostsData>
  >();

  for (const locale of routing.locales) {
    const lang = locale as LanguageType;
    const posts = getPostsData(lang).filter((post) => post.isPublished);
    publishedByLocale.set(lang, posts);
  }

  const hasAnyPublishedPosts = Array.from(publishedByLocale.values()).some(
    (posts) => posts.length > 0,
  );

  if (hasAnyPublishedPosts) {
    for (const locale of routing.locales) {
      const lang = locale as LanguageType;
      entries.push({
        url: buildLocalizedUrl(siteUrl, lang, "/blog"),
        changeFrequency: "weekly",
        priority: 0.7,
        alternates: buildAlternates(siteUrl, "/blog"),
      });
    }

    for (const [locale, posts] of publishedByLocale.entries()) {
      for (const post of posts) {
        const postPath = `/post/${post.id}`;
        entries.push({
          url: buildLocalizedUrl(siteUrl, locale, postPath),
          lastModified: post.date ? new Date(post.date) : undefined,
          changeFrequency: "monthly",
          priority: 0.6,
        });
      }
    }
  }

  return entries;
}
