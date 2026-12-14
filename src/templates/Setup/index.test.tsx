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
  it("renders header, URL filter bar, and suggestions banner without duplicate social links", async () => {
    const ui = await Setup();

    render(
      <NextIntlClientProvider locale="en" messages={enMessages}>
        {ui}
      </NextIntlClientProvider>,
    );

    const heading = screen.getByRole("heading", {
      name: enMessages.SetupPage.title,
    });
    expect(heading).toBeInTheDocument();
    expect(heading.parentElement).toHaveClass("animate-fade-in-fast");
    expect(
      screen.getByRole("navigation", {
        name: enMessages.SetupPage.filter_aria_label,
      }).parentElement?.parentElement,
    ).toHaveClass("animate-fade-in-slow");
    expect(screen.getByText(enMessages.SetupPage.subtitle)).toBeInTheDocument();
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

  it("includes filter links, every item name, personal note, and PC spec in initial server HTML without JavaScript", async () => {
    const ui = await Setup({ initialFilter: "hardware" });
    const html = renderToStaticMarkup(
      <NextIntlClientProvider locale="en" messages={enMessages}>
        {ui}
      </NextIntlClientProvider>,
    );

    expect(html).toContain('href="/en/setup?category=hardware"');
    expect(html).toContain('href="/en/setup?category=apps"');
    expect(html).toContain('href="/en/setup?category=all"');

    expect(html).toContain("Hardware &amp; Gadgets");
    expect(html).toContain("Daily Apps");
    expect(html).toContain("AI Tools");
    expect(html).toContain("OS &amp; Terminal");
    expect(html).toContain("Computers &amp; Desk");
    expect(html).toContain("Peripherals &amp; Accessories");
    expect(html).toContain("Audio, Mobile &amp; Reading");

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
  });
});
