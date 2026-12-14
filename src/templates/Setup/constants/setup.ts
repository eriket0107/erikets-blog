import {
  SetupCategoryConfig,
  SetupItemConfig,
  SetupSubgroupKey,
} from "../models/setup";

export const SETUP_CATEGORIES: readonly SetupCategoryConfig[] = [
  { key: "hardware" },
  { key: "apps" },
  { key: "ai" },
  { key: "workflow" },
];

export const SETUP_HARDWARE_SUBGROUPS: readonly SetupSubgroupKey[] = [
  "workstations",
  "peripherals",
  "audio_mobile",
];

/**
 * Canonical Setup item catalog.
 *
 * Updating items:
 * - Add/edit product links (`href`) or images (`photo: { src }`) directly below.
 * - Add or edit `name`, `role`, `howIUse`, `whyIChose`, and `specs` arrays in `messages/en.json` and `messages/br.json`.
 * - `missingDetails` tracks personal notes, photos, product links, or exact models still pending input from Erik.
 */
export const SETUP_ITEMS: readonly SetupItemConfig[] = [
  {
    id: "work_laptop",
    category: "hardware",
    subgroup: "workstations",
    missingDetails: ["photo", "href"],
  },
  {
    id: "personal_pc",
    category: "hardware",
    subgroup: "workstations",
    hasSpecs: true,
    missingDetails: ["whyIChose", "photo", "href"],
  },
  {
    id: "monitors",
    category: "hardware",
    subgroup: "workstations",
    missingDetails: ["howIUse", "whyIChose", "photo", "href", "modelDetails"],
  },
  {
    id: "desk",
    category: "hardware",
    subgroup: "workstations",
    missingDetails: ["howIUse", "whyIChose", "photo", "href"],
  },
  {
    id: "keyboard",
    category: "hardware",
    subgroup: "peripherals",
    missingDetails: ["howIUse", "whyIChose", "photo", "href"],
  },
  {
    id: "mouse",
    category: "hardware",
    subgroup: "peripherals",
    missingDetails: ["howIUse", "whyIChose", "photo", "href"],
  },
  {
    id: "microphone",
    category: "hardware",
    subgroup: "peripherals",
    missingDetails: ["howIUse", "whyIChose", "photo", "href", "modelDetails"],
  },
  {
    id: "webcam",
    category: "hardware",
    subgroup: "peripherals",
    missingDetails: ["whyIChose", "photo", "href"],
  },
  {
    id: "headset",
    category: "hardware",
    subgroup: "audio_mobile",
    missingDetails: ["howIUse", "whyIChose", "photo", "href"],
  },
  {
    id: "headphones",
    category: "hardware",
    subgroup: "audio_mobile",
    missingDetails: ["howIUse", "whyIChose", "photo", "href"],
  },
  {
    id: "earbuds",
    category: "hardware",
    subgroup: "audio_mobile",
    missingDetails: ["howIUse", "whyIChose", "photo", "href"],
  },
  {
    id: "smartphone",
    category: "hardware",
    subgroup: "audio_mobile",
    missingDetails: ["howIUse", "whyIChose", "photo", "href"],
  },
  {
    id: "kindle",
    category: "hardware",
    subgroup: "audio_mobile",
    missingDetails: ["whyIChose", "photo", "href", "modelDetails"],
  },
  {
    id: "browsers",
    category: "apps",
    href: "https://www.google.com/chrome/",
    missingDetails: ["whyIChose", "photo"],
  },
  {
    id: "bruno",
    category: "apps",
    href: "https://www.usebruno.com/",
    missingDetails: ["whyIChose", "photo"],
  },
  {
    id: "notion",
    category: "apps",
    href: "https://www.notion.so/",
    missingDetails: ["whyIChose", "photo"],
  },
  {
    id: "spotify",
    category: "apps",
    href: "https://open.spotify.com/",
    missingDetails: ["whyIChose", "photo"],
  },
  {
    id: "antigravity_cli",
    category: "ai",
    missingDetails: ["whyIChose", "photo", "href"],
  },
  {
    id: "work_copilot",
    category: "ai",
    href: "https://github.com/features/copilot",
    missingDetails: ["photo"],
  },
  {
    id: "windows_wsl",
    category: "workflow",
    href: "https://ubuntu.com/wsl",
    missingDetails: ["whyIChose", "photo"],
  },
  {
    id: "macos_zsh",
    category: "workflow",
    missingDetails: ["photo", "href"],
  },
  {
    id: "terminal_zsh",
    category: "workflow",
    href: "https://www.zsh.org/",
    missingDetails: ["whyIChose", "photo"],
  },
  {
    id: "editors_cli",
    category: "workflow",
    href: "https://code.visualstudio.com/",
    missingDetails: ["whyIChose", "photo"],
  },
];
