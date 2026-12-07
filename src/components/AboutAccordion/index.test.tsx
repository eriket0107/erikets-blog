import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { beforeEach, describe, expect, it, vi } from "vitest";
import messages from "../../../messages/en.json";
import { AboutAccordion } from "./index";
import { buildAskAiUrls, buildLlmsUrl } from "./useAskAi";

const renderComponent = () =>
  render(
    <NextIntlClientProvider locale="en" messages={messages}>
      <AboutAccordion />
    </NextIntlClientProvider>,
  );

describe("AboutAccordion", () => {
  const writeTextMock = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    writeTextMock.mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: writeTextMock },
      configurable: true,
    });
  });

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

  it("should build llms.txt URL and encode the prompt into ChatGPT and Claude URLs", () => {
    expect(buildLlmsUrl("https://erik.dev/")).toBe("https://erik.dev/llms.txt");
    expect(buildLlmsUrl("")).toBe("/llms.txt");

    const urls = buildAskAiUrls("Hello Erik");

    expect(urls.chatGptUrl).toBe("https://chatgpt.com/?q=Hello%20Erik");
    expect(urls.claudeUrl).toBe("https://claude.ai/new?q=Hello%20Erik");
  });

  it("should prefer NEXT_PUBLIC_SITE_URL over window.location.origin when configured", () => {
    const previousSiteUrl = process.env.NEXT_PUBLIC_SITE_URL;
    process.env.NEXT_PUBLIC_SITE_URL = "https://erikoliveira.dev";
    try {
      renderComponent();
      fireEvent.click(
        screen.getByRole("button", { name: messages.AboutPage.ask_ai_title }),
      );
      expect(
        screen.getByText(/https:\/\/erikoliveira\.dev\/llms\.txt/),
      ).toBeInTheDocument();
    } finally {
      if (previousSiteUrl === undefined) {
        delete process.env.NEXT_PUBLIC_SITE_URL;
      } else {
        process.env.NEXT_PUBLIC_SITE_URL = previousSiteUrl;
      }
    }
  });

  it("should expand Ask an AI about me, inject llms.txt URL, and copy the prompt", async () => {
    renderComponent();

    fireEvent.click(
      screen.getByRole("button", { name: messages.AboutPage.ask_ai_title }),
    );

    const expectedLlmsUrl = buildLlmsUrl(window.location.origin);
    const expectedPrompt = messages.AboutPage.ai_prompt_text.replace(
      "{llmsUrl}",
      expectedLlmsUrl,
    );

    expect(
      screen.getByText(messages.AboutPage.ask_ai_description),
    ).toBeInTheDocument();
    expect(screen.getByText(expectedPrompt)).toBeInTheDocument();

    const expectedUrls = buildAskAiUrls(expectedPrompt);
    const chatGptLink = screen.getByRole("link", {
      name: messages.AboutPage.ask_chatgpt,
    });
    const claudeLink = screen.getByRole("link", {
      name: messages.AboutPage.ask_claude,
    });
    const llmsLink = screen.getByRole("link", {
      name: messages.AboutPage.view_llms_txt,
    });

    expect(chatGptLink).toHaveAttribute("href", expectedUrls.chatGptUrl);
    expect(chatGptLink).toHaveAttribute("target", "_blank");
    expect(claudeLink).toHaveAttribute("href", expectedUrls.claudeUrl);
    expect(claudeLink).toHaveAttribute("target", "_blank");
    expect(llmsLink).toHaveAttribute("href", "/llms.txt");
    expect(llmsLink).toHaveAttribute("target", "_blank");

    fireEvent.click(
      screen.getByRole("button", {
        name: messages.AboutPage.copy_ai_prompt_short,
      }),
    );

    await waitFor(() => {
      expect(writeTextMock).toHaveBeenCalledWith(expectedPrompt);
      expect(
        screen.getByText(messages.AboutPage.copied_ai_prompt),
      ).toBeInTheDocument();
    });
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
