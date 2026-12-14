import { SETUP_HARDWARE_SUBGROUPS } from "../constants/setup";
import {
  CategoryCounts,
  CategoryGroup,
  MissingDetailsEntry,
  ResolvedSetupGroup,
  ResolvedSetupItem,
  ResolvedSetupSubgroup,
  SetupCategoryConfig,
  SetupCategoryKey,
  SetupFilterKey,
  SetupItemConfig,
  SetupItemMessage,
  SetupSubgroupKey,
} from "../models/setup";

const VALID_SETUP_FILTERS: readonly SetupFilterKey[] = [
  "hardware",
  "apps",
  "ai",
  "workflow",
  "all",
];

/**
 * Validates the `category` URL parameter, defaulting to `"hardware"` when empty or invalid.
 */
export const parseSetupFilter = (category?: string | null): SetupFilterKey =>
  VALID_SETUP_FILTERS.includes(category as SetupFilterKey)
    ? (category as SetupFilterKey)
    : "hardware";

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

const isString = (value: unknown): value is string =>
  typeof value === "string" && value.length > 0;

/**
 * Safely parses raw translation entries for setup items without relying on `any`.
 */
export const parseSetupItemMessages = (
  rawItems: unknown,
): Record<string, SetupItemMessage> => {
  if (!rawItems || typeof rawItems !== "object") {
    return {};
  }

  const parsed: Record<string, SetupItemMessage> = {};

  for (const [id, entry] of Object.entries(rawItems)) {
    if (!entry || typeof entry !== "object") continue;
    const record = entry as Record<string, unknown>;
    if (!isString(record.name)) continue;

    const specs = Array.isArray(record.specs)
      ? record.specs.filter((spec): spec is string => isString(spec))
      : undefined;

    parsed[id] = {
      name: record.name,
      role: isString(record.role) ? record.role : undefined,
      howIUse: isString(record.howIUse) ? record.howIUse : undefined,
      whyIChose: isString(record.whyIChose) ? record.whyIChose : undefined,
      photoAlt: isString(record.photoAlt) ? record.photoAlt : undefined,
      specs: specs?.length ? specs : undefined,
    };
  }

  return parsed;
};

interface ResolveSetupGroupsOptions {
  items: readonly SetupItemConfig[];
  categories: readonly SetupCategoryConfig[];
  itemMessages: Record<string, SetupItemMessage>;
  getCategoryTitle: (category: SetupCategoryKey) => string;
  getSubgroupTitle: (subgroup: SetupSubgroupKey) => string;
  getSpecsLabel: (count: number) => string;
  getOpenLinkAriaLabel: (name: string) => string;
}

const resolveItem = (
  item: SetupItemConfig,
  message: SetupItemMessage | undefined,
  getSpecsLabel: (count: number) => string,
  getOpenLinkAriaLabel: (name: string) => string,
): ResolvedSetupItem => {
  const name = message?.name ?? item.id;
  const specs = item.hasSpecs === false ? undefined : message?.specs;

  return {
    id: item.id,
    name,
    role: message?.role,
    howIUse: message?.howIUse,
    whyIChose: message?.whyIChose,
    specs,
    specsLabel: specs?.length ? getSpecsLabel(specs.length) : undefined,
    href: item.href,
    photo: item.photo
      ? {
          src: item.photo.src,
          alt: item.photo.alt ?? message?.photoAlt ?? name,
        }
      : undefined,
    openLinkAriaLabel: item.href ? getOpenLinkAriaLabel(name) : undefined,
  };
};

const groupIntoSubgroups = (
  categoryItems: readonly SetupItemConfig[],
  resolveEntry: (item: SetupItemConfig) => ResolvedSetupItem,
  getSubgroupTitle: (subgroup: SetupSubgroupKey) => string,
): ResolvedSetupSubgroup[] => {
  const hasSubgroups = categoryItems.some((item) => item.subgroup);
  if (!hasSubgroups) {
    return [{ items: categoryItems.map(resolveEntry) }];
  }

  const subgroupOrder: SetupSubgroupKey[] = [...SETUP_HARDWARE_SUBGROUPS];
  const subgroups: ResolvedSetupSubgroup[] = [];

  for (const subgroupKey of subgroupOrder) {
    const matching = categoryItems.filter(
      (item) => item.subgroup === subgroupKey,
    );
    if (matching.length > 0) {
      subgroups.push({
        key: subgroupKey,
        title: getSubgroupTitle(subgroupKey),
        items: matching.map(resolveEntry),
      });
    }
  }

  const ungrouped = categoryItems.filter((item) => !item.subgroup);
  if (ungrouped.length > 0) {
    subgroups.push({ items: ungrouped.map(resolveEntry) });
  }

  return subgroups;
};

/**
 * Resolves all configured categories, subgroups, and items for SSR and client rendering.
 */
export const resolveSetupGroups = ({
  items,
  categories,
  itemMessages,
  getCategoryTitle,
  getSubgroupTitle,
  getSpecsLabel,
  getOpenLinkAriaLabel,
}: ResolveSetupGroupsOptions): ResolvedSetupGroup[] => {
  const resolveEntry = (item: SetupItemConfig) =>
    resolveItem(
      item,
      itemMessages[item.id],
      getSpecsLabel,
      getOpenLinkAriaLabel,
    );

  return categories
    .map(({ key }): ResolvedSetupGroup | null => {
      const categoryItems = items.filter((item) => item.category === key);
      if (!categoryItems.length) return null;

      return {
        category: key,
        title: getCategoryTitle(key),
        itemsCount: categoryItems.length,
        subgroups: groupIntoSubgroups(
          categoryItems,
          resolveEntry,
          getSubgroupTitle,
        ),
      };
    })
    .filter((group): group is ResolvedSetupGroup => group !== null);
};

/**
 * Returns every setup item that still has unpopulated personal notes, photos, links, or exact models.
 */
export const getSetupMissingDetails = (
  items: readonly SetupItemConfig[],
): MissingDetailsEntry[] =>
  items
    .filter((item) => item.missingDetails && item.missingDetails.length > 0)
    .map((item) => ({
      id: item.id,
      category: item.category,
      missingDetails: item.missingDetails ?? [],
    }));
