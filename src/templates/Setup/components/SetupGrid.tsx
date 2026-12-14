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
  tag: string;
  summary?: string;
  specs: string[];
  viewSpecsLabel?: string;
  hideSpecsLabel?: string;
  openLinkAriaLabel: string;
}

interface SetupGridProps {
  activeFilter: SetupFilterKey;
  groups: readonly CategoryGroup[];
  emptyStateLabel: string;
  getCategoryTitle: (category: SetupCategoryKey) => string;
  getItemContent: (options: {
    id: string;
    specCount?: number;
    hasSummary?: boolean;
  }) => ResolvedSetupItemContent;
}

export const SetupGrid = ({
  activeFilter,
  groups,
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

  let runningIndex = 0;

  return (
    <div
      key={activeFilter}
      className="animate-filter-enter flex flex-col gap-8"
    >
      {groups.map(({ category, items }) => {
        const title = getCategoryTitle(category);
        const headingId = `setup-category-${category}`;

        return (
          <section
            key={category}
            aria-labelledby={headingId}
            className="flex flex-col gap-3"
          >
            <Typography.H3
              id={headingId}
              className="flex items-center gap-2 text-lg font-medium text-primary md:text-xl"
            >
              <SetupCategoryIcon
                category={category}
                className="size-4 text-blue-500"
              />
              <span>{title}</span>
            </Typography.H3>

            <div
              className={
                items.length === 2
                  ? "grid grid-cols-1 gap-3 sm:grid-cols-2"
                  : "grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"
              }
            >
              {items.map((item) => {
                const content = getItemContent({
                  id: item.id,
                  specCount: item.specCount,
                  hasSummary: item.hasSummary,
                });
                const cardIndex = runningIndex++;

                return (
                  <SetupCard
                    key={item.id}
                    name={content.name}
                    tag={content.tag}
                    summary={content.summary}
                    specs={content.specs}
                    collapsibleSpecs={item.collapsibleSpecs}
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
