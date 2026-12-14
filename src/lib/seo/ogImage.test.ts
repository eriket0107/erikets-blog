import { describe, expect, it } from "vitest";
import {
  createOgImageResponse,
  getOgCopy,
  OG_IMAGE_CONTENT_TYPE,
  OG_IMAGE_SIZE,
} from "./ogImage";

describe("ogImage", () => {
  it("returns localized English copy by default", () => {
    const copy = getOgCopy("en");
    expect(copy.brand).toBe("coffee & vanilla code");
    expect(copy.role).toContain("Software Engineer");
    expect(copy.location).toBe("Braga, Portugal");
  });

  it("returns localized Portuguese (BR) copy for br locale", () => {
    const copy = getOgCopy("br");
    expect(copy.brand).toBe("coffee & vanilla code");
    expect(copy.role).toContain("Engenheiro de Software");
    expect(copy.location).toBe("Braga, Portugal");
  });

  it("falls back to English copy for unknown locales", () => {
    expect(getOgCopy("fr")).toEqual(getOgCopy("en"));
  });

  it("exports standard 1200x630 PNG OG dimensions", () => {
    expect(OG_IMAGE_SIZE).toEqual({ width: 1200, height: 630 });
    expect(OG_IMAGE_CONTENT_TYPE).toBe("image/png");
  });

  it("creates an image/png response", async () => {
    const response = await createOgImageResponse("en");
    expect(response).toBeInstanceOf(Response);
    expect(response.headers.get("content-type")).toContain("image/png");
  });
});
