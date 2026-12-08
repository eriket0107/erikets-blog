"use client";

import { Check, Copy } from "lucide-react";
import { isValidElement } from "react";
import { useCopyToClipboard } from "@/hooks/useCopyToClipboard";
import { cn } from "@/utils";
import { Button } from "../ui/button";

interface CopyButtonProps {
  clipboard: React.ReactNode;
}

const extractClipboardText = (clipboard: React.ReactNode): string => {
  if (isValidElement(clipboard)) {
    return (clipboard.props as { children: string }).children;
  }
  if (typeof clipboard === "string") {
    return clipboard;
  }
  return "";
};

export const CopyButton = ({ clipboard }: CopyButtonProps) => {
  const { isCopied, copy } = useCopyToClipboard({
    onError: (error) => console.error("Failed to copy text: ", error),
  });

  const handleCopy = () => copy(extractClipboardText(clipboard));

  return (
    <Button
      onClick={handleCopy}
      variant={"ghost"}
      className={cn(
        "absolute top-4 right-4 h-auto p-0! text-foreground",
        !isCopied ? "cursor-copy" : "cursor-pointer",
      )}
      disabled={isCopied}
    >
      {isCopied ? <Check /> : <Copy />}
    </Button>
  );
};
