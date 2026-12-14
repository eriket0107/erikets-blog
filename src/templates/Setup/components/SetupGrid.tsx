import { cn } from "@/utils";
import { Typography } from "@/components/Typography";
import {
  CategoryGroup,
  SetupCategoryKey,
  SetupFilterKey,
} from "../models/setup";
import { SetupCard } from "./SetupCard";
import { SetupCategoryIcon } from "./SetupCategoryIcon";

export interface ResolvedSetupItemContent {
  name: string;
  summary?: string;
  specs: string[];
  viewSpecsLabel?: string;
  hideSpecsLabel?: string;
  openLinkAriaLabel: string;
}

interface SetupGridProps {
  activeFilter: SetupFilterKey;
  groups: readonly CategoryGroup[];
  expandedItemIds: readonly string[];
  onToggleExpand: (itemId: string) => void;
  emptyStateLabel: string;
  getCategoryTitle: (category: SetupCategoryKey) => string;
  getItemContent: (options: {
    id: string;
    specCount?: number;
  }) => ResolvedSetupItemContent;
}

export const SetupGrid = ({
  activeFilter,
  groups,
  expandedItemIds,
  onToggleExpand,
  emptyStateLabel,
  getCategoryTitle,
  getItemContent,
}: SetupGridProps) => {
  if (!groups.length) {
    return (
      <Typography.Muted className="py-8 text-center">
        {emptyStateLabel}
      </Typography.Muted>
    );
  }

  return (
    <div
      key={activeFilter}
      className="animate-filter-enter flex flex-col gap-8"
    >
      {groups.map(({ category, items }, groupIndex) => {
        const title = getCategoryTitle(category);
        const headingId = `setup-category-${category}`;
        const hasCollapsibleItems = items.some((item) => item.collapsibleSpecs);
        const useTwoColumns = items.length === 2 || items.length === 4;

        return (
          <section
            key={category}
            aria-labelledby={headingId}
            className="flex flex-col gap-3"
          >
            <Typography.H3
              id={headingId}
              className="flex items-center gap-2 text-base font-medium tracking-tight text-primary/90 md:text-lg"
            >
              <SetupCategoryIcon
                category={category}
                className="size-3.5 text-blue-500/80"
              />
              <span>{title}</span>
            </Typography.H3>

            <div
              className={cn(
                "grid grid-cols-1 gap-3 sm:grid-cols-2",
                !useTwoColumns && "lg:grid-cols-3",
                hasCollapsibleItems && "items-start",
              )}
            >
              {items.map((item, itemIndex) => {
                const content = getItemContent({
                  id: item.id,
                  specCount: item.specCount,
                });
                const cardIndex = Math.min(groupIndex, 3) * 2 + itemIndex;

                return (
                  <SetupCard
                    key={item.id}
                    name={content.name}
                    summary={content.summary}
                    specs={content.specs}
                    collapsibleSpecs={item.collapsibleSpecs}
                    standardizedHeight={hasCollapsibleItems}
                    isExpanded={expandedItemIds.includes(item.id)}
                    onToggleExpand={() => onToggleExpand(item.id)}
                    viewSpecsLabel={content.viewSpecsLabel}
                    hideSpecsLabel={content.hideSpecsLabel}
                    href={item.href}
                    openLinkAriaLabel={content.openLinkAriaLabel}
                    staggerIndex={cardIndex}
                  />
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
};
