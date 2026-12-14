import { SETUP_CATEGORIES } from "../constants/setup";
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
  activeFilter?: SetupFilterKey;
}

export const SetupExplorer = ({
  groups,
  labels,
  activeFilter = "hardware",
}: SetupExplorerProps) => {
  const getFilterLabel = (filter: SetupFilterKey) =>
    filter === "all" ? labels.allFilterLabel : labels.filterLabels[filter];

  return (
    <div className="flex w-full flex-col gap-6">
      <SetupFilterBar
        categories={SETUP_CATEGORIES}
        activeFilter={activeFilter}
        ariaLabel={labels.filterAriaLabel}
        getFilterLabel={getFilterLabel}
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
