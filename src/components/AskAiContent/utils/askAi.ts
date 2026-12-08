import {
  CHATGPT_ASK_BASE_URL,
  CLAUDE_ASK_BASE_URL,
  LLMS_TXT_PATH,
} from "../constants/askAi";
import type { AskAiUrls } from "../models/askAi";

export const buildLlmsUrl = (origin: string): string =>
  origin ? `${origin.replace(/\/$/, "")}${LLMS_TXT_PATH}` : LLMS_TXT_PATH;

export const buildAskAiUrls = (prompt: string): AskAiUrls => {
  const encoded = encodeURIComponent(prompt);
  return {
    chatGptUrl: `${CHATGPT_ASK_BASE_URL}${encoded}`,
    claudeUrl: `${CLAUDE_ASK_BASE_URL}${encoded}`,
  };
};

export const fetchLlmsTxt = async (
  fetcher: typeof fetch = fetch,
): Promise<string> => {
  const response = await fetcher(LLMS_TXT_PATH);
  if (!response.ok) {
    throw new Error(`Failed to fetch ${LLMS_TXT_PATH} (${response.status})`);
  }

  const text = await response.text();
  if (!text.trim()) {
    throw new Error(`Received empty ${LLMS_TXT_PATH} response`);
  }

  return text;
};
