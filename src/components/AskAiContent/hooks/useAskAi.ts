import { useCallback, useRef } from "react";
import { useCopyToClipboard } from "@/hooks/useCopyToClipboard";
import { useSiteOrigin } from "@/hooks/useSiteOrigin";
import type { UseAskAiReturn } from "../models/askAi";
import { buildAskAiUrls, buildLlmsUrl, fetchLlmsTxt } from "../utils/askAi";

/**
 * Orchestrates Ask-AI prompt generation, assistant handoff links, and clipboard copy actions.
 */
export const useAskAi = (
  buildPrompt: (llmsUrl: string) => string,
): UseAskAiReturn => {
  const origin = useSiteOrigin();
  const llmsUrl = buildLlmsUrl(origin);
  const prompt = buildPrompt(llmsUrl);
  const { chatGptUrl, claudeUrl } = buildAskAiUrls(prompt);

  const cachedLlmsTextRef = useRef<string | null>(null);

  const promptClipboard = useCopyToClipboard({
    onError: (error) => console.error("Failed to copy AI prompt:", error),
  });

  const llmsClipboard = useCopyToClipboard({
    onError: (error) => console.error("Failed to copy llms.txt:", error),
  });

  const resolveLlmsTxt = useCallback(async () => {
    if (cachedLlmsTextRef.current !== null) {
      return cachedLlmsTextRef.current;
    }
    const text = await fetchLlmsTxt();
    cachedLlmsTextRef.current = text;
    return text;
  }, []);

  const handleCopyPrompt = useCallback(async () => {
    await promptClipboard.copy(prompt);
  }, [prompt, promptClipboard]);

  const handleCopyLlmsTxt = useCallback(async () => {
    await llmsClipboard.copy(resolveLlmsTxt);
  }, [llmsClipboard, resolveLlmsTxt]);

  return {
    prompt,
    chatGptUrl,
    claudeUrl,
    isPromptCopied: promptClipboard.isCopied,
    llmsCopyStatus: llmsClipboard.status,
    handleCopyPrompt,
    handleCopyLlmsTxt,
  };
};
