"use client";

import { cn } from "@/utils";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { CSSProperties } from "react";

interface SetupCardProps {
  name: string;
  summary?: string;
  specs?: readonly string[];
  collapsibleSpecs?: boolean;
  standardizedHeight?: boolean;
  isExpanded?: boolean;
  onToggleExpand?: () => void;
  viewSpecsLabel?: string;
  hideSpecsLabel?: string;
  href?: string;
  openLinkAriaLabel?: string;
  staggerIndex?: number;
}

export const SetupCard = ({
  name,
  summary,
  specs = [],
  collapsibleSpecs = false,
  standardizedHeight = false,
  isExpanded = false,
  onToggleExpand,
  viewSpecsLabel,
  hideSpecsLabel,
  href,
  openLinkAriaLabel,
  staggerIndex = 0,
}: SetupCardProps) => {
  const showSpecsList = specs.length > 0 && (!collapsibleSpecs || isExpanded);
  const cardStyle = { "--stagger-index": staggerIndex } as CSSProperties;

  return (
    <article
      style={cardStyle}
      className={cn(
        "animate-card-enter group flex flex-col gap-1.5 rounded-lg border border-border/45 bg-background/30 p-3.5 transition-colors duration-200 ease-in-out hover:border-blue-500/60 hover:bg-blue-500/10 dark:hover:border-blue-400/60 dark:hover:bg-blue-500/15",
        standardizedHeight ? "sm:min-h-34" : "h-full",
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <h4 className="text-sm/snug font-medium text-primary md:text-base/snug">
          {name}
        </h4>
        {href && (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={openLinkAriaLabel ?? name}
            className="mt-0.5 inline-flex shrink-0 items-center justify-center rounded-sm text-muted-foreground/70 transition-colors group-hover:text-blue-500 hover:text-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 dark:group-hover:text-blue-400 dark:hover:text-blue-400"
          >
            <ArrowUpRight aria-hidden="true" className="size-3.5" />
          </a>
        )}
      </div>

      {summary && (
        <p className="text-xs/relaxed text-muted-foreground md:text-sm/relaxed">
          {summary}
        </p>
      )}

      {showSpecsList && (
        <ul className="animate-reveal-down mt-1 space-y-1.5 border-t border-border/40 pt-2.5 text-xs/relaxed text-muted-foreground">
          {specs.map((spec) => (
            <li key={spec} className="flex items-start gap-2">
              <span
                aria-hidden="true"
                className="mt-1.5 size-1 shrink-0 rounded-full bg-muted-foreground/60"
              />
              <span>{spec}</span>
            </li>
          ))}
        </ul>
      )}

      {collapsibleSpecs && specs.length > 0 && (
        <button
          type="button"
          aria-expanded={isExpanded}
          onClick={onToggleExpand}
          className={cn(
            "inline-flex w-fit cursor-pointer items-center gap-1 rounded-xs pt-1 text-xs font-medium text-blue-600 transition-colors hover:text-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 dark:text-blue-400 dark:hover:text-blue-300",
            standardizedHeight && !isExpanded && "mt-auto",
          )}
        >
          <span>{isExpanded ? hideSpecsLabel : viewSpecsLabel}</span>
          <ChevronDown
            aria-hidden="true"
            className={cn(
              "size-3.5 transition-transform duration-200",
              isExpanded && "rotate-180",
            )}
          />
        </button>
      )}
    </article>
  );
};
