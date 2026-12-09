import enMessages from "../../../messages/en.json";
import { SOCIAL_PROFILES } from "@/constants/socialProfiles";
import { formatMilestonesMarkdown } from "@/lib/milestones";

const GOOGLE_DOC_ID_REGEX =
  /^https:\/\/docs\.google\.com\/document\/d\/([a-zA-Z0-9_-]+)/;
const EMAIL_REGEX = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;

export const extractGoogleDocExportUrl = (
  url?: string,
  format: "md" | "txt" = "md",
): string | null => {
  const match = url?.trim().match(GOOGLE_DOC_ID_REGEX);
  return match?.[1]
    ? `https://docs.google.com/document/d/${match[1]}/export?format=${format}`
    : null;
};

export const sanitizeResumeText = (rawText: string): string =>
  rawText
    .replace(/^\uFEFF/, "")
    .replace(/\r\n/g, "\n")
    .replace(EMAIL_REGEX, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

export const fetchExternalResume = async (
  resumeUrl = process.env.NEXT_PUBLIC_RESUME_URL,
  fetcher: typeof fetch = fetch,
): Promise<string | null> => {
  const exportUrl = extractGoogleDocExportUrl(resumeUrl, "md");
  if (!exportUrl) return null;

  try {
    const response = await fetcher(exportUrl, {
      redirect: "follow",
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return null;

    const contentType = response.headers.get("content-type") ?? "";
    const text = await response.text();
    if (
      contentType.includes("text/html") ||
      /^\s*<(!doctype|html)/i.test(text)
    ) {
      return null;
    }

    return sanitizeResumeText(text) || null;
  } catch {
    return null;
  }
};

export const buildLlmsTxt = async (options?: {
  resumeUrl?: string;
  fetcher?: typeof fetch;
}): Promise<string> => {
  const resumeUrl = options?.resumeUrl ?? process.env.NEXT_PUBLIC_RESUME_URL;
  const exportUrl = extractGoogleDocExportUrl(resumeUrl, "md");
  const cv = await fetchExternalResume(resumeUrl, options?.fetcher);

  const years = Math.max(1, new Date().getFullYear() - 2022);
  const intro = enMessages.AboutPage.introduction.replace(
    "<years></years>",
    String(years),
  );

  const careerMilestones = formatMilestonesMarkdown(enMessages.Milestones);

  const body = cv
    ? cv
    : [
        `> ${enMessages.AboutPage.role} Based in Braga, Portugal. ${intro}`,
        "",
        "## Career Experience",
        "",
        careerMilestones,
      ].join("\n");

  const links = [
    ...SOCIAL_PROFILES.map((link) => `- [${link.title}](${link.href})`),
    "- [About](/en/about)",
    "- [Resume](/en/resume)",
    ...(exportUrl ? [`- [CV Source (Markdown)](${exportUrl})`] : []),
  ];

  return [
    "# Erik Oliveira — Coffee & Vanilla Code",
    "",
    body,
    "",
    "## Links",
    ...links,
    "",
  ].join("\n");
};
