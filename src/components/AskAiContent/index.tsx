"use client";

import { ExternalLink, FileText } from "lucide-react";
import { useTranslations } from "next-intl";
import { Typography } from "@/components/Typography";
import { Button } from "@/components/ui/button";
import { LLMS_TXT_PATH } from "./constants/askAi";
import { useAskAi } from "./hooks/useAskAi";
import { CopyLlmsButton } from "./components/CopyLlmsButton";
import { PromptCopyCard } from "./components/PromptCopyCard";

export const AskAiContent = () => {
  const t = useTranslations("AboutPage");
  const {
    prompt,
    chatGptUrl,
    claudeUrl,
    isPromptCopied,
    llmsCopyStatus,
    handleCopyPrompt,
    handleCopyLlmsTxt,
  } = useAskAi((llmsUrl) => t("ai_prompt_text", { llmsUrl }));

  return (
    <div className="flex flex-col gap-4">
      <Typography.P
        spacingTop={false}
        className="max-w-2xl text-base/relaxed text-accent-foreground"
      >
        {t("ask_ai_description")}
      </Typography.P>

      <div className="flex flex-row flex-wrap items-center gap-3">
        <Button variant="interactive" size="sm" asChild>
          <a href={chatGptUrl} target="_blank" rel="noopener noreferrer">
            <span>{t("ask_chatgpt")}</span>
            <ExternalLink aria-hidden="true" className="size-3.5" />
          </a>
        </Button>
        <Button variant="interactive" size="sm" asChild>
          <a href={claudeUrl} target="_blank" rel="noopener noreferrer">
            <span>{t("ask_claude")}</span>
            <ExternalLink aria-hidden="true" className="size-3.5" />
          </a>
        </Button>
        <CopyLlmsButton status={llmsCopyStatus} onCopy={handleCopyLlmsTxt} />
        <Button variant="interactive" size="sm" asChild>
          <a href={LLMS_TXT_PATH} target="_blank" rel="noopener noreferrer">
            <FileText aria-hidden="true" className="size-3.5" />
            <span>{t("open_llms_txt")}</span>
            <ExternalLink aria-hidden="true" className="size-3.5" />
          </a>
        </Button>
      </div>

      <PromptCopyCard
        prompt={prompt}
        isCopied={isPromptCopied}
        onCopy={handleCopyPrompt}
      />
    </div>
  );
};
