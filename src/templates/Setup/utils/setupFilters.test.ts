import { createTranslator } from "next-intl";
import { describe, expect, it } from "vitest";
import brMessages from "../../../../messages/br.json";
import enMessages from "../../../../messages/en.json";
import { SETUP_CATEGORIES, SETUP_ITEMS } from "../constants/setup";
import {
  filterSetupItems,
  getCategoryCounts,
  getSetupMissingDetails,
  groupSetupItemsByCategory,
  parseSetupFilter,
  parseSetupItemMessages,
  resolveSetupGroups,
} from "./setupFilters";

const BANNED_DASH_PATTERN = /—|–|\s-\s/;

const collectStrings = (value: unknown): string[] => {
  if (typeof value === "string") return [value];
  if (Array.isArray(value)) return value.flatMap(collectStrings);
  if (value && typeof value === "object") {
    return Object.values(value).flatMap(collectStrings);
  }
  return [];
};

describe("setupFilters", () => {
  it("parses valid URL filter params and defaults to 'hardware' when empty or invalid", () => {
    expect(parseSetupFilter(undefined)).toBe("hardware");
    expect(parseSetupFilter("")).toBe("hardware");
    expect(parseSetupFilter("invalid")).toBe("hardware");
    expect(parseSetupFilter("hardware")).toBe("hardware");
    expect(parseSetupFilter("all")).toBe("all");
    expect(parseSetupFilter("apps")).toBe("apps");
    expect(parseSetupFilter("ai")).toBe("ai");
    expect(parseSetupFilter("workflow")).toBe("workflow");
  });

  it("returns all items when activeFilter is 'all'", () => {
    const result = filterSetupItems(SETUP_ITEMS, "all");

    expect(result).toHaveLength(SETUP_ITEMS.length);
    expect(result).not.toBe(SETUP_ITEMS);
  });

  it("filters items strictly by selected category", () => {
    const hardware = filterSetupItems(SETUP_ITEMS, "hardware");
    const ai = filterSetupItems(SETUP_ITEMS, "ai");

    expect(hardware).toHaveLength(13);
    expect(hardware.every((item) => item.category === "hardware")).toBe(true);

    expect(ai).toHaveLength(2);
    expect(ai.every((item) => item.category === "ai")).toBe(true);
  });

  it("groups items in configured category order and omits empty splits", () => {
    const allGroups = groupSetupItemsByCategory(
      SETUP_ITEMS,
      SETUP_CATEGORIES,
      "all",
    );

    expect(allGroups.map((group) => group.category)).toEqual([
      "hardware",
      "apps",
      "ai",
      "workflow",
    ]);

    const onlyWorkflow = groupSetupItemsByCategory(
      SETUP_ITEMS,
      SETUP_CATEGORIES,
      "workflow",
    );

    expect(onlyWorkflow).toHaveLength(1);
    expect(onlyWorkflow[0]?.category).toBe("workflow");
    expect(onlyWorkflow[0]?.items).toHaveLength(4);
  });

  it("returns empty groups when items list is empty", () => {
    const groups = groupSetupItemsByCategory([], SETUP_CATEGORIES, "all");
    expect(groups).toEqual([]);
  });

  it("computes counts for all and every category accurately", () => {
    const counts = getCategoryCounts(SETUP_ITEMS, SETUP_CATEGORIES);

    expect(counts).toEqual({
      all: 23,
      hardware: 13,
      workflow: 4,
      ai: 2,
      apps: 4,
    });
  });

  it("resolves subgroups, specs, optional photos, and product links from messages", () => {
    const t = createTranslator({
      locale: "en",
      messages: enMessages,
      namespace: "SetupPage",
    });

    const itemsWithPhoto = SETUP_ITEMS.map((item) =>
      item.id === "keyboard"
        ? { ...item, photo: { src: "/images/setup/vishnu.webp" } }
        : item,
    );

    const groups = resolveSetupGroups({
      items: itemsWithPhoto,
      categories: SETUP_CATEGORIES,
      itemMessages: parseSetupItemMessages(enMessages.SetupPage.items),
      getCategoryTitle: (category) => t(`categories.${category}.title`),
      getSubgroupTitle: (subgroup) => t(`subgroups.${subgroup}`),
      getSpecsLabel: (count) => t("view_specs", { count }),
      getOpenLinkAriaLabel: (name) => t("open_link_aria", { name }),
    });

    expect(groups).toHaveLength(4);
    expect(groups[0]?.subgroups.map((group) => group.key)).toEqual([
      "workstations",
      "peripherals",
      "audio_mobile",
    ]);

    const peripherals = groups[0]?.subgroups[1];
    const keyboard = peripherals?.items.find((item) => item.id === "keyboard");
    expect(keyboard?.photo).toEqual({
      src: "/images/setup/vishnu.webp",
      alt: "Redragon Vishnu",
    });

    const workstations = groups[0]?.subgroups[0];
    const pc = workstations?.items.find((item) => item.id === "personal_pc");
    expect(pc?.specs).toHaveLength(8);
    expect(pc?.specsLabel).toBe("Specs (8)");
  });

  it("renders specs automatically when present in messages unless hasSpecs is false", () => {
    const t = createTranslator({
      locale: "en",
      messages: enMessages,
      namespace: "SetupPage",
    });

    const groups = resolveSetupGroups({
      items: [
        { id: "sample_with_specs", category: "apps" },
        { id: "sample_hidden_specs", category: "apps", hasSpecs: false },
      ],
      categories: SETUP_CATEGORIES,
      itemMessages: {
        sample_with_specs: {
          name: "Sample Tool",
          specs: ["Feature A", "Feature B"],
        },
        sample_hidden_specs: {
          name: "Hidden Specs Tool",
          specs: ["Internal Detail"],
        },
      },
      getCategoryTitle: (category) => t(`categories.${category}.title`),
      getSubgroupTitle: (subgroup) => t(`subgroups.${subgroup}`),
      getSpecsLabel: (count) => t("view_specs", { count }),
      getOpenLinkAriaLabel: (name) => t("open_link_aria", { name }),
    });

    const appsItems = groups[0]?.subgroups[0]?.items ?? [];
    expect(appsItems[0]?.specs).toEqual(["Feature A", "Feature B"]);
    expect(appsItems[0]?.specsLabel).toBe("Specs (2)");
    expect(appsItems[1]?.specs).toBeUndefined();
    expect(appsItems[1]?.specsLabel).toBeUndefined();
  });

  it("enforces unique item IDs, hardware-only subgroups, and zero orphaned message keys", () => {
    const ids = SETUP_ITEMS.map((item) => item.id);
    expect(new Set(ids).size).toBe(ids.length);

    for (const item of SETUP_ITEMS) {
      if (item.subgroup) {
        expect(item.category).toBe("hardware");
      }
    }

    const configuredIds = new Set(ids);
    const enItemKeys = Object.keys(enMessages.SetupPage.items).sort();
    const brItemKeys = Object.keys(brMessages.SetupPage.items).sort();

    expect(enItemKeys).toEqual([...configuredIds].sort());
    expect(brItemKeys).toEqual([...configuredIds].sort());
  });

  it("flags items missing personal notes, photos, links, or exact models", () => {
    const missing = getSetupMissingDetails(SETUP_ITEMS);
    expect(missing).toHaveLength(SETUP_ITEMS.length);

    const keyboardEntry = missing.find((entry) => entry.id === "keyboard");
    expect(keyboardEntry?.missingDetails).toEqual([
      "howIUse",
      "whyIChose",
      "photo",
      "href",
    ]);
  });

  it("maintains strict en/br message parity, privacy boundary, and dash-free copy", () => {
    const enItems = parseSetupItemMessages(enMessages.SetupPage.items);
    const brItems = parseSetupItemMessages(brMessages.SetupPage.items);

    for (const item of SETUP_ITEMS) {
      const enEntry = enItems[item.id];
      const brEntry = brItems[item.id];

      expect(enEntry, `Missing en entry for ${item.id}`).toBeDefined();
      expect(brEntry, `Missing br entry for ${item.id}`).toBeDefined();
      expect(Boolean(enEntry?.role)).toBe(Boolean(brEntry?.role));
      expect(Boolean(enEntry?.howIUse)).toBe(Boolean(brEntry?.howIUse));
      expect(Boolean(enEntry?.whyIChose)).toBe(Boolean(brEntry?.whyIChose));
      expect(enEntry?.specs?.length ?? 0).toBe(brEntry?.specs?.length ?? 0);
    }

    const allCopy = [
      ...collectStrings(enMessages.SetupPage),
      ...collectStrings(brMessages.SetupPage),
    ];

    for (const text of allCopy) {
      expect(text).not.toMatch(BANNED_DASH_PATTERN);
      expect(text.toLowerCase()).not.toContain("eriket-agentic-space");
    }
  });
});
