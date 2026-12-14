"use client";

import { useCallback } from "react";
import { SETUP_CATEGORIES } from "../constants/setup";
import { useSetupFilter } from "../hooks/useSetupFilter";
import {
  ResolvedSetupGroup,
  SetupFilterKey,
  SetupLabels,
} from "../models/setup";
import { SetupFilterBar } from "./SetupFilterBar";
import { SetupGrid } from "./SetupGrid";

interface SetupExplorerProps {
  groups: readonly ResolvedSetupGroup[];
  labels: SetupLabels;
}

export const SetupExplorer = ({ groups, labels }: SetupExplorerProps) => {
  const { activeFilter, setActiveFilter } = useSetupFilter();

  const getFilterLabel = useCallback(
    (filter: SetupFilterKey) =>
      filter === "all" ? labels.allFilterLabel : labels.filterLabels[filter],
    [labels],
  );

  return (
    <div className="flex w-full flex-col gap-6">
      <SetupFilterBar
        categories={SETUP_CATEGORIES}
        activeFilter={activeFilter}
        ariaLabel={labels.filterAriaLabel}
        getFilterLabel={getFilterLabel}
        onSelectFilter={setActiveFilter}
      />

      <SetupGrid
        activeFilter={activeFilter}
        groups={groups}
        usageLabel={labels.usageLabel}
        whyLabel={labels.whyLabel}
        emptyStateLabel={labels.emptyStateLabel}
      />
    </div>
  );
};
