"use client";

import { cn } from "@/utils";
import { ChevronDown, ExternalLink } from "lucide-react";
import { CSSProperties, useState } from "react";

interface SetupCardProps {
  name: string;
  tag: string;
  summary?: string;
  specs?: readonly string[];
  collapsibleSpecs?: boolean;
  viewSpecsLabel?: string;
  hideSpecsLabel?: string;
  href?: string;
  openLinkAriaLabel?: string;
  staggerIndex?: number;
}

export const SetupCard = ({
  name,
  tag,
  summary,
  specs = [],
  collapsibleSpecs = false,
  viewSpecsLabel,
  hideSpecsLabel,
  href,
  openLinkAriaLabel,
  staggerIndex = 0,
}: SetupCardProps) => {
  const [specsExpanded, setSpecsExpanded] = useState(false);
  const showSpecsList =
    specs.length > 0 && (!collapsibleSpecs || specsExpanded);
  const cardStyle = { "--stagger-index": staggerIndex } as CSSProperties;

  return (
    <article
      style={cardStyle}
      className="animate-card-enter flex h-full flex-col justify-between gap-3 rounded-lg border border-border/60 bg-background/45 p-4 backdrop-blur-xs transition-colors duration-200 hover:border-blue-500/40 dark:hover:border-blue-400/40"
    >
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-medium tracking-wider text-muted-foreground uppercase">
            {tag}
          </span>
          {href && (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={openLinkAriaLabel ?? name}
              className="inline-flex size-6 items-center justify-center rounded-sm text-muted-foreground transition-colors hover:bg-blue-500/10 hover:text-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
            >
              <ExternalLink aria-hidden="true" className="size-3.5" />
            </a>
          )}
        </div>

        <h4 className="text-base/snug font-semibold text-primary">{name}</h4>

        {summary && (
          <p className="text-sm/relaxed text-muted-foreground">{summary}</p>
        )}
      </div>

      {showSpecsList && (
        <ul className="animate-reveal-down space-y-1 border-t border-border/50 pt-2.5 text-xs/relaxed text-muted-foreground">
          {specs.map((spec) => (
            <li key={spec} className="truncate" title={spec}>
              {spec}
            </li>
          ))}
        </ul>
      )}

      {collapsibleSpecs && specs.length > 0 && (
        <button
          type="button"
          aria-expanded={specsExpanded}
          onClick={() => setSpecsExpanded((prev) => !prev)}
          className="inline-flex w-fit cursor-pointer items-center gap-1 text-xs font-medium text-blue-600 transition-colors hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300"
        >
          <span>{specsExpanded ? hideSpecsLabel : viewSpecsLabel}</span>
          <ChevronDown
            aria-hidden="true"
            className={cn(
              "size-3.5 transition-transform duration-200",
              specsExpanded && "rotate-180",
            )}
          />
        </button>
      )}
    </article>
  );
};
