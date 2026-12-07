"use client";

import { useEffect, useState } from "react";
import { SPARKLES_COLORS, SPARKLES_COLOR_VAR } from "@/constants/sparkles";

/**
 * Resolves the active sparkles particle color from the `--sparkles-color` CSS variable,
 * falling back to theme constants when computed styles are unavailable.
 */
export const resolveSparklesColor = (): string => {
  if (typeof document === "undefined") {
    return SPARKLES_COLORS.dark;
  }

  const root = document.documentElement;
  const cssColor = getComputedStyle(root)
    .getPropertyValue(SPARKLES_COLOR_VAR)
    .trim();

  if (cssColor) {
    return cssColor;
  }

  return root.classList.contains("dark")
    ? SPARKLES_COLORS.dark
    : SPARKLES_COLORS.light;
};

/**
 * Subscribes to theme class and data-theme changes on `<html>` to return the active particle color.
 */
export const useSparklesColor = (): string => {
  const [particleColor, setParticleColor] = useState<string>(
    SPARKLES_COLORS.dark,
  );

  useEffect(() => {
    if (typeof document === "undefined") return;

    const root = document.documentElement;
    const updateColor = () => setParticleColor(resolveSparklesColor());
    updateColor();

    const observer = new MutationObserver(updateColor);
    observer.observe(root, {
      attributes: true,
      attributeFilter: ["class", "data-theme"],
    });
    return () => observer.disconnect();
  }, []);

  return particleColor;
};
