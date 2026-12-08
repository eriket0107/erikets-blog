"use client";

import { AlertCircle, Check, Copy, Loader2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import type { CopyStatus } from "@/hooks/useCopyToClipboard";
import { cn } from "@/utils";

interface CopyLlmsButtonProps {
  status: CopyStatus;
  onCopy: () => void;
}

interface CopyStatusViewConfig {
  Icon: typeof Copy;
  labelKey:
    | "copy_llms_txt"
    | "copying_llms_txt"
    | "copied_llms_txt"
    | "copy_llms_txt_error";
  iconClassName?: string;
  buttonClassName?: string;
}

const COPY_LLMS_STATUS_CONFIG: Record<CopyStatus, CopyStatusViewConfig> = {
  idle: {
    Icon: Copy,
    labelKey: "copy_llms_txt",
  },
  copying: {
    Icon: Loader2,
    labelKey: "copying_llms_txt",
    iconClassName: "animate-spin",
  },
  copied: {
    Icon: Check,
    labelKey: "copied_llms_txt",
    buttonClassName:
      "border-blue-500/60 bg-blue-500/10 text-blue-500 dark:border-blue-400/60 dark:bg-blue-500/15 dark:text-blue-400",
  },
  error: {
    Icon: AlertCircle,
    labelKey: "copy_llms_txt_error",
    buttonClassName:
      "border-destructive/60 text-destructive hover:border-destructive hover:text-destructive",
  },
};

export const CopyLlmsButton = ({ status, onCopy }: CopyLlmsButtonProps) => {
  const t = useTranslations("AboutPage");
  const { Icon, labelKey, iconClassName, buttonClassName } =
    COPY_LLMS_STATUS_CONFIG[status];

  return (
    <Button
      type="button"
      variant="interactive"
      size="sm"
      onClick={onCopy}
      disabled={status === "copying"}
      aria-live="polite"
      className={cn(buttonClassName)}
    >
      <Icon aria-hidden="true" className={cn("size-3.5", iconClassName)} />
      <span>{t(labelKey)}</span>
    </Button>
  );
};
