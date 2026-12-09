import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { describe, expect, it, vi } from "vitest";
import messages from "../../../messages/en.json";
import { AboutAccordion } from "./index";

const renderComponent = () =>
  render(
    <NextIntlClientProvider locale="en" messages={messages}>
      <div>
        <button type="button" data-testid="outside-element">
          Outside
        </button>
        <AboutAccordion />
      </div>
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

  it("should close an expanded accordion item when clicking outside AboutAccordion", () => {
    renderComponent();

    const askAiTrigger = screen.getByRole("button", {
      name: messages.AboutPage.ask_ai_title,
    });
    expect(askAiTrigger).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(askAiTrigger);
    expect(askAiTrigger).toHaveAttribute("aria-expanded", "true");

    fireEvent.mouseDown(screen.getByTestId("outside-element"));
    expect(askAiTrigger).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(askAiTrigger);
    expect(askAiTrigger).toHaveAttribute("aria-expanded", "true");
  });

  it("should keep the accordion open when clicking inside accordion content", () => {
    renderComponent();

    const askAiTrigger = screen.getByRole("button", {
      name: messages.AboutPage.ask_ai_title,
    });
    fireEvent.click(askAiTrigger);
    expect(askAiTrigger).toHaveAttribute("aria-expanded", "true");

    const description = screen.getByText(messages.AboutPage.ask_ai_description);
    fireEvent.mouseDown(description);
    fireEvent.click(description);

    expect(askAiTrigger).toHaveAttribute("aria-expanded", "true");
  });

  it("should keep career accordion open when interacting with Milestone modal and its backdrop, then close on outside click", async () => {
    renderComponent();

    const careerTrigger = screen.getByRole("button", {
      name: messages.AboutPage.career,
    });
    fireEvent.click(careerTrigger);
    expect(careerTrigger).toHaveAttribute("aria-expanded", "true");

    const [milestoneHeading] = screen.getAllByRole("heading", {
      level: 4,
      name: messages.Milestones.ctw.title,
    });
    fireEvent.click(milestoneHeading);

    const modalHeading = await screen.findByRole("heading", {
      level: 3,
      name: messages.Milestones.ctw.title,
    });
    expect(modalHeading).toBeInTheDocument();
    expect(document.body.style.overflow).toBe("hidden");

    fireEvent.mouseDown(modalHeading);
    expect(careerTrigger).toHaveAttribute("aria-expanded", "true");
    expect(document.body.style.overflow).toBe("hidden");

    const backdrop = document.querySelector(".fixed.inset-0");
    expect(backdrop).not.toBeNull();
    fireEvent.mouseDown(backdrop!);

    await waitFor(() => {
      expect(document.body.style.overflow).toBe("");
    });
    expect(careerTrigger).toHaveAttribute("aria-expanded", "true");

    fireEvent.mouseDown(screen.getByTestId("outside-element"));
    expect(careerTrigger).toHaveAttribute("aria-expanded", "false");
  });
});
