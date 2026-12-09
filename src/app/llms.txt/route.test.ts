import { REVALIDATE_SECONDS } from "@/constants/revalidate";
import { describe, expect, it } from "vitest";
import { GET, revalidate } from "./route";

describe("GET /llms.txt", () => {
  it("should export 4-hour ISR revalidate config", () => {
    expect(revalidate).toBe(REVALIDATE_SECONDS.FOUR_HOURS);
  });

  it("should return plain text markdown profile with cache headers", async () => {
    const response = await GET();
    const text = await response.text();

    expect(response.status).toBe(200);
    expect(response.headers.get("Content-Type")).toBe(
      "text/plain; charset=utf-8",
    );
    expect(response.headers.get("Cache-Control")).toBe(
      `public, max-age=${REVALIDATE_SECONDS.ONE_HOUR}, s-maxage=${REVALIDATE_SECONDS.FOUR_HOURS}`,
    );
    expect(text).toContain("# Erik Oliveira — Coffee & Vanilla Code");
    expect(text).toContain("## Links");
  });
});
