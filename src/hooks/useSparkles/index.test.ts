import { vi, describe, it, expect, beforeEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import {
  DEFAULT_PARTICLES,
  MAX_PARTICLES_DESKTOP,
  MAX_PARTICLES_MOBILE,
  MIN_PARTICLES,
  clampParticleCount,
} from "@/constants/sparkles";

const { localStorageMock } = vi.hoisted(() => {
  const storageMap = new Map<string, string>();
  const storageMock = {
    getItem: vi.fn((key: string) => storageMap.get(key) ?? null),
    setItem: vi.fn((key: string, value: string) => {
      storageMap.set(key, value);
    }),
    removeItem: vi.fn((key: string) => {
      storageMap.delete(key);
    }),
    clear: vi.fn(() => {
      storageMap.clear();
    }),
    _map: storageMap,
  };

  vi.stubGlobal("localStorage", storageMock);
  Object.defineProperty(window, "localStorage", {
    value: storageMock,
    configurable: true,
  });

  return { localStorageMock: storageMock };
});

import { useSparkles } from ".";

describe("clampParticleCount", () => {
  it("clamps values between 0 and desktop max (100)", () => {
    expect(clampParticleCount(-10)).toBe(MIN_PARTICLES);
    expect(clampParticleCount(0)).toBe(0);
    expect(clampParticleCount(50)).toBe(50);
    expect(clampParticleCount(150)).toBe(MAX_PARTICLES_DESKTOP);
  });

  it("clamps values using mobile max (50)", () => {
    expect(clampParticleCount(-5, MAX_PARTICLES_MOBILE)).toBe(0);
    expect(clampParticleCount(0, MAX_PARTICLES_MOBILE)).toBe(0);
    expect(clampParticleCount(35, MAX_PARTICLES_MOBILE)).toBe(35);
    expect(clampParticleCount(80, MAX_PARTICLES_MOBILE)).toBe(
      MAX_PARTICLES_MOBILE,
    );
  });

  it("falls back safely for non-finite numbers", () => {
    expect(clampParticleCount(Number.NaN)).toBe(DEFAULT_PARTICLES);
    expect(
      clampParticleCount(Number.POSITIVE_INFINITY, MAX_PARTICLES_MOBILE),
    ).toBe(MAX_PARTICLES_MOBILE);
  });
});

describe("useSparkles", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorageMock._map.clear();
  });

  it("initializes with default particle density (50) within [0, 100]", () => {
    const { result } = renderHook(() => useSparkles());

    expect(result.current.particleDensity).toBe(DEFAULT_PARTICLES);
    expect(result.current.particleDensity).toBeLessThanOrEqual(
      MAX_PARTICLES_DESKTOP,
    );
    expect(result.current.particleDensity).toBeGreaterThanOrEqual(
      MIN_PARTICLES,
    );
  });

  it("clamps setParticleDensity between 0 and 100", () => {
    const { result } = renderHook(() => useSparkles());

    act(() => {
      result.current.setParticleDensity(200);
    });
    expect(result.current.particleDensity).toBe(MAX_PARTICLES_DESKTOP);

    act(() => {
      result.current.setParticleDensity(-15);
    });
    expect(result.current.particleDensity).toBe(MIN_PARTICLES);

    act(() => {
      result.current.setParticleDensity(0);
    });
    expect(result.current.particleDensity).toBe(0);

    act(() => {
      result.current.setParticleDensity(75);
    });
    expect(result.current.particleDensity).toBe(75);
  });

  it("toggles sparkles enabled state", () => {
    const { result } = renderHook(() => useSparkles());
    const initial = result.current.isSparklesEnabled;

    act(() => {
      result.current.toggleSparkles();
    });
    expect(result.current.isSparklesEnabled).toBe(!initial);

    act(() => {
      result.current.setSparkles(true);
    });
    expect(result.current.isSparklesEnabled).toBe(true);
  });

  it("clamps legacy persisted particleDensity values above 100 on rehydration", async () => {
    localStorageMock._map.set(
      "@coffeeAndVanillaCode:sparkles",
      JSON.stringify({
        state: { isSparklesEnabled: true, particleDensity: 150 },
        version: 0,
      }),
    );

    vi.resetModules();
    const { useSparkles: useFreshSparkles } = await import(".");
    const { result } = renderHook(() => useFreshSparkles());

    expect(result.current.particleDensity).toBe(MAX_PARTICLES_DESKTOP);
  });
});
