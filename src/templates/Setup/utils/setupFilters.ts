import {
  CategoryCounts,
  CategoryGroup,
  SetupCategoryConfig,
  SetupCategoryKey,
  SetupFilterKey,
  SetupItemConfig,
} from "../models/setup";

/**
 * Filters setup items by the active split key, returning all items for `"all"`.
 */
export const filterSetupItems = (
  items: readonly SetupItemConfig[],
  activeFilter: SetupFilterKey,
): SetupItemConfig[] => {
  if (activeFilter === "all") {
    return [...items];
  }

  return items.filter((item) => item.category === activeFilter);
};

/**
 * Groups visible setup items into ordered category sections, omitting empty splits.
 */
export const groupSetupItemsByCategory = (
  items: readonly SetupItemConfig[],
  categories: readonly SetupCategoryConfig[],
  activeFilter: SetupFilterKey,
): CategoryGroup[] => {
  const visibleItems = filterSetupItems(items, activeFilter);

  return categories
    .map(({ key }) => ({
      category: key,
      items: visibleItems.filter((item) => item.category === key),
    }))
    .filter((group) => group.items.length > 0);
};

/**
 * Computes item counts for `"all"` and every configured category in one pass.
 */
export const getCategoryCounts = (
  items: readonly SetupItemConfig[],
  categories: readonly SetupCategoryConfig[],
): CategoryCounts => {
  const counts = categories.reduce<Record<SetupCategoryKey, number>>(
    (acc, { key }) => {
      acc[key] = 0;
      return acc;
    },
    { hardware: 0, workflow: 0, ai: 0, apps: 0 },
  );

  for (const item of items) {
    counts[item.category] = (counts[item.category] ?? 0) + 1;
  }

  return {
    all: items.length,
    ...counts,
  };
};
