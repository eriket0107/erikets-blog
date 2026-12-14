import type { StaticImageData } from "next/image";

export type SetupCategoryKey = "hardware" | "workflow" | "ai" | "apps";

export type SetupFilterKey = "all" | SetupCategoryKey;

export type SetupSubgroupKey = "workstations" | "peripherals" | "audio_mobile";

export type SetupMissingField =
  "howIUse" | "whyIChose" | "photo" | "href" | "modelDetails";

export interface SetupItemPhoto {
  /** Local image import, `/images/setup/<id>.webp` public path, or configured remote URL. */
  src: StaticImageData | string;
  /** Optional override; defaults to localized `photoAlt` or item `name`. */
  alt?: string;
}

export interface SetupCategoryConfig {
  key: SetupCategoryKey;
}

/**
 * Declarative configuration for a single entry in `SETUP_ITEMS`.
 * Matching localized text lives under `SetupPage.items.<id>` in `messages/en.json` and `messages/br.json`.
 */
export interface SetupItemConfig {
  /** Unique snake_case identifier matching `SetupPage.items.<id>` in both locales. */
  id: string;
  /** Primary tab/section category (`"hardware" | "apps" | "ai" | "workflow"`). */
  category: SetupCategoryKey;
  /** Optional hardware subgroup (`"workstations" | "peripherals" | "audio_mobile"`). */
  subgroup?: SetupSubgroupKey;
  /** Optional external product or project URL rendered in the card header. */
  href?: string;
  /** Optional gear or app preview image rendered above the card title. */
  photo?: SetupItemPhoto;
  /** Specs render automatically when `specs` exists in messages unless set to `false`. */
  hasSpecs?: boolean;
  /** Tracks fields still pending personal input (`howIUse`, `whyIChose`, `photo`, `href`, `modelDetails`). */
  missingDetails?: readonly SetupMissingField[];
}

/**
 * Localized copy shape expected under `SetupPage.items.<id>` in `messages/en.json` and `messages/br.json`.
 */
export interface SetupItemMessage {
  /** Display name of the device, app, or tool. */
  name: string;
  /** Short factual label or descriptor shown when usage notes are concise or omitted. */
  role?: string;
  /** Personal note explaining how the item is used day to day. */
  howIUse?: string;
  /** Personal note explaining why this item was chosen. */
  whyIChose?: string;
  /** Localized accessible image description used when `photo` is configured. */
  photoAlt?: string;
  /** Optional bullet list rendered inside the collapsible Specs disclosure. */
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
