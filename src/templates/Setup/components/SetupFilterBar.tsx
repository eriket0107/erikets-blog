import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/utils";
import { SetupCategoryConfig, SetupFilterKey } from "../models/setup";
import { SetupCategoryIcon } from "./SetupCategoryIcon";

interface SetupFilterBarProps {
  categories: readonly SetupCategoryConfig[];
  activeFilter: SetupFilterKey;
  ariaLabel: string;
  getFilterLabel: (filter: SetupFilterKey) => string;
  onSelectFilter: (filter: SetupFilterKey) => void;
}

export const SetupFilterBar = ({
  categories,
  activeFilter,
  ariaLabel,
  getFilterLabel,
  onSelectFilter,
}: SetupFilterBarProps) => {
  const filterKeys: SetupFilterKey[] = [
    ...categories.map(({ key }) => key),
    "all",
  ];

  return (
    <>
      <div
        data-setup-filter-bar=""
        role="group"
        aria-label={ariaLabel}
        className="flex flex-wrap items-center gap-2.5"
      >
        {filterKeys.map((filterKey) => {
          const isActive = activeFilter === filterKey;

          return (
            <Button
              key={filterKey}
              type="button"
              variant="interactive"
              size="sm"
              aria-pressed={isActive}
              onClick={() => onSelectFilter(filterKey)}
              className={cn(
                isActive &&
                  "border-blue-500/60 bg-blue-500/10 text-blue-500 dark:border-blue-400/60 dark:bg-blue-500/15 dark:text-blue-400",
              )}
            >
              <SetupCategoryIcon category={filterKey} className="size-3.5" />
              <span>{getFilterLabel(filterKey)}</span>
            </Button>
          );
        })}
      </div>

      <nav
        data-setup-nojs-nav=""
        aria-label={ariaLabel}
        className="flex flex-wrap items-center gap-2.5"
      >
        {categories.map(({ key }) => (
          <a
            key={key}
            href={`#setup-category-${key}`}
            className={cn(
              buttonVariants({ variant: "interactive", size: "sm" }),
            )}
          >
            <SetupCategoryIcon category={key} className="size-3.5" />
            <span>{getFilterLabel(key)}</span>
          </a>
        ))}
      </nav>
    </>
  );
};
