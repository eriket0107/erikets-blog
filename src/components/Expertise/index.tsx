import { MilestoneType } from "@/interfaces/milestone";
import { cn } from "@/utils";
import { useTranslations } from "next-intl";

const listClass = "list-disc pl-4 space-y-1";
const highlightClass =
  "text-[var(--expertise-highlight)] bg-transparent font-bold px-[2px] rounded";

interface MilestoneConfig {
  id: number;
  key: string;
  startDate: string;
  endDate?: string;
  itemCount: number;
}

const MILESTONE_CONFIGS: MilestoneConfig[] = [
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

export const Expertise = (): MilestoneType[] => {
  const t = useTranslations("Milestones");

  const renderDescription = (milestoneKey: string, itemCount: number) => (
    <ul className={cn(listClass)}>
      {Array.from({ length: itemCount }, (_, index) => {
        const itemKey = `${milestoneKey}.item${index + 1}`;
        return (
          <li key={itemKey}>
            {t.rich(itemKey, {
              strong: (chunks) => (
                <strong className={highlightClass}>{chunks}</strong>
              ),
            })}
          </li>
        );
      })}
    </ul>
  );

  return MILESTONE_CONFIGS.map(
    ({ id, key, startDate, endDate, itemCount }) => ({
      id,
      title: t(`${key}.title`),
      company: t(`${key}.company`),
      startDate,
      endDate: endDate ?? new Date().toISOString(),
      description: renderDescription(key, itemCount),
    }),
  );
};
