export type SetupCategoryKey = "hardware" | "workflow" | "ai" | "apps";

export type SetupFilterKey = "all" | SetupCategoryKey;

export interface SetupCategoryConfig {
  key: SetupCategoryKey;
}

export interface SetupItemConfig {
  id: string;
  category: SetupCategoryKey;
  href?: string;
  specCount?: number;
  hasSummary?: boolean;
  collapsibleSpecs?: boolean;
}

export interface CategoryGroup {
  category: SetupCategoryKey;
  items: readonly SetupItemConfig[];
}

export type CategoryCounts = Record<SetupFilterKey, number>;
