"use client";

import { useMemo, useState } from "react";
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
  groups: CategoryGroup[];
  counts: CategoryCounts;
}

/**
 * Manages active category filter state (defaulting to `"hardware"`) for the Setup explorer.
 */
export const useSetupFilter = (
  items: readonly SetupItemConfig[] = SETUP_ITEMS,
  categories: readonly SetupCategoryConfig[] = SETUP_CATEGORIES,
): UseSetupFilterResult => {
  const [activeFilter, setActiveFilter] = useState<SetupFilterKey>("hardware");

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
    groups,
    counts,
  };
};
