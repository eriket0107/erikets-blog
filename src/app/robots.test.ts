import { afterEach, describe, expect, it } from "vitest";
import robots from "./robots";

describe("robots.ts", () => {
  const originalSiteUrl = process.env.NEXT_PUBLIC_SITE_URL;

  afterEach(() => {
    if (originalSiteUrl === undefined) {
      delete process.env.NEXT_PUBLIC_SITE_URL;
    } else {
      process.env.NEXT_PUBLIC_SITE_URL = originalSiteUrl;
    }
  });

  it("returns crawl rules and canonical sitemap URL", () => {
    process.env.NEXT_PUBLIC_SITE_URL = "https://erikoliveira.dev/";

    const result = robots();

    expect(result).toEqual({
      rules: {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/admin/"],
      },
      sitemap: "https://erikoliveira.dev/sitemap.xml",
    });
  });
});
