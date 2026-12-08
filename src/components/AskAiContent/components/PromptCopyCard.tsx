"use client";

import { Check, Copy } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";

interface PromptCopyCardProps {
  prompt: string;
  isCopied: boolean;
  onCopy: () => void;
}

export const PromptCopyCard = ({
  prompt,
  isCopied,
  onCopy,
}: PromptCopyCardProps) => {
  const t = useTranslations("AboutPage");

  return (
    <div className="relative rounded-md border border-border/70 bg-slate-100/70 p-4 pt-12 sm:pt-4 sm:pr-28 dark:bg-gray-900/50">
      <p className="font-mono text-xs/relaxed wrap-anywhere text-muted-foreground">
        {prompt}
      </p>
      <Button
        type="button"
        variant="interactive"
        size="sm"
        onClick={onCopy}
        className="absolute top-3 right-3 h-auto bg-background/80 px-2.5 py-1 text-xs hover:translate-y-0"
      >
        {isCopied ? (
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
  );
};
