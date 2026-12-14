import Image from "next/image";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { CSSProperties } from "react";
import { cn } from "@/utils";
import { ResolvedSetupItem } from "../models/setup";

interface SetupCardProps {
  item: ResolvedSetupItem;
  usageLabel: string;
  whyLabel: string;
  headingLevel?: 4 | 5;
  standardizedHeight?: boolean;
  staggerIndex?: number;
}

export const SetupCard = ({
  item,
  usageLabel,
  whyLabel,
  headingLevel = 4,
  standardizedHeight = false,
  staggerIndex = 0,
}: SetupCardProps) => {
  const HeadingTag = headingLevel === 5 ? "h5" : "h4";
  const cardStyle = { "--stagger-index": staggerIndex } as CSSProperties;
  const hasSpecs = Boolean(item.specs?.length && item.specsLabel);

  return (
    <article
      style={cardStyle}
      className={cn(
        "animate-card-enter group flex flex-col gap-2 rounded-lg border border-border/45 bg-background/30 p-3.5 transition-colors duration-200 ease-in-out hover:border-blue-500/60 hover:bg-blue-500/10 dark:hover:border-blue-400/60 dark:hover:bg-blue-500/15",
        standardizedHeight ? "sm:min-h-34" : "h-full",
      )}
    >
      {item.photo && (
        <div className="relative aspect-video w-full overflow-hidden rounded-md border border-border/40 bg-background/50">
          <Image
            fill
            src={item.photo.src}
            alt={item.photo.alt}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      )}

      <div className="flex items-start justify-between gap-2">
        <HeadingTag className="text-sm/snug font-medium text-primary md:text-base/snug">
          {item.name}
        </HeadingTag>
        {item.href && (
          <a
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.openLinkAriaLabel ?? item.name}
            className="mt-0.5 inline-flex shrink-0 items-center justify-center rounded-sm text-muted-foreground/70 transition-colors group-hover:text-blue-500 hover:text-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 dark:group-hover:text-blue-400 dark:hover:text-blue-400"
          >
            <ArrowUpRight aria-hidden="true" className="size-3.5" />
          </a>
        )}
      </div>

      <div className="flex flex-col gap-1">
        {item.role && (
          <p className="text-xs/relaxed text-muted-foreground md:text-sm/relaxed">
            {item.role}
          </p>
        )}

        {item.howIUse && (
          <p className="text-xs/relaxed text-muted-foreground md:text-sm/relaxed">
            <span className="font-medium text-primary/80">{usageLabel}: </span>
            {item.howIUse}
          </p>
        )}

        {item.whyIChose && (
          <p className="text-xs/relaxed text-muted-foreground md:text-sm/relaxed">
            <span className="font-medium text-primary/80">{whyLabel}: </span>
            {item.whyIChose}
          </p>
        )}
      </div>

      {hasSpecs && item.specs && (
        <details
          className={cn("group/specs mt-1", standardizedHeight && "mt-auto")}
        >
          <summary className="inline-flex w-fit cursor-pointer list-none items-center gap-1 rounded-xs pt-1 text-xs font-medium text-blue-600 transition-colors hover:text-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 dark:text-blue-400 dark:hover:text-blue-300 [&::-webkit-details-marker]:hidden">
            <span>{item.specsLabel}</span>
            <ChevronDown
              aria-hidden="true"
              className="size-3.5 transition-transform duration-200 group-open/specs:rotate-180"
            />
          </summary>

          <ul className="animate-reveal-down mt-2 space-y-1.5 border-t border-border/40 pt-2.5 text-xs/relaxed text-muted-foreground">
            {item.specs.map((spec) => (
              <li key={spec} className="flex items-start gap-2">
                <span
                  aria-hidden="true"
                  className="mt-1.5 size-1 shrink-0 rounded-full bg-muted-foreground/60"
                />
                <span>{spec}</span>
              </li>
            ))}
          </ul>
        </details>
      )}
    </article>
  );
};
