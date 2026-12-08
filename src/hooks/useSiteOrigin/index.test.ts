import { renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { useSiteOrigin } from "./index";

describe("useSiteOrigin", () => {
  const originalSiteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  const originalVercelUrl =
    process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL;

  afterEach(() => {
    if (originalSiteUrl === undefined) {
      delete process.env.NEXT_PUBLIC_SITE_URL;
    } else {
      process.env.NEXT_PUBLIC_SITE_URL = originalSiteUrl;
    }

    if (originalVercelUrl === undefined) {
      delete process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL;
    } else {
      process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL = originalVercelUrl;
    }
  });

  it("should prefer NEXT_PUBLIC_SITE_URL when configured", () => {
    process.env.NEXT_PUBLIC_SITE_URL = "https://erikoliveira.dev";
    process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL =
      "preview.vercel.app";

    const { result } = renderHook(() => useSiteOrigin());
    expect(result.current).toBe("https://erikoliveira.dev");
  });

  it("should fall back to NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL with https", () => {
    delete process.env.NEXT_PUBLIC_SITE_URL;
    process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL = "erik.vercel.app";

    const { result } = renderHook(() => useSiteOrigin());
    expect(result.current).toBe("https://erik.vercel.app");
  });

  it("should fall back to window.location.origin when no env URL is set", () => {
    delete process.env.NEXT_PUBLIC_SITE_URL;
    delete process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL;

    const { result } = renderHook(() => useSiteOrigin());
    expect(result.current).toBe(window.location.origin);
  });
});
