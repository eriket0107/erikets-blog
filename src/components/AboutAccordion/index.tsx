"use client";
import Image from "next/image";
import { Timeline } from "@/components/Timeline";
import { Bot, ExternalLink, Milestone, Wrench } from "lucide-react";
import {
  Accordion as AccordionDefault,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { STACK_CATEGORIES, getSortedCategoryItems } from "@/constants/Stack";

import { useTranslations } from "next-intl";
import { useCallback, useEffect, useRef, useState } from "react";
import { Badge } from "../ui/badge";
import { Typography } from "../Typography";
import { Link } from "../Link";
import { AskAiContent } from "@/components/AskAiContent";
import { useOutsideClick } from "@/hooks/useOutsideClick";

export const AboutAccordion = () => {
  const t = useTranslations("AboutPage");
  const tStack = useTranslations("stack");
  const accordionRef = useRef<HTMLDivElement>(null);

  const [accordionValue, setAccordionValue] = useState<string>("");

  const handleCloseAccordion = useCallback(() => {
    setAccordionValue("");
  }, []);

  useOutsideClick(accordionRef, handleCloseAccordion);

  useEffect(() => {
    if (!accordionValue || !accordionRef.current) return;

    const timer = setTimeout(() => {
      accordionRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 200);

    return () => clearTimeout(timer);
  }, [accordionValue]);

  return (
    <AccordionDefault
      type="single"
      collapsible
      className="animate-fade-in-slow w-full scroll-mt-28 px-4 text-primary"
      aria-label="Professional information sections"
      value={accordionValue}
      onValueChange={setAccordionValue}
      ref={accordionRef}
    >
      <AccordionItem value="ask-ai">
        <AccordionTrigger
          className="cursor-pointer text-2xl transition-all transition-discrete hover:scale-98"
          id="ask-ai"
          aria-describedby="ask-ai-description"
        >
          <div className="flex gap-2">
            <Bot aria-hidden="true" size={30} />
            {t("ask_ai_title")}
          </div>
        </AccordionTrigger>
        <AccordionContent
          className="flex flex-col gap-4"
          id="ask-ai-description"
          role="region"
          aria-label={t("ask_ai_title")}
        >
          <AskAiContent />
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="career">
        <AccordionTrigger
          className="cursor-pointer text-2xl transition-all transition-discrete hover:scale-98"
          id="milestones"
          aria-describedby="milestones-description"
        >
          <div className="flex gap-2">
            <Milestone aria-hidden="true" size={30} />
            {t("career")}
          </div>
        </AccordionTrigger>
        <AccordionContent
          className="flex flex-col gap-4 text-balance"
          id="milestones-description"
          role="region"
          aria-label="Career milestones and achievements"
        >
          <Timeline />
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="toolset">
        <AccordionTrigger
          className="cursor-pointer text-2xl transition-all transition-discrete hover:scale-98"
          id="technologies"
          aria-describedby="toolset-description"
        >
          <div className="flex gap-2">
            <Wrench aria-hidden="true" size={30} />
            {t("technologies")}
          </div>
        </AccordionTrigger>
        <AccordionContent
          className="flex flex-col gap-4 text-balance"
          id="stack-description"
          role="region"
          aria-label="Technical skills and tools"
        >
          {Object.entries(STACK_CATEGORIES).map(([category, keys]) => {
            const items = getSortedCategoryItems(keys);
            if (!items.length) return null;

            return (
              <div key={category} className="cursor-default">
                <Typography.H4 className="mb-2 text-lg font-bold text-accent-foreground">
                  {tStack(`category.${category}`)}
                </Typography.H4>
                <div className="flex flex-wrap gap-2">
                  {items.map((item) => (
                    <Badge
                      key={item.name}
                      className="gap-2 border border-accent bg-gray-200 px-4 py-2 text-accent-foreground transition-all hover:scale-95 dark:bg-background"
                    >
                      <Image
                        src={item.src}
                        width={15}
                        height={15}
                        alt={item.name}
                      />
                      <Typography.Small>{item.name}</Typography.Small>
                    </Badge>
                  ))}
                </div>
              </div>
            );
          })}
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="resume">
        <AccordionTrigger
          className="cursor-pointer text-2xl transition-all transition-discrete hover:scale-98"
          hasChevron={false}
          id="resume"
          aria-label="Download Erik's resume"
        >
          <Link
            prefetch
            href="/resume"
            target="_blank"
            className="flex gap-2"
            aria-label="Erik Oliveira's CV/Resume as PDF"
          >
            <ExternalLink aria-hidden="true" size={30} />
            Resume
          </Link>
        </AccordionTrigger>
      </AccordionItem>
    </AccordionDefault>
  );
};
