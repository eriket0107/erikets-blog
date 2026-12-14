import { fireEvent, render, screen, within } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { describe, expect, it } from "vitest";
import brMessages from "../../../../messages/br.json";
import enMessages from "../../../../messages/en.json";
import { SetupExplorer } from "./SetupExplorer";

const renderExplorer = (locale: "en" | "br" = "en") =>
  render(
    <NextIntlClientProvider
      locale={locale}
      messages={locale === "en" ? enMessages : brMessages}
    >
      <SetupExplorer />
    </NextIntlClientProvider>,
  );

describe("SetupExplorer", () => {
  it("renders all four setup splits and keeps PC specs collapsed by default", () => {
    renderExplorer("en");

    const filterGroup = screen.getByRole("group", {
      name: enMessages.SetupPage.filter_aria_label,
    });

    expect(
      within(filterGroup).getByRole("button", { name: /^All/i }),
    ).toHaveAttribute("aria-pressed", "true");

    expect(
      screen.getByRole("heading", { name: "Hardware & Desk" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Editor, Terminal & Linux" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "AI Tools" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Daily Apps" }),
    ).toBeInTheDocument();

    expect(screen.getByText("MacBook Pro (M5 Pro)")).toBeInTheDocument();
    expect(screen.getByText("Personal Desktop PC")).toBeInTheDocument();
    expect(screen.getByText(/Redragon Vishnu/)).toBeInTheDocument();
    expect(screen.getByText(/Kindle/)).toBeInTheDocument();
    expect(
      screen.getByText("Antigravity & Antigravity CLI"),
    ).toBeInTheDocument();
    expect(screen.getByText("GitHub Copilot in VS Code")).toBeInTheDocument();
    expect(screen.getByText("Brave & Chrome")).toBeInTheDocument();
    expect(screen.queryByText(/agentic-space/i)).not.toBeInTheDocument();

    expect(
      screen.queryByText("Cooler Master MWE Gold 750W"),
    ).not.toBeInTheDocument();
  });

  it("toggles full desktop PC specs cleanly on demand", () => {
    renderExplorer("en");

    const toggleButton = screen.getByRole("button", {
      name: /All specs \(8\)/i,
    });
    expect(toggleButton).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(toggleButton);

    expect(screen.getByRole("button", { name: /Hide/i })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
    expect(screen.getByText("Cooler Master MWE Gold 750W")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Hide/i }));
    expect(
      screen.queryByText("Cooler Master MWE Gold 750W"),
    ).not.toBeInTheDocument();
  });

  it("filters setup grid by selected category pill and restores all on All click", () => {
    renderExplorer("en");

    const filterGroup = screen.getByRole("group", {
      name: enMessages.SetupPage.filter_aria_label,
    });
    const aiButton = within(filterGroup).getByRole("button", {
      name: /AI Tools/i,
    });
    const allButton = within(filterGroup).getByRole("button", {
      name: /^All/i,
    });

    fireEvent.click(aiButton);

    expect(aiButton).toHaveAttribute("aria-pressed", "true");
    expect(allButton).toHaveAttribute("aria-pressed", "false");

    expect(
      screen.getByText("Antigravity & Antigravity CLI"),
    ).toBeInTheDocument();
    expect(screen.queryByText("MacBook Pro (M5 Pro)")).not.toBeInTheDocument();
    expect(screen.queryByText("Spotify")).not.toBeInTheDocument();

    fireEvent.click(allButton);

    expect(screen.getByText("MacBook Pro (M5 Pro)")).toBeInTheDocument();
    expect(screen.getByText("Spotify")).toBeInTheDocument();
  });

  it("renders Portuguese translations cleanly with structural parity", () => {
    renderExplorer("br");

    expect(
      screen.getByRole("heading", { name: "Hardware & Mesa" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Ferramentas de IA" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Apps do Dia a Dia" }),
    ).toBeInTheDocument();
    expect(screen.getByText("PC Desktop Pessoal")).toBeInTheDocument();
  });
});
