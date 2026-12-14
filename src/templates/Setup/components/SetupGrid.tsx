import { Typography } from "@/components/Typography";
import { cn } from "@/utils";
import { ResolvedSetupGroup, SetupFilterKey } from "../models/setup";
import { SetupCard } from "./SetupCard";
import { SetupCategoryIcon } from "./SetupCategoryIcon";

interface SetupGridProps {
  activeFilter: SetupFilterKey;
  groups: readonly ResolvedSetupGroup[];
  usageLabel: string;
  whyLabel: string;
  emptyStateLabel: string;
}

export const SetupGrid = ({
  activeFilter,
  groups,
  usageLabel,
  whyLabel,
  emptyStateLabel,
}: SetupGridProps) => {
  if (!groups.length) {
    return (
      <Typography.Muted className="py-8 text-center">
        {emptyStateLabel}
      </Typography.Muted>
    );
  }

  return (
    <div className="flex flex-col gap-8">
      {groups.map((group, groupIndex) => {
        const isVisible =
          activeFilter === "all" || activeFilter === group.category;
        const headingId = `setup-category-${group.category}`;

        return (
          <section
            key={group.category}
            id={headingId}
            data-setup-group=""
            data-inactive={isVisible ? "false" : "true"}
            aria-labelledby={`${headingId}-heading`}
            className="flex scroll-mt-24 flex-col gap-4"
          >
            <div
              key={
                isVisible ? `${activeFilter}-${group.category}` : group.category
              }
              className={cn(
                "flex flex-col gap-4",
                isVisible && "animate-filter-enter",
              )}
            >
              <Typography.H3
                id={`${headingId}-heading`}
                className="flex items-center gap-2 text-base font-medium tracking-tight text-primary/90 md:text-lg"
              >
                <SetupCategoryIcon
                  category={group.category}
                  className="size-3.5 text-blue-500/80"
                />
                <span>{group.title}</span>
              </Typography.H3>

              <div className="flex flex-col gap-6">
                {group.subgroups.map((subgroup, subgroupIndex) => {
                  const hasCollapsibleItems = subgroup.items.some((item) =>
                    Boolean(item.specs?.length),
                  );
                  const useTwoColumns =
                    subgroup.items.length === 2 || subgroup.items.length === 4;
                  const headingLevel = subgroup.title ? 5 : 4;

                  return (
                    <div
                      key={subgroup.key ?? subgroupIndex}
                      className="flex flex-col gap-2.5"
                    >
                      {subgroup.title && (
                        <Typography.H4 className="text-xs font-medium tracking-wider text-muted-foreground uppercase md:text-sm">
                          {subgroup.title}
                        </Typography.H4>
                      )}

                      <div
                        className={cn(
                          "grid grid-cols-1 gap-3 sm:grid-cols-2",
                          !useTwoColumns && "lg:grid-cols-3",
                          hasCollapsibleItems && "items-start",
                        )}
                      >
                        {subgroup.items.map((item, itemIndex) => (
                          <SetupCard
                            key={item.id}
                            item={item}
                            usageLabel={usageLabel}
                            whyLabel={whyLabel}
                            headingLevel={headingLevel}
                            standardizedHeight={hasCollapsibleItems}
                            staggerIndex={
                              Math.min(groupIndex, 3) * 2 +
                              subgroupIndex +
                              itemIndex
                            }
                          />
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
};
