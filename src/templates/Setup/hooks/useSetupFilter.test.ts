import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { useSetupFilter } from "./useSetupFilter";

describe("useSetupFilter", () => {
  it("defaults to 'all' and exposes all four category groups and counts", () => {
    const { result } = renderHook(() => useSetupFilter());

    expect(result.current.activeFilter).toBe("all");
    expect(result.current.groups).toHaveLength(4);
    expect(result.current.counts).toEqual({
      all: 14,
      hardware: 6,
      workflow: 3,
      ai: 2,
      apps: 3,
    });
  });

  it("filters groups when activeFilter changes and preserves counts", () => {
    const { result } = renderHook(() => useSetupFilter());

    act(() => {
      result.current.setActiveFilter("ai");
    });

    expect(result.current.activeFilter).toBe("ai");
    expect(result.current.groups).toHaveLength(1);
    expect(result.current.groups[0]?.category).toBe("ai");
    expect(result.current.groups[0]?.items).toHaveLength(2);
    expect(result.current.counts.all).toBe(14);

    act(() => {
      result.current.setActiveFilter("all");
    });

    expect(result.current.activeFilter).toBe("all");
    expect(result.current.groups).toHaveLength(4);
  });
});
