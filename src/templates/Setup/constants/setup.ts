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
 * Canonical Setup (`/setup`) item catalog.
 *
 * How to add a new item:
 * 1. Optional photo: place `public/images/setup/<id>.webp` (or import from `src/assets/`).
 * 2. Append an entry to `SETUP_ITEMS` below:
 *    ```ts
 *    {
 *      id: "new_item_id",
 *      category: "hardware", // "hardware" | "apps" | "ai" | "workflow"
 *      subgroup: "peripherals", // optional, hardware only: "workstations" | "peripherals" | "audio_mobile"
 *      href: "https://example.com/product", // optional
 *      photo: { src: "/images/setup/new_item_id.webp" }, // optional
 *      missingDetails: ["photo", "whyIChose"], // optional pending tracker
 *    }
 *    ```
 * 3. Add matching localized keys under `SetupPage.items.new_item_id` in BOTH `messages/en.json` and `messages/br.json`:
 *    ```json
 *    "new_item_id": {
 *      "name": "Product Name",
 *      "role": "Short factual subtitle (optional)",
 *      "howIUse": "How I use it day to day (optional)",
 *      "whyIChose": "Why I picked it (optional)",
 *      "photoAlt": "Alt text when photo is set (optional)",
 *      "specs": ["Spec 1", "Spec 2"]
 *    }
 *    ```
 * 4. Run `pnpm precommit` to validate unique IDs, locale parity, dash-free copy, and SSR rendering.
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
