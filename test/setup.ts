import "@testing-library/jest-dom/vitest";

// happy-dom v21's Element.animate() invokes onfinish with unbound `this` and rejects
// unobserved `finished` promises on cancel(), breaking motion/react WAAPI animations.
if (typeof Element !== "undefined" && "animate" in Element.prototype) {
  Object.defineProperty(Element.prototype, "animate", {
    value: undefined,
    configurable: true,
    writable: true,
  });
}
