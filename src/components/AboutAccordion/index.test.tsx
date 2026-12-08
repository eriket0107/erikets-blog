import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { describe, expect, it, vi } from "vitest";
import messages from "../../../messages/en.json";
import { AboutAccordion } from "./index";

const renderComponent = () =>
  render(
    <NextIntlClientProvider locale="en" messages={messages}>
      <AboutAccordion />
    </NextIntlClientProvider>,
  );

describe("AboutAccordion", () => {
  it("should render all accordion triggers including Ask an AI about me", () => {
    renderComponent();

    expect(
      screen.getByRole("button", { name: messages.AboutPage.career }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: messages.AboutPage.technologies }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: messages.AboutPage.ask_ai_title }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /CV\/Resume as PDF/i }),
    ).toBeInTheDocument();
  });

  it("should render AskAiContent when Ask an AI about me is expanded", () => {
    renderComponent();

    fireEvent.click(
      screen.getByRole("button", { name: messages.AboutPage.ask_ai_title }),
    );

    expect(
      screen.getByText(messages.AboutPage.ask_ai_description),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: messages.AboutPage.copy_llms_txt }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: messages.AboutPage.open_llms_txt }),
    ).toHaveAttribute("href", "/llms.txt");
  });

  it("should offset auto-scroll below fixed header and avoid inner scroll traps on career timeline", async () => {
    const scrollIntoViewMock = vi.fn();
    Element.prototype.scrollIntoView = scrollIntoViewMock;

    renderComponent();

    const accordion = document.querySelector('[data-slot="accordion"]');
    expect(accordion).toHaveClass("scroll-mt-28");

    fireEvent.click(
      screen.getByRole("button", { name: messages.AboutPage.career }),
    );

    const careerRegion = screen.getByRole("region", {
      name: "Career milestones and achievements",
    });
    expect(careerRegion).not.toHaveClass("overflow-y-scroll", "h-full");

    await waitFor(() => {
      expect(scrollIntoViewMock).toHaveBeenCalledWith({
        behavior: "smooth",
        block: "start",
      });
    });
  });
});
