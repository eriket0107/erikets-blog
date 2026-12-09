import { MilestoneConfig, MilestoneKey } from "@/interfaces/milestone";
import { getMonthAndYear } from "@/utils/get-month-and-year";

export const MILESTONE_CONFIGS: readonly MilestoneConfig[] = [
  {
    id: 1,
    key: "ctw",
    startDate: "2026-10-06",
    itemCount: 3,
  },
  {
    id: 2,
    key: "multiplan",
    startDate: "2023-11-01",
    endDate: "2026-10-06",
    itemCount: 6,
  },
  {
    id: 3,
    key: "multiplan_jr",
    startDate: "2022-02-01",
    endDate: "2023-11-01",
    itemCount: 3,
  },
  {
    id: 4,
    key: "pepsico",
    startDate: "2024-07-01",
    endDate: "2025-09-30",
    itemCount: 3,
  },
  {
    id: 5,
    key: "neurogram",
    startDate: "2024-04-01",
    endDate: "2024-09-30",
    itemCount: 3,
  },
];

/**
 * Sorts career milestones newest-first, treating entries without an `endDate`
 * (ongoing roles) as most recent.
 */
export const sortMilestonesByEndDateDesc = <
  T extends { endDate?: string | null },
>(
  milestones: readonly T[],
): T[] =>
  [...milestones].sort((a, b) =>
    (b.endDate || "9999").localeCompare(a.endDate || "9999"),
  );

/**
 * Converts `<strong>` tags in milestone rich-text strings into Markdown bold.
 */
export const formatRichTextToMarkdown = (text: string): string =>
  text.replaceAll("<strong>", "**").replaceAll("</strong>", "**").trim();

/**
 * Formats a milestone date span using `MM/YYYY` and `Present` for ongoing roles.
 */
export const formatMilestoneDateRange = (
  startDate: string,
  endDate?: string | null,
): string => {
  const start = getMonthAndYear(startDate);
  const end = endDate ? getMonthAndYear(endDate) : "Present";
  return `${start} - ${end}`;
};

type MilestoneMessageEntry = Record<string, string>;

/**
 * Formats structured milestone entries from translation messages into Markdown
 * sections ordered reverse-chronologically.
 */
export const formatMilestonesMarkdown = (
  milestonesMessages: Record<MilestoneKey, MilestoneMessageEntry>,
  configs: readonly MilestoneConfig[] = MILESTONE_CONFIGS,
): string => {
  const sorted = sortMilestonesByEndDateDesc(configs);

  return sorted
    .map(({ key, startDate, endDate, itemCount }) => {
      const entry = milestonesMessages[key];
      const dateRange = formatMilestoneDateRange(startDate, endDate);
      const heading = `### ${entry.title} — ${entry.company} (${dateRange})`;

      const bullets = Array.from({ length: itemCount }, (_, index) => {
        const raw = entry[`item${index + 1}`];
        return raw ? `- ${formatRichTextToMarkdown(raw)}` : null;
      }).filter((line): line is string => Boolean(line));

      return [heading, ...bullets].join("\n");
    })
    .join("\n\n");
};
