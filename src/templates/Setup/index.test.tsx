import { render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { describe, expect, it, vi } from "vitest";
import enMessages from "../../../messages/en.json";
import { Setup } from ".";

vi.mock("next-intl/server", () => ({
  getTranslations: vi.fn().mockImplementation(async () => {
    const setupPage = enMessages.SetupPage;
    const t = (key: string) => {
      if (key === "title") return setupPage.title;
      if (key === "subtitle") return setupPage.subtitle;
      if (key === "filter_aria_label") return setupPage.filter_aria_label;
      if (key === "suggestions_callout.title") {
        return setupPage.suggestions_callout.title;
      }
      if (key === "suggestions_callout.description") {
        return setupPage.suggestions_callout.description;
      }
      return key;
    };
    return t;
  }),
}));

vi.mock("@/components/PageWrapper", () => ({
  PageWrapper: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="page-wrapper">{children}</div>
  ),
}));

describe("Setup template", () => {
  it("renders header, setup explorer, and suggestions banner without duplicate social links", async () => {
    const ui = await Setup();

    render(
      <NextIntlClientProvider locale="en" messages={enMessages}>
        {ui}
      </NextIntlClientProvider>,
    );

    expect(
      screen.getByRole("heading", { name: enMessages.SetupPage.title }),
    ).toBeInTheDocument();
    expect(screen.getByText(enMessages.SetupPage.subtitle)).toBeInTheDocument();
    expect(
      screen.getByRole("group", {
        name: enMessages.SetupPage.filter_aria_label,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(enMessages.SetupPage.suggestions_callout.title),
    ).toBeInTheDocument();
    expect(
      screen.getByText(enMessages.SetupPage.suggestions_callout.description),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: "Github" }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: "LinkedIn" }),
    ).not.toBeInTheDocument();
  });
});
