import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, fireEvent, act } from "@testing-library/react";
import { ToggleSparkles, Sparkles } from ".";
import { SPARKLES_COLORS, SPARKLES_COLOR_VAR } from "@/constants/sparkles";

const mockToggleSparkles = vi.fn();
const mockSetParticleDensity = vi.fn();
const sparklesCoreCalls: Array<Record<string, unknown>> = [];

let isSparklesEnabled = false;
let particleDensity = 50;
let isMobileViewport = false;

vi.mock("../../hooks/useSparkles", () => ({
  useSparkles: () => ({
    isSparklesEnabled,
    toggleSparkles: mockToggleSparkles,
    particleDensity,
    setParticleDensity: mockSetParticleDensity,
  }),
}));

vi.mock("../ui/sparkles", () => ({
  SparklesCore: (props: Record<string, unknown>) => {
    sparklesCoreCalls.push(props);
    return (
      <div
        data-testid="sparkles-core"
        data-id={String(props.id)}
        data-density={String(props.particleDensity)}
        data-max={String(props.maxParticles)}
        data-color={String(props.particleColor)}
      />
    );
  },
}));

const setupMatchMedia = (matches: boolean) => {
  isMobileViewport = matches;
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    configurable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches: isMobileViewport,
      media: query,
      onchange: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });
};

describe("ToggleSparkles", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.useFakeTimers();
    isSparklesEnabled = false;
    particleDensity = 50;
    setupMatchMedia(false);
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("should render toggle button", () => {
    const { container } = render(<ToggleSparkles />);
    const button = container.querySelector("button");
    expect(button).toBeInTheDocument();
  });

  it("should call toggleSparkles when button is clicked", () => {
    const { container } = render(<ToggleSparkles />);
    const button = container.querySelector("button");

    if (button) {
      fireEvent.click(button);
      expect(mockToggleSparkles).toHaveBeenCalledTimes(1);
    }
  });

  it("should show ZapOffIcon when sparkles are disabled", () => {
    isSparklesEnabled = false;
    const { container } = render(<ToggleSparkles />);
    const zapOff = container.querySelector("svg");
    expect(zapOff).toBeInTheDocument();
  });

  it("should show ZapIcon when sparkles are enabled", () => {
    isSparklesEnabled = true;
    const { container } = render(<ToggleSparkles />);
    const zapIcon = container.querySelector("svg");
    expect(zapIcon).toBeInTheDocument();
  });

  it("should have correct aria-label when disabled", () => {
    isSparklesEnabled = false;
    const { container } = render(<ToggleSparkles />);
    const button = container.querySelector("button");
    expect(button).toHaveAttribute("aria-label", "Enable sparkles");
  });

  it("should have correct aria-label when enabled", () => {
    isSparklesEnabled = true;
    const { container } = render(<ToggleSparkles />);
    const button = container.querySelector("button");
    expect(button).toHaveAttribute("aria-label", "Disable sparkles");
  });

  it("should clamp density slider between 0 and 100 on desktop", () => {
    const { container, getByLabelText } = render(<ToggleSparkles />);
    fireEvent.mouseEnter(container.firstChild as Element);
    act(() => {
      vi.advanceTimersByTime(2000);
    });

    const slider = getByLabelText("Particle density") as HTMLInputElement;
    expect(slider).toHaveAttribute("min", "0");
    expect(slider).toHaveAttribute("max", "100");

    fireEvent.change(slider, { target: { value: "0" } });
    expect(mockSetParticleDensity).toHaveBeenCalledWith(0);

    fireEvent.change(slider, { target: { value: "100" } });
    expect(mockSetParticleDensity).toHaveBeenCalledWith(100);
  });

  it("should limit density slider max to 50 on mobile", () => {
    particleDensity = 80;
    setupMatchMedia(true);
    const { container, getByLabelText } = render(<ToggleSparkles />);
    fireEvent.mouseEnter(container.firstChild as Element);
    act(() => {
      vi.advanceTimersByTime(2000);
    });

    const slider = getByLabelText("Particle density") as HTMLInputElement;
    expect(slider).toHaveAttribute("min", "0");
    expect(slider).toHaveAttribute("max", "50");
    expect(slider.value).toBe("50");
  });
});

describe("Sparkles", () => {
  beforeEach(() => {
    sparklesCoreCalls.length = 0;
    isSparklesEnabled = false;
    particleDensity = 50;
    document.documentElement.classList.remove("light", "dark");
    document.documentElement.classList.add("dark");
    document.documentElement.style.removeProperty(SPARKLES_COLOR_VAR);
    setupMatchMedia(false);
  });

  it("should render a single SparklesCore instance for the active theme", () => {
    isSparklesEnabled = true;
    const { getAllByTestId, getByTestId } = render(<Sparkles />);
    const cores = getAllByTestId("sparkles-core");
    expect(cores).toHaveLength(1);
    expect(cores[0]).toHaveAttribute("data-color", SPARKLES_COLORS.dark);

    const overlay = getByTestId("sparkles-overlay");
    expect(overlay).toHaveClass(
      "fixed",
      "inset-0",
      "h-dvh",
      "w-full",
      "pointer-events-none",
    );
  });

  it("should use light theme color when dark class is absent", () => {
    document.documentElement.classList.remove("dark");
    document.documentElement.classList.add("light");
    isSparklesEnabled = true;
    const { getByTestId } = render(<Sparkles />);
    expect(getByTestId("sparkles-core")).toHaveAttribute(
      "data-color",
      SPARKLES_COLORS.light,
    );
  });

  it("should prefer --sparkles-color CSS variable when defined", () => {
    document.documentElement.style.setProperty(SPARKLES_COLOR_VAR, "#60a5fa");
    isSparklesEnabled = true;
    const { getByTestId } = render(<Sparkles />);
    expect(getByTestId("sparkles-core")).toHaveAttribute(
      "data-color",
      "#60a5fa",
    );
  });

  it("should cap particle density at 100 on desktop and allow 0", () => {
    isSparklesEnabled = true;
    particleDensity = 150;
    const { getByTestId, rerender } = render(<Sparkles />);
    expect(getByTestId("sparkles-core")).toHaveAttribute("data-density", "100");
    expect(getByTestId("sparkles-core")).toHaveAttribute("data-max", "100");

    particleDensity = 0;
    rerender(<Sparkles />);
    expect(getByTestId("sparkles-core")).toHaveAttribute("data-density", "0");
  });

  it("should cap particle density at 50 on mobile and allow 0", () => {
    setupMatchMedia(true);
    isSparklesEnabled = true;
    particleDensity = 80;
    const { getByTestId, rerender } = render(<Sparkles />);
    expect(getByTestId("sparkles-core")).toHaveAttribute("data-density", "50");
    expect(getByTestId("sparkles-core")).toHaveAttribute("data-max", "50");

    particleDensity = 0;
    rerender(<Sparkles />);
    expect(getByTestId("sparkles-core")).toHaveAttribute("data-density", "0");
  });
});
