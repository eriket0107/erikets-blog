import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { useSetupFilter } from "./useSetupFilter";

describe("useSetupFilter", () => {
  it("defaults to 'hardware' and exposes all four category counts", () => {
    const { result } = renderHook(() => useSetupFilter());

    expect(result.current.activeFilter).toBe("hardware");
    expect(result.current.groups).toHaveLength(1);
    expect(result.current.groups[0]?.category).toBe("hardware");
    expect(result.current.groups[0]?.items).toHaveLength(7);
    expect(result.current.counts).toEqual({
      all: 17,
      hardware: 7,
      workflow: 4,
      ai: 2,
      apps: 4,
    });
  });

  it("filters groups when activeFilter changes and shows all groups on 'all'", () => {
    const { result } = renderHook(() => useSetupFilter());

    act(() => {
      result.current.setActiveFilter("ai");
    });

    expect(result.current.activeFilter).toBe("ai");
    expect(result.current.groups).toHaveLength(1);
    expect(result.current.groups[0]?.category).toBe("ai");
    expect(result.current.groups[0]?.items).toHaveLength(2);
    expect(result.current.counts.all).toBe(17);

    act(() => {
      result.current.setActiveFilter("all");
    });

    expect(result.current.activeFilter).toBe("all");
    expect(result.current.groups).toHaveLength(4);
  });

  it("allows multiple expanded items simultaneously and resets when filter changes", () => {
    const { result } = renderHook(() => useSetupFilter());

    expect(result.current.expandedItemIds).toEqual([]);

    act(() => {
      result.current.toggleExpandedItem("personal_pc");
    });
    expect(result.current.expandedItemIds).toEqual(["personal_pc"]);

    act(() => {
      result.current.toggleExpandedItem("audio_mobile");
    });
    expect(result.current.expandedItemIds).toEqual([
      "personal_pc",
      "audio_mobile",
    ]);

    act(() => {
      result.current.toggleExpandedItem("audio_mobile");
    });
    expect(result.current.expandedItemIds).toEqual(["personal_pc"]);

    act(() => {
      result.current.toggleExpandedItem("peripherals_mic");
    });
    expect(result.current.expandedItemIds).toEqual([
      "personal_pc",
      "peripherals_mic",
    ]);

    act(() => {
      result.current.setActiveFilter("apps");
    });
    expect(result.current.expandedItemIds).toEqual([]);
  });
});
