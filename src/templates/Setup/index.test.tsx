import { render, screen } from "@testing-library/react";
import { createTranslator, NextIntlClientProvider } from "next-intl";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import enMessages from "../../../messages/en.json";
import { Setup } from ".";

vi.mock("next-intl/server", () => ({
  getTranslations: vi.fn().mockImplementation(async () =>
    createTranslator({
      locale: "en",
      messages: enMessages,
      namespace: "SetupPage",
    }),
  ),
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

  it("includes every item name, personal note, and PC spec in initial server HTML without JavaScript", async () => {
    const ui = await Setup();
    const html = renderToStaticMarkup(ui);

    // Every category heading & subgroup
    expect(html).toContain("Hardware &amp; Gadgets");
    expect(html).toContain("Daily Apps");
    expect(html).toContain("AI Tools");
    expect(html).toContain("OS &amp; Terminal");
    expect(html).toContain("Computers &amp; Desk");
    expect(html).toContain("Peripherals &amp; Accessories");
    expect(html).toContain("Audio, Mobile &amp; Reading");

    // Representative items across all categories + unbundled gadgets + native details specs
    expect(html).toContain("MacBook Pro (M5 Pro)");
    expect(html).toContain("Personal Desktop PC");
    expect(html).toContain("Cooler Master MWE Gold 750W");
    expect(html).toContain("Redragon Vishnu");
    expect(html).toContain("Redragon K1NG PRO (M916-PRO-1K)");
    expect(html).toContain("FIFINE USB Condenser Microphone Kit");
    expect(html).toContain("Beats Studio Pro");
    expect(html).toContain("Samsung Galaxy S24 (512GB)");
    expect(html).toContain("Kindle");
    expect(html).toContain("Used for personal reading.");
    expect(html).toContain("Chrome");
    expect(html).toContain("Bruno");
    expect(html).toContain("API request interface.");
    expect(html).toContain("Spotify");
    expect(html).toContain("Always playing.");
    expect(html).toContain("Antigravity &amp; Antigravity CLI");
    expect(html).toContain("GitHub Copilot");
    expect(html).toContain("Windows &amp; WSL2");
    expect(html).toContain("<details");
    expect(html).toContain("data-setup-nojs-nav");
  });
});
