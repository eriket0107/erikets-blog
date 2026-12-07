import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { BottomShadow } from "./index";

describe("BottomShadow", () => {
  it("should render above the fixed footer on all viewports without blocking pointer events", () => {
    const { container } = render(<BottomShadow />);
    const shadow = container.firstElementChild;

    expect(shadow).toHaveClass(
      "fixed",
      "bottom-[50px]",
      "z-40",
      "pointer-events-none",
    );
    expect(shadow).not.toHaveClass("hidden");
  });

  it("should merge custom className", () => {
    const { container } = render(<BottomShadow className="custom-shadow" />);
    expect(container.firstElementChild).toHaveClass("custom-shadow");
  });
});
