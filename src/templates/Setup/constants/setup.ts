import { SetupCategoryConfig, SetupItemConfig } from "../models/setup";

export const SETUP_CATEGORIES: readonly SetupCategoryConfig[] = [
  { key: "hardware" },
  { key: "apps" },
  { key: "ai" },
  { key: "workflow" },
];

export const SETUP_ITEMS: readonly SetupItemConfig[] = [
  {
    id: "work_laptop",
    category: "hardware",
  },
  {
    id: "personal_pc",
    category: "hardware",
    specCount: 8,
    collapsibleSpecs: true,
  },
  {
    id: "monitors",
    category: "hardware",
  },
  {
    id: "desk",
    category: "hardware",
  },
  {
    id: "peripherals_mic",
    category: "hardware",
    specCount: 3,
    collapsibleSpecs: true,
  },
  {
    id: "audio_mobile",
    category: "hardware",
    specCount: 5,
    collapsibleSpecs: true,
  },
  {
    id: "webcam",
    category: "hardware",
  },
  {
    id: "browsers",
    category: "apps",
    href: "https://www.google.com/chrome/",
  },
  {
    id: "bruno",
    category: "apps",
    href: "https://www.usebruno.com/",
  },
  {
    id: "notion",
    category: "apps",
    href: "https://www.notion.so/",
  },
  {
    id: "spotify",
    category: "apps",
    href: "https://open.spotify.com/",
  },
  {
    id: "antigravity_cli",
    category: "ai",
  },
  {
    id: "work_copilot",
    category: "ai",
    href: "https://github.com/features/copilot",
  },
  {
    id: "windows_wsl",
    category: "workflow",
    href: "https://ubuntu.com/wsl",
  },
  {
    id: "macos_zsh",
    category: "workflow",
  },
  {
    id: "terminal_zsh",
    category: "workflow",
    href: "https://www.zsh.org/",
  },
  {
    id: "editors_cli",
    category: "workflow",
    href: "https://code.visualstudio.com/",
  },
];
