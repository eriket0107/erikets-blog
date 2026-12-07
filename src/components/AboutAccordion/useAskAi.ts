import { useEffect, useState, useSyncExternalStore } from "react";

export interface AskAiUrls {
  chatGptUrl: string;
  claudeUrl: string;
}

const emptySubscribe = () => () => {};
const getConfiguredOrigin = () => {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL;
  }
  if (process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  return "";
};
const getServerOrigin = () => getConfiguredOrigin();
const getClientOrigin = () => getConfiguredOrigin() || window.location.origin;

export const buildLlmsUrl = (origin: string): string =>
  origin ? `${origin.replace(/\/$/, "")}/llms.txt` : "/llms.txt";

export const buildAskAiUrls = (prompt: string): AskAiUrls => {
  const encoded = encodeURIComponent(prompt);
  return {
    chatGptUrl: `https://chatgpt.com/?q=${encoded}`,
    claudeUrl: `https://claude.ai/new?q=${encoded}`,
  };
};

export const useSiteOrigin = (): string =>
  useSyncExternalStore(emptySubscribe, getClientOrigin, getServerOrigin);

export const useAskAi = (prompt: string) => {
  const [isPromptCopied, setIsPromptCopied] = useState(false);

  const { chatGptUrl, claudeUrl } = buildAskAiUrls(prompt);

  const handleCopyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(prompt);
      setIsPromptCopied(true);
    } catch (error) {
      console.error("Failed to copy AI prompt:", error);
    }
  };

  useEffect(() => {
    if (!isPromptCopied) return;

    const timeoutId = setTimeout(() => {
      setIsPromptCopied(false);
    }, 2000);

    return () => clearTimeout(timeoutId);
  }, [isPromptCopied]);

  return {
    chatGptUrl,
    claudeUrl,
    isPromptCopied,
    handleCopyPrompt,
  };
};
