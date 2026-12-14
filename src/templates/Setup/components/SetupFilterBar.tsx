import { Button } from "@/components/ui/button";
import { cn } from "@/utils";
import {
  CategoryCounts,
  SetupCategoryConfig,
  SetupFilterKey,
} from "../models/setup";
import { SetupCategoryIcon } from "./SetupCategoryIcon";

interface SetupFilterBarProps {
  categories: readonly SetupCategoryConfig[];
  activeFilter: SetupFilterKey;
  counts: CategoryCounts;
  ariaLabel: string;
  getFilterLabel: (filter: SetupFilterKey) => string;
  onSelectFilter: (filter: SetupFilterKey) => void;
}

export const SetupFilterBar = ({
  categories,
  activeFilter,
  counts,
  ariaLabel,
  getFilterLabel,
  onSelectFilter,
}: SetupFilterBarProps) => {
  const filterKeys: SetupFilterKey[] = [
    "all",
    ...categories.map(({ key }) => key),
  ];

  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className="flex flex-wrap items-center gap-2"
    >
      {filterKeys.map((filterKey) => {
        const isActive = activeFilter === filterKey;

        return (
          <Button
            key={filterKey}
            type="button"
            variant="ghost"
            size="sm"
            aria-pressed={isActive}
            onClick={() => onSelectFilter(filterKey)}
            className={cn(
              "h-auto cursor-pointer gap-1.5 rounded-full border border-border/60 bg-background/40 px-3 py-1.5 text-xs font-medium text-muted-foreground transition-all duration-200 ease-out hover:border-blue-500/40 hover:bg-blue-500/5 hover:text-primary active:scale-97 md:text-sm",
              isActive &&
                "border-blue-500/60 bg-blue-500/10 text-blue-600 shadow-xs hover:bg-blue-500/15 hover:text-blue-600 dark:border-blue-400/60 dark:bg-blue-500/15 dark:text-blue-300 dark:hover:text-blue-300",
            )}
          >
            <SetupCategoryIcon category={filterKey} className="size-3.5" />
            <span>{getFilterLabel(filterKey)}</span>
            <span className="text-[11px] opacity-65">{counts[filterKey]}</span>
          </Button>
        );
      })}
    </div>
  );
};
