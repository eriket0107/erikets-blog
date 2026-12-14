"use client";

import { useTranslations } from "next-intl";
import { useCallback } from "react";
import { SETUP_CATEGORIES } from "../constants/setup";
import { useSetupFilter } from "../hooks/useSetupFilter";
import { SetupCategoryKey, SetupFilterKey } from "../models/setup";
import { SetupFilterBar } from "./SetupFilterBar";
import { ResolvedSetupItemContent, SetupGrid } from "./SetupGrid";

export const SetupExplorer = () => {
  const t = useTranslations("SetupPage");
  const {
    activeFilter,
    setActiveFilter,
    expandedItemIds,
    toggleExpandedItem,
    groups,
  } = useSetupFilter();

  const getFilterLabel = useCallback(
    (filter: SetupFilterKey) => t(`filters.${filter}`),
    [t],
  );

  const getCategoryTitle = useCallback(
    (category: SetupCategoryKey) => t(`categories.${category}.title`),
    [t],
  );

  const getItemContent = useCallback(
    ({
      id,
      specCount = 0,
    }: {
      id: string;
      specCount?: number;
    }): ResolvedSetupItemContent => {
      const name = t(`items.${id}.name`);
      const specs = Array.from({ length: specCount }, (_, index) =>
        t(`items.${id}.spec${index + 1}`),
      );

      return {
        name,
        summary: t(`items.${id}.summary`),
        specs,
        viewSpecsLabel:
          specCount > 0 ? t("view_specs", { count: specCount }) : undefined,
        hideSpecsLabel: specCount > 0 ? t("hide_specs") : undefined,
        openLinkAriaLabel: t("open_link_aria", { name }),
      };
    },
    [t],
  );

  return (
    <div className="flex w-full flex-col gap-6">
      <SetupFilterBar
        categories={SETUP_CATEGORIES}
        activeFilter={activeFilter}
        ariaLabel={t("filter_aria_label")}
        getFilterLabel={getFilterLabel}
        onSelectFilter={setActiveFilter}
      />

      <SetupGrid
        activeFilter={activeFilter}
        groups={groups}
        expandedItemIds={expandedItemIds}
        onToggleExpand={toggleExpandedItem}
        emptyStateLabel={t("empty_state")}
        getCategoryTitle={getCategoryTitle}
        getItemContent={getItemContent}
      />
    </div>
  );
};
