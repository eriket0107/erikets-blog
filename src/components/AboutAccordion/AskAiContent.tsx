"use client";

import { useTranslations } from "next-intl";
import { Check, Copy, ExternalLink, FileText } from "lucide-react";
import { Button } from "../ui/button";
import { Typography } from "../Typography";
import { buildLlmsUrl, useAskAi, useSiteOrigin } from "./useAskAi";

export const AskAiContent = () => {
  const t = useTranslations("AboutPage");
  const origin = useSiteOrigin();
  const llmsUrl = buildLlmsUrl(origin);
  const prompt = t("ai_prompt_text", { llmsUrl });
  const { chatGptUrl, claudeUrl, isPromptCopied, handleCopyPrompt } =
    useAskAi(prompt);

  return (
    <div className="flex flex-col gap-4">
      <Typography.P
        spacingTop={false}
        className="max-w-2xl text-base leading-relaxed text-accent-foreground"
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
        <Button variant="interactive" size="sm" asChild>
          <a href="/llms.txt" target="_blank" rel="noopener noreferrer">
            <FileText aria-hidden="true" className="size-3.5" />
            <span>{t("view_llms_txt")}</span>
          </a>
        </Button>
      </div>

      <div className="relative rounded-md border border-border/70 bg-slate-100/70 p-4 pt-12 sm:pt-4 sm:pr-28 dark:bg-gray-900/50">
        <p className="font-mono text-xs leading-relaxed wrap-anywhere text-muted-foreground">
          {prompt}
        </p>
        <Button
          type="button"
          variant="interactive"
          size="sm"
          onClick={handleCopyPrompt}
          className="absolute top-3 right-3 h-auto bg-background/80 px-2.5 py-1 text-xs hover:translate-y-0"
        >
          {isPromptCopied ? (
            <>
              <Check aria-hidden="true" className="size-3.5 text-blue-500" />
              <span className="text-blue-500">{t("copied_ai_prompt")}</span>
            </>
          ) : (
            <>
              <Copy aria-hidden="true" className="size-3.5" />
              <span>{t("copy_ai_prompt_short")}</span>
            </>
          )}
        </Button>
      </div>
    </div>
  );
};
