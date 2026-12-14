import { Link } from "@/components/Link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/utils";
import { SetupCategoryConfig, SetupFilterKey } from "../models/setup";
import { SetupCategoryIcon } from "./SetupCategoryIcon";

interface SetupFilterBarProps {
  categories: readonly SetupCategoryConfig[];
  activeFilter: SetupFilterKey;
  ariaLabel: string;
  getFilterLabel: (filter: SetupFilterKey) => string;
}

export const SetupFilterBar = ({
  categories,
  activeFilter,
  ariaLabel,
  getFilterLabel,
}: SetupFilterBarProps) => {
  const filterKeys: SetupFilterKey[] = [
    ...categories.map(({ key }) => key),
    "all",
  ];

  return (
    <nav
      data-setup-filter-bar=""
      aria-label={ariaLabel}
      className="flex flex-wrap items-center gap-2.5"
    >
      {filterKeys.map((filterKey) => {
        const isActive = activeFilter === filterKey;

        return (
          <Link
            key={filterKey}
            href={`/setup?category=${filterKey}`}
            scroll={false}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              buttonVariants({ variant: "interactive", size: "sm" }),
              isActive &&
                "border-blue-500/60 bg-blue-500/10 text-blue-500 dark:border-blue-400/60 dark:bg-blue-500/15 dark:text-blue-400",
            )}
          >
            <SetupCategoryIcon category={filterKey} className="size-3.5" />
            <span>{getFilterLabel(filterKey)}</span>
          </Link>
        );
      })}
    </nav>
  );
};
