"use client";

import { useCallback, useMemo, useState } from "react";
import { SETUP_CATEGORIES, SETUP_ITEMS } from "../constants/setup";
import {
  CategoryCounts,
  CategoryGroup,
  SetupCategoryConfig,
  SetupFilterKey,
  SetupItemConfig,
} from "../models/setup";
import {
  getCategoryCounts,
  groupSetupItemsByCategory,
} from "../utils/setupFilters";

interface UseSetupFilterResult {
  activeFilter: SetupFilterKey;
  setActiveFilter: (filter: SetupFilterKey) => void;
  expandedItemIds: readonly string[];
  toggleExpandedItem: (itemId: string) => void;
  groups: CategoryGroup[];
  counts: CategoryCounts;
}

/**
 * Manages category filter (defaulting to `"hardware"`) and expanded detail cards for the Setup explorer.
 */
export const useSetupFilter = (
  items: readonly SetupItemConfig[] = SETUP_ITEMS,
  categories: readonly SetupCategoryConfig[] = SETUP_CATEGORIES,
): UseSetupFilterResult => {
  const [activeFilter, setActiveFilterState] =
    useState<SetupFilterKey>("hardware");
  const [expandedItemIds, setExpandedItemIds] = useState<string[]>([]);

  const setActiveFilter = useCallback((filter: SetupFilterKey) => {
    setActiveFilterState(filter);
    setExpandedItemIds([]);
  }, []);

  const toggleExpandedItem = useCallback((itemId: string) => {
    setExpandedItemIds((prev) =>
      prev.includes(itemId)
        ? prev.filter((id) => id !== itemId)
        : [...prev, itemId],
    );
  }, []);

  const counts = useMemo(
    () => getCategoryCounts(items, categories),
    [items, categories],
  );

  const groups = useMemo(
    () => groupSetupItemsByCategory(items, categories, activeFilter),
    [items, categories, activeFilter],
  );

  return {
    activeFilter,
    setActiveFilter,
    expandedItemIds,
    toggleExpandedItem,
    groups,
    counts,
  };
};
