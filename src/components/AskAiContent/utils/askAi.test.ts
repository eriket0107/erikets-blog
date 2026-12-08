import { describe, expect, it, vi } from "vitest";
import { buildAskAiUrls, buildLlmsUrl, fetchLlmsTxt } from "./askAi";

describe("askAi utils", () => {
  it("should build llms.txt URL with or without trailing slash", () => {
    expect(buildLlmsUrl("https://erik.dev/")).toBe("https://erik.dev/llms.txt");
    expect(buildLlmsUrl("https://erik.dev")).toBe("https://erik.dev/llms.txt");
    expect(buildLlmsUrl("")).toBe("/llms.txt");
  });

  it("should encode the prompt for ChatGPT and Claude URLs", () => {
    expect(buildAskAiUrls("Hello Erik")).toEqual({
      chatGptUrl: "https://chatgpt.com/?q=Hello%20Erik",
      claudeUrl: "https://claude.ai/new?q=Hello%20Erik",
    });
  });

  it("should fetch non-empty llms.txt text and reject error or empty responses", async () => {
    const okFetcher = vi.fn().mockResolvedValue({
      ok: true,
      text: async () => "# Erik Oliveira",
    });
    await expect(
      fetchLlmsTxt(okFetcher as unknown as typeof fetch),
    ).resolves.toBe("# Erik Oliveira");
    expect(okFetcher).toHaveBeenCalledWith("/llms.txt");

    const errorFetcher = vi.fn().mockResolvedValue({
      ok: false,
      status: 503,
      text: async () => "Unavailable",
    });
    await expect(
      fetchLlmsTxt(errorFetcher as unknown as typeof fetch),
    ).rejects.toThrow("Failed to fetch /llms.txt (503)");

    const emptyFetcher = vi.fn().mockResolvedValue({
      ok: true,
      text: async () => "   \n ",
    });
    await expect(
      fetchLlmsTxt(emptyFetcher as unknown as typeof fetch),
    ).rejects.toThrow("Received empty /llms.txt response");
  });
});
