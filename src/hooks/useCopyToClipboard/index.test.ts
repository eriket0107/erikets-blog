import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useCopyToClipboard } from "./index";

describe("useCopyToClipboard", () => {
  const writeTextMock = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    writeTextMock.mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: writeTextMock },
      configurable: true,
    });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("should copy string text, enter copied state, and reset after duration", async () => {
    vi.useFakeTimers();
    const { result } = renderHook(() =>
      useCopyToClipboard({ durationMs: 2000 }),
    );

    expect(result.current.status).toBe("idle");

    await act(async () => {
      const ok = await result.current.copy("hello world");
      expect(ok).toBe(true);
    });

    expect(writeTextMock).toHaveBeenCalledWith("hello world");
    expect(result.current.isCopied).toBe(true);
    expect(result.current.hasError).toBe(false);

    act(() => {
      vi.advanceTimersByTime(2000);
    });

    expect(result.current.status).toBe("idle");
    expect(result.current.isCopied).toBe(false);
  });

  it("should support async text resolvers and guard concurrent calls", async () => {
    let resolveSource!: (value: string) => void;
    const source = vi.fn(
      () =>
        new Promise<string>((resolve) => {
          resolveSource = resolve;
        }),
    );

    const { result } = renderHook(() => useCopyToClipboard());

    let firstPromise!: Promise<boolean>;
    act(() => {
      firstPromise = result.current.copy(source);
    });

    expect(result.current.isCopying).toBe(true);

    let secondOk = true;
    await act(async () => {
      secondOk = await result.current.copy(source);
    });

    expect(secondOk).toBe(false);
    expect(source).toHaveBeenCalledTimes(1);

    await act(async () => {
      resolveSource("resolved payload");
      const firstOk = await firstPromise;
      expect(firstOk).toBe(true);
    });

    expect(writeTextMock).toHaveBeenCalledWith("resolved payload");
    expect(result.current.isCopied).toBe(true);
  });

  it("should set error status on failure, invoke onError, and reset after timeout", async () => {
    vi.useFakeTimers();
    const onError = vi.fn();
    writeTextMock.mockRejectedValueOnce(new Error("Permission denied"));

    const { result } = renderHook(() =>
      useCopyToClipboard({ durationMs: 1500, onError }),
    );

    await act(async () => {
      const ok = await result.current.copy("secret");
      expect(ok).toBe(false);
    });

    expect(onError).toHaveBeenCalledWith(expect.any(Error));
    expect(result.current.hasError).toBe(true);
    expect(result.current.isCopied).toBe(false);

    act(() => {
      vi.advanceTimersByTime(1500);
    });

    expect(result.current.status).toBe("idle");
  });
});
