import type { ReactNode } from "react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, waitFor } from "@testing-library/react";
import {
  ParticlesOptions,
  tsParticles,
  type IParticlesOptions,
  type RecursivePartial,
} from "@tsparticles/engine";
import { SparklesCore } from "./sparkles";

const particlesPropsCalls: Array<{
  id?: string;
  options?: {
    fpsLimit?: number;
    interactivity?: {
      events?: { onClick?: { enable?: boolean } };
      modes?: { push?: { quantity?: number } };
    };
    particles?: {
      paint?: {
        color?: { value?: string };
        fill?: { enable?: boolean };
        stroke?: { width?: number };
      };
      number?: {
        density?: { enable?: boolean };
        limit?: { mode?: string; value?: number };
        value?: number;
      };
    };
  };
}> = [];

vi.mock("@tsparticles/react", () => ({
  default: (props: (typeof particlesPropsCalls)[number]) => {
    particlesPropsCalls.push(props);
    return <div data-testid="tsparticles-canvas" id={props.id} />;
  },
  ParticlesProvider: ({ children }: { children: ReactNode }) => <>{children}</>,
}));

vi.mock("@tsparticles/slim", () => ({
  loadSlim: vi.fn().mockResolvedValue(undefined),
}));

describe("SparklesCore", () => {
  beforeEach(() => {
    particlesPropsCalls.length = 0;
  });

  it("disables density multiplier and caps particles and limit at 100 on desktop", async () => {
    const { getByTestId } = render(<SparklesCore particleDensity={150} />);

    await waitFor(() => {
      expect(getByTestId("tsparticles-canvas")).toBeInTheDocument();
    });

    const latestCall = particlesPropsCalls[particlesPropsCalls.length - 1];
    expect(latestCall.options?.fpsLimit).toBe(60);
    expect(latestCall.options?.particles?.number?.density?.enable).toBe(false);
    expect(latestCall.options?.particles?.number?.value).toBe(100);
    expect(latestCall.options?.particles?.number?.limit).toEqual({
      mode: "delete",
      value: 100,
    });
  });

  it("enforces custom mobile maxParticles cap (50)", async () => {
    const { getByTestId } = render(
      <SparklesCore particleDensity={80} maxParticles={50} />,
    );

    await waitFor(() => {
      expect(getByTestId("tsparticles-canvas")).toBeInTheDocument();
    });

    const latestCall = particlesPropsCalls[particlesPropsCalls.length - 1];
    expect(latestCall.options?.particles?.number?.value).toBe(50);
    expect(latestCall.options?.particles?.number?.limit?.value).toBe(50);
  });

  it("does not mount Particles engine when particleDensity is 0", async () => {
    const { queryByTestId } = render(<SparklesCore particleDensity={0} />);

    await waitFor(() => {
      expect(queryByTestId("tsparticles-canvas")).not.toBeInTheDocument();
    });
    expect(particlesPropsCalls).toHaveLength(0);
  });

  it("caps push click quantity so small particle counts do not exceed chosen limit", async () => {
    const { getByTestId } = render(<SparklesCore particleDensity={2} />);

    await waitFor(() => {
      expect(getByTestId("tsparticles-canvas")).toBeInTheDocument();
    });

    const latestCall = particlesPropsCalls[particlesPropsCalls.length - 1];
    expect(latestCall.options?.interactivity?.modes?.push?.quantity).toBe(2);
    expect(latestCall.options?.particles?.number?.limit?.value).toBe(2);
  });

  it("configures particles.paint color for tsParticles v4 instead of ignored v3 particles.color", async () => {
    const { getByTestId } = render(
      <SparklesCore particleColor="#3b82f6" particleDensity={10} />,
    );

    await waitFor(() => {
      expect(getByTestId("tsparticles-canvas")).toBeInTheDocument();
    });

    const latestCall = particlesPropsCalls[particlesPropsCalls.length - 1];
    expect(latestCall.options?.particles?.paint?.color?.value).toBe("#3b82f6");
    expect(latestCall.options?.particles?.paint?.fill?.enable).toBe(true);

    const parsedParticles = new ParticlesOptions(tsParticles.pluginManager);
    parsedParticles.load(
      latestCall.options?.particles as RecursivePartial<IParticlesOptions>,
    );

    expect(Array.isArray(parsedParticles.paint)).toBe(false);
    if (!Array.isArray(parsedParticles.paint)) {
      expect(parsedParticles.paint.color?.value).toBe("#3b82f6");
      expect(parsedParticles.paint.fill?.enable).toBe(true);
    }
  });
});
