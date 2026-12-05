'use client'

import { useSparkles } from "@/hooks/useSparkles"
import { SparklesCore } from "../ui/sparkles"
import { Activity, useEffect, useRef, useState } from "react"
import { ZapIcon, ZapOffIcon } from "lucide-react"
import { cn } from "@/utils"
import {
  MAX_PARTICLES_DESKTOP,
  MAX_PARTICLES_MOBILE,
  MIN_PARTICLES,
  MOBILE_BREAKPOINT_QUERY,
  clampParticleCount,
} from "@/constants/sparkles"

import { Button } from "../ui/button"
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip"

const useIsMobile = () => {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    if (typeof window === "undefined") return

    if (typeof window.matchMedia !== "function") {
      const handleResize = () => setIsMobile(window.innerWidth < 768)
      handleResize()
      window.addEventListener("resize", handleResize)
      return () => window.removeEventListener("resize", handleResize)
    }

    const mediaQuery = window.matchMedia(MOBILE_BREAKPOINT_QUERY)
    const updateMatch = () => setIsMobile(mediaQuery.matches)
    updateMatch()

    mediaQuery.addEventListener("change", updateMatch)
    return () => mediaQuery.removeEventListener("change", updateMatch)
  }, [])

  return isMobile
}

const useIsDarkTheme = () => {
  const [isDark, setIsDark] = useState(true)

  useEffect(() => {
    if (typeof document === "undefined") return

    const root = document.documentElement
    const updateTheme = () => setIsDark(root.classList.contains("dark"))
    updateTheme()

    const observer = new MutationObserver(updateTheme)
    observer.observe(root, { attributes: true, attributeFilter: ["class"] })
    return () => observer.disconnect()
  }, [])

  return isDark
}

const ParticleDensityBar = ({
  value,
  max,
  setValue,
}: {
  value: number;
  max: number;
  setValue: (v: number) => void;
}) => (
  <div className="z-50 bg-white dark:bg-neutral-900 rounded shadow-lg px-4 py-2 flex items-center gap-2 border border-neutral-200 dark:border-neutral-800" style={{ minWidth: 100 }}>
    <span className="text-xs text-neutral-500">Density</span>
    <input
      type="range"
      aria-label="Particle density"
      min={MIN_PARTICLES}
      max={max}
      value={value}
      onChange={e => setValue(clampParticleCount(Number(e.target.value), max))}
      className="mx-2 accent-blue-500"
      style={{ width: 120 }}
    />
    <span className="text-xs tabular-nums text-neutral-500 min-w-[2ch] text-right">
      {value}
    </span>
  </div>
)

export const ToggleSparkles = () => {
  const { isSparklesEnabled, toggleSparkles, particleDensity, setParticleDensity } = useSparkles()
  const isMobile = useIsMobile()
  const maxParticles = isMobile ? MAX_PARTICLES_MOBILE : MAX_PARTICLES_DESKTOP
  const effectiveDensity = clampParticleCount(particleDensity, maxParticles)
  const [hovered, setHovered] = useState(false)
  const hoverTimeout = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    return () => {
      if (hoverTimeout.current) clearTimeout(hoverTimeout.current)
    }
  }, [])

  const handleMouseEnter = () => {
    hoverTimeout.current = setTimeout(() => setHovered(true), 2000)
  }
  const handleMouseLeave = () => {
    if (hoverTimeout.current) clearTimeout(hoverTimeout.current)
    setHovered(false)
  }

  return (
    <div
      className="relative inline-block"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <Tooltip>
        <TooltipContent className="z-100">
          Sparks
        </TooltipContent>
        <TooltipTrigger asChild>
          <Button
            variant="ghost"
            onClick={toggleSparkles}
            aria-label={isSparklesEnabled ? 'Disable sparkles' : 'Enable sparkles'}
            title={isSparklesEnabled ? 'Disable sparkles' : 'Enable sparkles'}
            className="p-0! hover:bg-transparent! cursor-pointer"
          >
            <ZapIcon color="#3b82f6" fill="#3b82f6" className={cn(!isSparklesEnabled && "hidden")} />
            <ZapOffIcon color="#3b82f6" fill="#3b82f6" className={cn(isSparklesEnabled && "hidden")} />
          </Button>
        </TooltipTrigger>
      </Tooltip>
      <Activity mode={hovered ? 'visible' : 'hidden'}>
        <div className="absolute right-0 -top-10 mt-2">
          <ParticleDensityBar
            value={effectiveDensity}
            max={maxParticles}
            setValue={setParticleDensity}
          />
        </div>
      </Activity>
    </div>
  )
}

export const Sparkles = () => {
  const { isSparklesEnabled, particleDensity } = useSparkles()
  const isMobile = useIsMobile()
  const isDark = useIsDarkTheme()
  const maxParticles = isMobile ? MAX_PARTICLES_MOBILE : MAX_PARTICLES_DESKTOP
  const effectiveDensity = clampParticleCount(particleDensity, maxParticles)

  return (
    <Activity mode={isSparklesEnabled ? 'visible' : 'hidden'}>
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
          className="w-full h-full"
          particleColor={isDark ? "#FFFFFF" : "#3b82f6"}
        />
      </div>
    </Activity>
  )
}
