import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { getSiteHost, getSiteUrl } from "./siteUrl";

describe("siteUrl", () => {
  const originalSiteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  const originalVercelProd =
    process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL;
  const originalVercelUrl = process.env.VERCEL_URL;

  beforeEach(() => {
    delete process.env.NEXT_PUBLIC_SITE_URL;
    delete process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL;
    delete process.env.VERCEL_URL;
  });

  afterEach(() => {
    if (originalSiteUrl === undefined) {
      delete process.env.NEXT_PUBLIC_SITE_URL;
    } else {
      process.env.NEXT_PUBLIC_SITE_URL = originalSiteUrl;
    }

    if (originalVercelProd === undefined) {
      delete process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL;
    } else {
      process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL =
        originalVercelProd;
    }

    if (originalVercelUrl === undefined) {
      delete process.env.VERCEL_URL;
    } else {
      process.env.VERCEL_URL = originalVercelUrl;
    }
  });

  it("prefers NEXT_PUBLIC_SITE_URL and strips trailing slashes", () => {
    process.env.NEXT_PUBLIC_SITE_URL = "https://erikoliveira.dev///";
    process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL =
      "fallback.vercel.app";

    expect(getSiteUrl()).toBe("https://erikoliveira.dev");
    expect(getSiteHost()).toBe("erikoliveira.dev");
  });

  it("falls back to NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL", () => {
    process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL =
      "coffee-vanilla.vercel.app";

    expect(getSiteUrl()).toBe("https://coffee-vanilla.vercel.app");
    expect(getSiteHost()).toBe("coffee-vanilla.vercel.app");
  });

  it("falls back to VERCEL_URL when production URL is unset", () => {
    process.env.VERCEL_URL = "preview-123.vercel.app";

    expect(getSiteUrl()).toBe("https://preview-123.vercel.app");
    expect(getSiteHost()).toBe("preview-123.vercel.app");
  });

  it("defaults to http://localhost:3000 when no env var is set", () => {
    expect(getSiteUrl()).toBe("http://localhost:3000");
    expect(getSiteHost()).toBe("localhost:3000");
  });
});
