"use client";

import { Activity } from "react";
import { ZapIcon, ZapOffIcon } from "lucide-react";
import { cn } from "@/utils";
import { MIN_PARTICLES } from "@/constants/sparkles";
import { SparklesCore } from "../ui/sparkles";
import { Button } from "../ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip";
import { useSparklesOverlay, useToggleSparkles } from "./useSparklesControls";

const ParticleDensityBar = ({
  value,
  max,
  onChange,
}: {
  value: number;
  max: number;
  onChange: (value: number) => void;
}) => (
  <div
    className="z-50 flex items-center gap-2 rounded border border-neutral-200 bg-white px-4 py-2 shadow-lg dark:border-neutral-800 dark:bg-neutral-900"
    style={{ minWidth: 100 }}
  >
    <span className="text-xs text-neutral-500">Density</span>
    <input
      type="range"
      aria-label="Particle density"
      min={MIN_PARTICLES}
      max={max}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      className="mx-2 accent-blue-500"
      style={{ width: 120 }}
    />
    <span className="min-w-[2ch] text-right text-xs text-neutral-500 tabular-nums">
      {value}
    </span>
  </div>
);

export const ToggleSparkles = () => {
  const {
    isSparklesEnabled,
    toggleSparkles,
    maxParticles,
    effectiveDensity,
    hovered,
    handleMouseEnter,
    handleMouseLeave,
    handleDensityChange,
  } = useToggleSparkles();

  return (
    <div
      className="relative inline-block"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <Tooltip>
        <TooltipContent className="z-100">Sparks</TooltipContent>
        <TooltipTrigger asChild>
          <Button
            variant="ghost"
            onClick={toggleSparkles}
            aria-label={
              isSparklesEnabled ? "Disable sparkles" : "Enable sparkles"
            }
            title={isSparklesEnabled ? "Disable sparkles" : "Enable sparkles"}
            className="cursor-pointer p-0! hover:bg-transparent!"
          >
            <ZapIcon
              color="#3b82f6"
              fill="#3b82f6"
              className={cn(!isSparklesEnabled && "hidden")}
            />
            <ZapOffIcon
              color="#3b82f6"
              fill="#3b82f6"
              className={cn(isSparklesEnabled && "hidden")}
            />
          </Button>
        </TooltipTrigger>
      </Tooltip>
      <Activity mode={hovered ? "visible" : "hidden"}>
        <div className="absolute -top-10 right-0 mt-2">
          <ParticleDensityBar
            value={effectiveDensity}
            max={maxParticles}
            onChange={handleDensityChange}
          />
        </div>
      </Activity>
    </div>
  );
};

export const Sparkles = () => {
  const { isSparklesEnabled, maxParticles, effectiveDensity, particleColor } =
    useSparklesOverlay();

  return (
    <Activity mode={isSparklesEnabled ? "visible" : "hidden"}>
      <div
        data-testid="sparkles-overlay"
        className="pointer-events-none fixed inset-0 z-0 h-dvh w-full"
      >
        <SparklesCore
          id="tsparticlesfullpage"
          background="transparent"
          minSize={0.6}
          maxSize={1.4}
          particleDensity={effectiveDensity}
          maxParticles={maxParticles}
          className="h-full w-full"
          particleColor={particleColor}
        />
      </div>
    </Activity>
  );
};
