import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  DEFAULT_PARTICLES,
  MAX_PARTICLES_DESKTOP,
  clampParticleCount,
} from "@/constants/sparkles";

interface SparklesStore {
  isSparklesEnabled: boolean;
  setSparkles: (state: boolean) => void;
  toggleSparkles: () => void;
  particleDensity: number;
  setParticleDensity: (density: number) => void;
}

const useSparklesStore = create<SparklesStore>()(
  persist(
    (set, get) => ({
      isSparklesEnabled: true,
      setSparkles: (state: boolean) => set({ isSparklesEnabled: state }),
      toggleSparkles: () => {
        const currentState = get().isSparklesEnabled;
        set({ isSparklesEnabled: !currentState });
      },
      particleDensity: DEFAULT_PARTICLES,
      setParticleDensity: (density: number) =>
        set({
          particleDensity: clampParticleCount(density, MAX_PARTICLES_DESKTOP),
        }),
    }),
    {
      name: "@coffeeAndVanillaCode:sparkles",
      merge: (persistedState, currentState) => {
        const persisted = persistedState as Partial<SparklesStore> | undefined;
        return {
          ...currentState,
          ...persisted,
          particleDensity:
            persisted?.particleDensity !== undefined
              ? clampParticleCount(
                  persisted.particleDensity,
                  MAX_PARTICLES_DESKTOP,
                )
              : currentState.particleDensity,
        };
      },
    },
  ),
);

export const useSparkles = () => {
  const {
    isSparklesEnabled,
    setSparkles,
    toggleSparkles,
    particleDensity,
    setParticleDensity,
  } = useSparklesStore();

  return {
    isSparklesEnabled,
    setSparkles,
    toggleSparkles,
    particleDensity,
    setParticleDensity,
  };
};
