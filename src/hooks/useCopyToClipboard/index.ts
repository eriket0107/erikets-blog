import { useCallback, useEffect, useRef, useState } from "react";

export type CopyStatus = "idle" | "copying" | "copied" | "error";

export interface UseCopyToClipboardOptions {
  durationMs?: number;
  onError?: (error: unknown) => void;
}

const DEFAULT_RESET_DURATION_MS = 2000;

/**
 * Manages clipboard copy operations with in-flight guarding, timed status feedback,
 * and automatic unmount/timer cleanup.
 */
export const useCopyToClipboard = (options: UseCopyToClipboardOptions = {}) => {
  const { durationMs = DEFAULT_RESET_DURATION_MS, onError } = options;
  const [status, setStatus] = useState<CopyStatus>("idle");
  const isMountedRef = useRef(true);
  const isCopyingRef = useRef(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const onErrorRef = useRef(onError);

  useEffect(() => {
    onErrorRef.current = onError;
  }, [onError]);

  const clearResetTimer = useCallback(() => {
    if (timeoutRef.current !== null) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      clearResetTimer();
    };
  }, [clearResetTimer]);

  const scheduleReset = useCallback(() => {
    clearResetTimer();
    timeoutRef.current = setTimeout(() => {
      timeoutRef.current = null;
      if (isMountedRef.current) {
        setStatus("idle");
      }
    }, durationMs);
  }, [clearResetTimer, durationMs]);

  const copy = useCallback(
    async (source: string | (() => Promise<string> | string)) => {
      if (isCopyingRef.current) return false;

      clearResetTimer();
      isCopyingRef.current = true;
      setStatus("copying");

      try {
        const text = typeof source === "function" ? await source() : source;
        await navigator.clipboard.writeText(text);

        if (isMountedRef.current) {
          setStatus("copied");
          scheduleReset();
        }
        return true;
      } catch (error) {
        if (onErrorRef.current) {
          onErrorRef.current(error);
        } else {
          console.error("Failed to copy to clipboard:", error);
        }

        if (isMountedRef.current) {
          setStatus("error");
          scheduleReset();
        }
        return false;
      } finally {
        isCopyingRef.current = false;
      }
    },
    [clearResetTimer, scheduleReset],
  );

  return {
    status,
    isCopying: status === "copying",
    isCopied: status === "copied",
    hasError: status === "error",
    copy,
  };
};
