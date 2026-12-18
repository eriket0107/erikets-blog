import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import sitemap from "./sitemap";
import { getPostsData } from "@/lib/posts";
import type { PostType } from "@/interfaces/post";

vi.mock("@/lib/posts", () => ({
  getPostsData: vi.fn(),
}));

const mockedGetPostsData = vi.mocked(getPostsData);

describe("sitemap.ts", () => {
  const originalSiteUrl = process.env.NEXT_PUBLIC_SITE_URL;

  beforeEach(() => {
    process.env.NEXT_PUBLIC_SITE_URL = "https://erikoliveira.dev";
    mockedGetPostsData.mockReset();
  });

  afterEach(() => {
    if (originalSiteUrl === undefined) {
      delete process.env.NEXT_PUBLIC_SITE_URL;
    } else {
      process.env.NEXT_PUBLIC_SITE_URL = originalSiteUrl;
    }
  });

  it("lists canonical localized static routes with hreflang alternates and omits blog when no posts are published", () => {
    mockedGetPostsData.mockReturnValue([]);

    const entries = sitemap();
    const urls = entries.map((entry) => entry.url);

    expect(urls).toEqual([
      "https://erikoliveira.dev/en",
      "https://erikoliveira.dev/br",
      "https://erikoliveira.dev/en/about",
      "https://erikoliveira.dev/br/about",
      "https://erikoliveira.dev/en/setup",
      "https://erikoliveira.dev/br/setup",
    ]);

    expect(entries[0]?.alternates).toEqual({
      languages: {
        en: "https://erikoliveira.dev/en",
        "pt-BR": "https://erikoliveira.dev/br",
      },
    });
  });

  it("includes /blog and published posts while excluding drafts", () => {
    const enPosts: PostType[] = [
      {
        id: "hello-world",
        title: "Hello World",
        date: "2026-01-15",
        description: "First post",
        imgSrc: "https://picsum.photos/800/400",
        isPublished: true,
        content: "",
      },
      {
        id: "wip-draft",
        title: "Draft",
        date: "2026-01-20",
        description: "Not ready",
        imgSrc: "https://picsum.photos/800/400",
        isPublished: false,
        content: "",
      },
    ];

    const brPosts: PostType[] = [
      {
        id: "ola-mundo",
        title: "Olá Mundo",
        date: "2026-01-15",
        description: "Primeiro post",
        imgSrc: "https://picsum.photos/800/400",
        isPublished: true,
        content: "",
      },
    ];

    mockedGetPostsData.mockImplementation((locale) =>
      locale === "br" ? brPosts : enPosts,
    );

    const entries = sitemap();
    const urls = entries.map((entry) => entry.url);

    expect(urls).toContain("https://erikoliveira.dev/en/blog");
    expect(urls).toContain("https://erikoliveira.dev/br/blog");
    expect(urls).toContain("https://erikoliveira.dev/en/post/hello-world");
    expect(urls).toContain("https://erikoliveira.dev/br/post/ola-mundo");
    expect(urls).not.toContain("https://erikoliveira.dev/en/post/wip-draft");

    const enPostEntry = entries.find(
      (entry) => entry.url === "https://erikoliveira.dev/en/post/hello-world",
    );
    expect(enPostEntry?.lastModified).toEqual(new Date("2026-01-15"));
  });
});
