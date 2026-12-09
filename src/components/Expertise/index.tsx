import { MilestoneType } from "@/interfaces/milestone";
import { MILESTONE_CONFIGS } from "@/lib/milestones";
import { cn } from "@/utils";
import { useTranslations } from "next-intl";

const listClass = "list-disc pl-4 space-y-1";
const highlightClass =
  "text-[var(--expertise-highlight)] bg-transparent font-bold px-[2px] rounded";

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
