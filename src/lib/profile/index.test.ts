import { describe, expect, it, vi } from "vitest";
import {
  buildLlmsTxt,
  extractGoogleDocExportUrl,
  fetchExternalResume,
  sanitizeResumeText,
} from "./index";

describe("profile /llms.txt builder", () => {
  it("should extract Google Doc export URL and ignore non-Google URLs", () => {
    expect(
      extractGoogleDocExportUrl(
        "https://docs.google.com/document/d/abc123_XYZ/edit?tab=t.0",
      ),
    ).toBe("https://docs.google.com/document/d/abc123_XYZ/export?format=md");

    expect(
      extractGoogleDocExportUrl("https://example.com/resume.pdf"),
    ).toBeNull();
    expect(extractGoogleDocExportUrl("")).toBeNull();
  });

  it("should sanitize BOM, CRLF, and stray email addresses", () => {
    const raw =
      "\uFEFF# Erik Oliveira\r\nContact: erik@example.com\r\n\r\n\r\nExperience";
    expect(sanitizeResumeText(raw)).toBe(
      "# Erik Oliveira\nContact: \n\nExperience",
    );
  });

  it("should fetch public Google Doc CV and reject HTML sign-in pages", async () => {
    const okFetcher = vi.fn().mockResolvedValue(
      new Response("\uFEFF## Experience\r\nCTW — erik@test.com", {
        status: 200,
        headers: { "Content-Type": "text/markdown; charset=utf-8" },
      }),
    );

    expect(
      await fetchExternalResume(
        "https://docs.google.com/document/d/doc123/edit",
        okFetcher as unknown as typeof fetch,
      ),
    ).toBe("## Experience\nCTW —");

    const htmlFetcher = vi.fn().mockResolvedValue(
      new Response("<!doctype html><html><body>Sign in</body></html>", {
        status: 200,
        headers: { "Content-Type": "text/html" },
      }),
    );

    expect(
      await fetchExternalResume(
        "https://docs.google.com/document/d/doc123/edit",
        htmlFetcher as unknown as typeof fetch,
      ),
    ).toBeNull();
  });

  it("should use Google Doc CV as body when available", async () => {
    const okFetcher = vi.fn().mockResolvedValue(
      new Response("## Work History\nBuilt distributed cloud systems.", {
        status: 200,
        headers: { "Content-Type": "text/markdown" },
      }),
    );

    const markdown = await buildLlmsTxt({
      resumeUrl: "https://docs.google.com/document/d/doc123/edit",
      fetcher: okFetcher as unknown as typeof fetch,
    });

    expect(markdown).toContain("# Erik Oliveira — Coffee & Vanilla Code");
    expect(markdown).toContain("## Work History");
    expect(markdown).toContain("Built distributed cloud systems.");
    expect(markdown).toContain(
      "https://docs.google.com/document/d/doc123/export?format=md",
    );
  });

  it("should fall back to Career accordion milestones when CV fetch fails", async () => {
    const failingFetcher = vi.fn().mockRejectedValue(new Error("offline"));
    const markdown = await buildLlmsTxt({
      resumeUrl: "https://docs.google.com/document/d/doc123/edit",
      fetcher: failingFetcher as unknown as typeof fetch,
    });

    expect(markdown).toContain("# Erik Oliveira — Coffee & Vanilla Code");
    expect(markdown).toContain("## Career Experience");
    expect(markdown).toContain(
      "### Software Engineer — Critical TechWorks (CTW), Portugal (10/2026 - Present)",
    );
    expect(markdown).toContain(
      "### Software Engineer — Multiplan Empreendimentos S.A, RJ (11/2023 - 10/2026)",
    );
    expect(markdown).toContain(
      "### Software Engineer — Latop (PepsiCo) (07/2024 - 09/2025)",
    );
    expect(markdown).toContain(
      "### Software Engineer — Neurogram (04/2024 - 09/2024)",
    );
    expect(markdown).toContain(
      "### Software Engineer Jr — Multiplan Empreendimentos S.A, RJ (02/2022 - 11/2023)",
    );
    expect(markdown).toContain("**Angular**");
    expect(markdown).not.toMatch(/<\/?strong>/i);
    expect(markdown).not.toContain("<years>");
    expect(markdown).toContain("## Links");
  });
});
