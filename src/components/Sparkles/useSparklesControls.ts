"use client";

import { useEffect, useRef, useState } from "react";
import { useSparkles } from "@/hooks/useSparkles";
import { useIsMobile } from "@/hooks/useIsMobile";
import {
  MAX_PARTICLES_DESKTOP,
  MAX_PARTICLES_MOBILE,
  clampParticleCount,
} from "@/constants/sparkles";
import { useSparklesColor } from "./useSparklesColor";

const DENSITY_HOVER_DELAY_MS = 2000;

const useSparklesBounds = () => {
  const {
    isSparklesEnabled,
    toggleSparkles,
    particleDensity,
    setParticleDensity,
  } = useSparkles();
  const isMobile = useIsMobile();
  const maxParticles = isMobile ? MAX_PARTICLES_MOBILE : MAX_PARTICLES_DESKTOP;
  const effectiveDensity = clampParticleCount(particleDensity, maxParticles);

  return {
    isSparklesEnabled,
    toggleSparkles,
    maxParticles,
    effectiveDensity,
    setParticleDensity,
  };
};

/**
 * Encapsulates toggle, density clamping, and hover-bar timer logic for `ToggleSparkles`.
 */
export const useToggleSparkles = () => {
  const {
    isSparklesEnabled,
    toggleSparkles,
    maxParticles,
    effectiveDensity,
    setParticleDensity,
  } = useSparklesBounds();
  const [hovered, setHovered] = useState(false);
  const hoverTimeout = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    return () => {
      if (hoverTimeout.current) clearTimeout(hoverTimeout.current);
    };
  }, []);

  const handleMouseEnter = () => {
    hoverTimeout.current = setTimeout(
      () => setHovered(true),
      DENSITY_HOVER_DELAY_MS,
    );
  };

  const handleMouseLeave = () => {
    if (hoverTimeout.current) clearTimeout(hoverTimeout.current);
    setHovered(false);
  };

  const handleDensityChange = (nextValue: number) => {
    setParticleDensity(clampParticleCount(nextValue, maxParticles));
  };

  return {
    isSparklesEnabled,
    toggleSparkles,
    maxParticles,
    effectiveDensity,
    hovered,
    handleMouseEnter,
    handleMouseLeave,
    handleDensityChange,
  };
};

/**
 * Encapsulates visibility, viewport-aware particle bounds, and theme color for `Sparkles`.
 */
export const useSparklesOverlay = () => {
  const { isSparklesEnabled, maxParticles, effectiveDensity } =
    useSparklesBounds();
  const particleColor = useSparklesColor();

  return {
    isSparklesEnabled,
    maxParticles,
    effectiveDensity,
    particleColor,
  };
};
