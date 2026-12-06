import { describe, it, expect, beforeEach } from "vitest";
import { renderHook, waitFor } from "@testing-library/react";
import { SPARKLES_COLORS, SPARKLES_COLOR_VAR } from "@/constants/sparkles";
import { resolveSparklesColor, useSparklesColor } from "./useSparklesColor";

describe("resolveSparklesColor", () => {
  beforeEach(() => {
    document.documentElement.classList.remove("light", "dark");
    document.documentElement.classList.add("dark");
    document.documentElement.style.removeProperty(SPARKLES_COLOR_VAR);
  });

  it("returns the --sparkles-color CSS variable when set", () => {
    document.documentElement.style.setProperty(SPARKLES_COLOR_VAR, "#60a5fa");
    expect(resolveSparklesColor()).toBe("#60a5fa");
  });

  it("falls back to dark/light constants based on html class when CSS variable is unset", () => {
    expect(resolveSparklesColor()).toBe(SPARKLES_COLORS.dark);

    document.documentElement.classList.remove("dark");
    document.documentElement.classList.add("light");
    expect(resolveSparklesColor()).toBe(SPARKLES_COLORS.light);
  });
});

describe("useSparklesColor", () => {
  beforeEach(() => {
    document.documentElement.classList.remove("light", "dark");
    document.documentElement.classList.add("dark");
    document.documentElement.style.removeProperty(SPARKLES_COLOR_VAR);
  });

  it("reacts to class changes on documentElement via MutationObserver", async () => {
    const { result } = renderHook(() => useSparklesColor());
    expect(result.current).toBe(SPARKLES_COLORS.dark);

    document.documentElement.classList.remove("dark");
    document.documentElement.classList.add("light");

    await waitFor(() => {
      expect(result.current).toBe(SPARKLES_COLORS.light);
    });
  });
});
