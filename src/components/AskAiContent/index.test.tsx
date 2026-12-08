import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import messages from "../../../messages/en.json";
import { AskAiContent } from "./index";
import { buildAskAiUrls, buildLlmsUrl } from "./utils/askAi";

const renderComponent = () =>
  render(
    <NextIntlClientProvider locale="en" messages={messages}>
      <AskAiContent />
    </NextIntlClientProvider>,
  );

describe("AskAiContent", () => {
  const writeTextMock = vi.fn();
  const fetchMock = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    writeTextMock.mockResolvedValue(undefined);
    fetchMock.mockResolvedValue({
      ok: true,
      text: async () =>
        "# Erik Oliveira — Coffee & Vanilla Code\n\nFull profile",
    });
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: writeTextMock },
      configurable: true,
    });
    vi.stubGlobal("fetch", fetchMock);
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("should prefer NEXT_PUBLIC_SITE_URL over window.location.origin when configured", () => {
    const previousSiteUrl = process.env.NEXT_PUBLIC_SITE_URL;
    process.env.NEXT_PUBLIC_SITE_URL = "https://erikoliveira.dev";

    try {
      renderComponent();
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

  it("should render assistant handoff links, open llms.txt link, and copy the prompt", async () => {
    renderComponent();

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
    const copyLlmsButton = screen.getByRole("button", {
      name: messages.AboutPage.copy_llms_txt,
    });
    const openLlmsLink = screen.getByRole("link", {
      name: messages.AboutPage.open_llms_txt,
    });

    expect(chatGptLink).toHaveAttribute("href", expectedUrls.chatGptUrl);
    expect(chatGptLink).toHaveAttribute("target", "_blank");
    expect(claudeLink).toHaveAttribute("href", expectedUrls.claudeUrl);
    expect(claudeLink).toHaveAttribute("target", "_blank");
    expect(copyLlmsButton).toHaveAttribute("type", "button");
    expect(openLlmsLink).toHaveAttribute("href", "/llms.txt");
    expect(openLlmsLink).toHaveAttribute("target", "_blank");
    expect(openLlmsLink).toHaveAttribute("rel", "noopener noreferrer");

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

  it("should copy full llms.txt on Copy for any AI click, show visual feedback, and reset after timeout", async () => {
    const fullLlmsText =
      "# Erik Oliveira — Coffee & Vanilla Code\n\n## Experience\n- CTW";
    fetchMock.mockResolvedValueOnce({
      ok: true,
      text: async () => fullLlmsText,
    });

    renderComponent();
    vi.useFakeTimers();

    const copyLlmsButton = screen.getByRole("button", {
      name: messages.AboutPage.copy_llms_txt,
    });
    await act(async () => {
      fireEvent.click(copyLlmsButton);
    });

    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock).toHaveBeenCalledWith("/llms.txt");
    expect(writeTextMock).toHaveBeenCalledWith(fullLlmsText);
    expect(
      screen.getByText(messages.AboutPage.copied_llms_txt),
    ).toBeInTheDocument();

    await act(async () => {
      await vi.advanceTimersByTimeAsync(2000);
    });

    expect(
      screen.getByText(messages.AboutPage.copy_llms_txt),
    ).toBeInTheDocument();

    await act(async () => {
      fireEvent.click(
        screen.getByRole("button", {
          name: messages.AboutPage.copy_llms_txt,
        }),
      );
    });

    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(writeTextMock).toHaveBeenCalledTimes(2);
    expect(
      screen.getByText(messages.AboutPage.copied_llms_txt),
    ).toBeInTheDocument();
  });

  it("should show error feedback and avoid false copied state when fetching llms.txt fails", async () => {
    const consoleErrorSpy = vi
      .spyOn(console, "error")
      .mockImplementation(() => {});
    fetchMock.mockResolvedValueOnce({
      ok: false,
      status: 500,
      text: async () => "Server Error",
    });

    try {
      renderComponent();

      fireEvent.click(
        screen.getByRole("button", {
          name: messages.AboutPage.copy_llms_txt,
        }),
      );

      await waitFor(() => {
        expect(
          screen.getByText(messages.AboutPage.copy_llms_txt_error),
        ).toBeInTheDocument();
      });

      expect(writeTextMock).not.toHaveBeenCalled();
      expect(
        screen.queryByText(messages.AboutPage.copied_llms_txt),
      ).not.toBeInTheDocument();
    } finally {
      consoleErrorSpy.mockRestore();
    }
  });

  it("should show in-flight loading state and ignore duplicate clicks while copying llms.txt", async () => {
    let resolveFetch!: (value: {
      ok: boolean;
      text: () => Promise<string>;
    }) => void;
    fetchMock.mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          resolveFetch = resolve;
        }),
    );

    renderComponent();

    fireEvent.click(
      screen.getByRole("button", {
        name: messages.AboutPage.copy_llms_txt,
      }),
    );

    const copyingButton = screen.getByRole("button", {
      name: messages.AboutPage.copying_llms_txt,
    });
    expect(copyingButton).toBeDisabled();

    fireEvent.click(copyingButton);
    expect(fetchMock).toHaveBeenCalledTimes(1);

    await act(async () => {
      resolveFetch({
        ok: true,
        text: async () => "# Erik Oliveira\n\nProfile",
      });
    });

    expect(writeTextMock).toHaveBeenCalledWith("# Erik Oliveira\n\nProfile");
    expect(
      screen.getByText(messages.AboutPage.copied_llms_txt),
    ).toBeInTheDocument();
  });

  it("should show error feedback and reset after timeout when clipboard write fails or response is empty", async () => {
    const consoleErrorSpy = vi
      .spyOn(console, "error")
      .mockImplementation(() => {});

    try {
      fetchMock.mockResolvedValueOnce({
        ok: true,
        text: async () => "   ",
      });

      renderComponent();
      vi.useFakeTimers();

      await act(async () => {
        fireEvent.click(
          screen.getByRole("button", {
            name: messages.AboutPage.copy_llms_txt,
          }),
        );
      });

      expect(
        screen.getByText(messages.AboutPage.copy_llms_txt_error),
      ).toBeInTheDocument();
      expect(writeTextMock).not.toHaveBeenCalled();

      await act(async () => {
        await vi.advanceTimersByTimeAsync(2000);
      });

      expect(
        screen.getByText(messages.AboutPage.copy_llms_txt),
      ).toBeInTheDocument();

      fetchMock.mockResolvedValueOnce({
        ok: true,
        text: async () => "# Erik Oliveira\n\nCached after fetch",
      });
      writeTextMock.mockRejectedValueOnce(new Error("Clipboard denied"));

      await act(async () => {
        fireEvent.click(
          screen.getByRole("button", {
            name: messages.AboutPage.copy_llms_txt,
          }),
        );
      });

      expect(
        screen.getByText(messages.AboutPage.copy_llms_txt_error),
      ).toBeInTheDocument();
      expect(
        screen.queryByText(messages.AboutPage.copied_llms_txt),
      ).not.toBeInTheDocument();

      await act(async () => {
        await vi.advanceTimersByTimeAsync(2000);
      });

      writeTextMock.mockResolvedValueOnce(undefined);
      await act(async () => {
        fireEvent.click(
          screen.getByRole("button", {
            name: messages.AboutPage.copy_llms_txt,
          }),
        );
      });

      expect(fetchMock).toHaveBeenCalledTimes(2);
      expect(writeTextMock).toHaveBeenLastCalledWith(
        "# Erik Oliveira\n\nCached after fetch",
      );
      expect(
        screen.getByText(messages.AboutPage.copied_llms_txt),
      ).toBeInTheDocument();
    } finally {
      consoleErrorSpy.mockRestore();
    }
  });
});
