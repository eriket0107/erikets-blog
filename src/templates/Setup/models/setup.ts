import type { StaticImageData } from "next/image";

export type SetupCategoryKey = "hardware" | "workflow" | "ai" | "apps";

export type SetupFilterKey = "all" | SetupCategoryKey;

export type SetupSubgroupKey = "workstations" | "peripherals" | "audio_mobile";

export type SetupMissingField =
  "howIUse" | "whyIChose" | "photo" | "href" | "modelDetails";

export interface SetupItemPhoto {
  src: StaticImageData | string;
  alt?: string;
}

export interface SetupCategoryConfig {
  key: SetupCategoryKey;
}

export interface SetupItemConfig {
  id: string;
  category: SetupCategoryKey;
  subgroup?: SetupSubgroupKey;
  href?: string;
  photo?: SetupItemPhoto;
  hasSpecs?: boolean;
  missingDetails?: readonly SetupMissingField[];
}

export interface SetupItemMessage {
  name: string;
  role?: string;
  howIUse?: string;
  whyIChose?: string;
  photoAlt?: string;
  specs?: readonly string[];
}

export interface CategoryGroup {
  category: SetupCategoryKey;
  items: readonly SetupItemConfig[];
}

export type CategoryCounts = Record<SetupFilterKey, number>;

export interface ResolvedSetupItem {
  id: string;
  name: string;
  role?: string;
  howIUse?: string;
  whyIChose?: string;
  specs?: readonly string[];
  specsLabel?: string;
  href?: string;
  photo?: {
    src: StaticImageData | string;
    alt: string;
  };
  openLinkAriaLabel?: string;
}

export interface ResolvedSetupSubgroup {
  key?: SetupSubgroupKey;
  title?: string;
  items: readonly ResolvedSetupItem[];
}

export interface ResolvedSetupGroup {
  category: SetupCategoryKey;
  title: string;
  itemsCount: number;
  subgroups: readonly ResolvedSetupSubgroup[];
}

export interface SetupLabels {
  filterAriaLabel: string;
  allFilterLabel: string;
  filterLabels: Record<SetupCategoryKey, string>;
  usageLabel: string;
  whyLabel: string;
  emptyStateLabel: string;
}

export interface MissingDetailsEntry {
  id: string;
  category: SetupCategoryKey;
  missingDetails: readonly SetupMissingField[];
}
