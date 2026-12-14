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
  it("defaults to Hardware as the first option and keeps verbose specs collapsed", () => {
    renderExplorer("en");

    const filterGroup = screen.getByRole("group", {
      name: enMessages.SetupPage.filter_aria_label,
    });
    const filterButtons = within(filterGroup).getAllByRole("button");

    expect(filterButtons.map((button) => button.textContent)).toEqual([
      "Hardware",
      "Apps",
      "AI",
      "OS & Terminal",
      "All",
    ]);
    expect(filterButtons[0]).toHaveAttribute("aria-pressed", "true");
    expect(filterButtons[4]).toHaveAttribute("aria-pressed", "false");

    const headings = screen.getAllByRole("heading", { level: 3 });
    expect(headings.map((heading) => heading.textContent?.trim())).toEqual([
      "Hardware & Gadgets",
    ]);

    expect(screen.getByText("MacBook Pro (M5 Pro)")).toBeInTheDocument();
    expect(screen.getByText("Personal Desktop PC")).toBeInTheDocument();
    expect(screen.getByText(/Redragon Vishnu/)).toBeInTheDocument();
    expect(screen.getByText(/Kindle/)).toBeInTheDocument();
    expect(screen.getByText("Logitech Brio 105")).toBeInTheDocument();
    expect(screen.queryByText("Chrome")).not.toBeInTheDocument();
    expect(
      screen.queryByText("Antigravity & Antigravity CLI"),
    ).not.toBeInTheDocument();
    expect(screen.queryByText("Windows & WSL2")).not.toBeInTheDocument();
    expect(screen.queryByText(/agentic-space/i)).not.toBeInTheDocument();

    expect(
      screen.queryByText("Cooler Master MWE Gold 750W"),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByText("Redragon Vishnu (Keyboard)"),
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /Details \(8\)/i }),
    ).toHaveAttribute("aria-expanded", "false");
    expect(
      screen.getByRole("button", { name: /Details \(3\)/i }),
    ).toHaveAttribute("aria-expanded", "false");
    expect(
      screen.getByRole("button", { name: /Details \(5\)/i }),
    ).toHaveAttribute("aria-expanded", "false");
  });

  it("allows expanding multiple hardware detail cards at the same time", () => {
    renderExplorer("en");

    const pcToggleButton = screen.getByRole("button", {
      name: /Details \(8\)/i,
    });
    const peripheralsToggleButton = screen.getByRole("button", {
      name: /Details \(3\)/i,
    });
    expect(pcToggleButton).toHaveAttribute("aria-expanded", "false");
    expect(peripheralsToggleButton).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(pcToggleButton);

    expect(pcToggleButton).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("Cooler Master MWE Gold 750W")).toBeInTheDocument();

    fireEvent.click(peripheralsToggleButton);

    expect(pcToggleButton).toHaveAttribute("aria-expanded", "true");
    expect(peripheralsToggleButton).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("Cooler Master MWE Gold 750W")).toBeInTheDocument();
    expect(screen.getByText("Redragon Vishnu (Keyboard)")).toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: /Hide/i })).toHaveLength(2);

    fireEvent.click(peripheralsToggleButton);

    expect(pcToggleButton).toHaveAttribute("aria-expanded", "true");
    expect(peripheralsToggleButton).toHaveAttribute("aria-expanded", "false");
    expect(screen.getByText("Cooler Master MWE Gold 750W")).toBeInTheDocument();
    expect(
      screen.queryByText("Redragon Vishnu (Keyboard)"),
    ).not.toBeInTheDocument();
  });

  it("reveals all ordered splits on All click and filters by category", () => {
    renderExplorer("en");

    const filterGroup = screen.getByRole("group", {
      name: enMessages.SetupPage.filter_aria_label,
    });
    const hardwareButton = within(filterGroup).getByRole("button", {
      name: /^Hardware$/i,
    });
    const aiButton = within(filterGroup).getByRole("button", {
      name: /^AI$/i,
    });
    const allButton = within(filterGroup).getByRole("button", {
      name: /^All$/i,
    });

    fireEvent.click(allButton);

    expect(allButton).toHaveAttribute("aria-pressed", "true");
    expect(hardwareButton).toHaveAttribute("aria-pressed", "false");

    const headings = screen.getAllByRole("heading", { level: 3 });
    expect(headings.map((heading) => heading.textContent?.trim())).toEqual([
      "Hardware & Gadgets",
      "Daily Apps",
      "AI Tools",
      "OS & Terminal",
    ]);

    expect(screen.getByText("Chrome")).toBeInTheDocument();
    expect(screen.getByText("Bruno")).toBeInTheDocument();
    expect(screen.getByText("Windows & WSL2")).toBeInTheDocument();
    expect(screen.getByText("macOS + zsh")).toBeInTheDocument();
    expect(screen.getByText("Ubuntu Terminal + zsh")).toBeInTheDocument();
    expect(
      screen.getByText("Antigravity & Antigravity CLI"),
    ).toBeInTheDocument();
    expect(screen.getByText("GitHub Copilot")).toBeInTheDocument();

    fireEvent.click(aiButton);

    expect(aiButton).toHaveAttribute("aria-pressed", "true");
    expect(allButton).toHaveAttribute("aria-pressed", "false");
    expect(
      screen.getByText("Antigravity & Antigravity CLI"),
    ).toBeInTheDocument();
    expect(screen.queryByText("MacBook Pro (M5 Pro)")).not.toBeInTheDocument();
    expect(screen.queryByText("Spotify")).not.toBeInTheDocument();
  });

  it("renders Portuguese translations cleanly with Hardware selected first and All revealing everything", () => {
    renderExplorer("br");

    const filterGroup = screen.getByRole("group", {
      name: brMessages.SetupPage.filter_aria_label,
    });
    const allButton = within(filterGroup).getByRole("button", {
      name: /^Tudo$/i,
    });

    expect(
      within(filterGroup).getByRole("button", { name: /^Hardware$/i }),
    ).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("PC Desktop Pessoal")).toBeInTheDocument();
    expect(screen.queryByText("Spotify")).not.toBeInTheDocument();

    fireEvent.click(allButton);

    const headings = screen.getAllByRole("heading", { level: 3 });
    expect(headings.map((heading) => heading.textContent?.trim())).toEqual([
      "Hardware & Gadgets",
      "Apps do Dia a Dia",
      "Ferramentas de IA",
      "OS & Terminal",
    ]);
  });
});
