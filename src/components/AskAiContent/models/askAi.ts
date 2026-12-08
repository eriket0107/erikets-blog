import type { CopyStatus } from "@/hooks/useCopyToClipboard";

export interface AskAiUrls {
  chatGptUrl: string;
  claudeUrl: string;
}

export interface UseAskAiReturn extends AskAiUrls {
  prompt: string;
  isPromptCopied: boolean;
  llmsCopyStatus: CopyStatus;
  handleCopyPrompt: () => Promise<void>;
  handleCopyLlmsTxt: () => Promise<void>;
}
