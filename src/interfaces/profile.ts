export type ProfileSource = "google-doc" | "milestones-fallback";

export type ResumeFallbackReason =
  | "missing_env"
  | "invalid_url"
  | `http_${number}`
  | "html_response"
  | "empty_body"
  | "timeout"
  | "network_error";

export type ExternalResumeResult =
  | { ok: true; content: string; exportUrl: string }
  | { ok: false; reason: ResumeFallbackReason; exportUrl: string | null };

export interface BuildLlmsTxtOptions {
  resumeUrl?: string;
  fetcher?: typeof fetch;
}

export interface LlmsProfileResult {
  body: string;
  source: ProfileSource;
  fallbackReason?: ResumeFallbackReason;
}
