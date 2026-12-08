import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useAskAi } from "./useAskAi";

describe("useAskAi", () => {
  const writeTextMock = vi.fn();
  const fetchMock = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    writeTextMock.mockResolvedValue(undefined);
    fetchMock.mockResolvedValue({
      ok: true,
      text: async () => "# Erik Oliveira\n\nProfile",
    });
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: writeTextMock },
      configurable: true,
    });
    vi.stubGlobal("fetch", fetchMock);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("should build prompt and assistant URLs and cache fetched llms.txt across copies", async () => {
    const { result } = renderHook(() =>
      useAskAi((llmsUrl) => `Read ${llmsUrl}`),
    );

    expect(result.current.prompt).toContain("/llms.txt");
    expect(result.current.chatGptUrl).toContain("https://chatgpt.com/?q=");
    expect(result.current.claudeUrl).toContain("https://claude.ai/new?q=");
    expect(result.current.llmsCopyStatus).toBe("idle");

    await act(async () => {
      await result.current.handleCopyLlmsTxt();
    });

    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(writeTextMock).toHaveBeenCalledWith("# Erik Oliveira\n\nProfile");
    expect(result.current.llmsCopyStatus).toBe("copied");

    await act(async () => {
      await result.current.handleCopyLlmsTxt();
    });

    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(writeTextMock).toHaveBeenCalledTimes(2);
  });
});
