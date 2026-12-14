import { describe, expect, it } from "vitest";
import { SETUP_CATEGORIES, SETUP_ITEMS } from "../constants/setup";
import {
  filterSetupItems,
  getCategoryCounts,
  groupSetupItemsByCategory,
} from "./setupFilters";

describe("setupFilters", () => {
  it("returns all items when activeFilter is 'all'", () => {
    const result = filterSetupItems(SETUP_ITEMS, "all");

    expect(result).toHaveLength(SETUP_ITEMS.length);
    expect(result).not.toBe(SETUP_ITEMS);
  });

  it("filters items strictly by selected category", () => {
    const hardware = filterSetupItems(SETUP_ITEMS, "hardware");
    const ai = filterSetupItems(SETUP_ITEMS, "ai");

    expect(hardware).toHaveLength(6);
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
      "workflow",
      "ai",
      "apps",
    ]);

    const onlyWorkflow = groupSetupItemsByCategory(
      SETUP_ITEMS,
      SETUP_CATEGORIES,
      "workflow",
    );

    expect(onlyWorkflow).toHaveLength(1);
    expect(onlyWorkflow[0]?.category).toBe("workflow");
    expect(onlyWorkflow[0]?.items).toHaveLength(3);
  });

  it("returns empty groups when items list is empty", () => {
    const groups = groupSetupItemsByCategory([], SETUP_CATEGORIES, "all");
    expect(groups).toEqual([]);
  });

  it("computes counts for all and every category accurately", () => {
    const counts = getCategoryCounts(SETUP_ITEMS, SETUP_CATEGORIES);

    expect(counts).toEqual({
      all: 14,
      hardware: 6,
      workflow: 3,
      ai: 2,
      apps: 3,
    });
  });
});
