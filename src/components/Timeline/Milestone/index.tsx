"use client";

import { MilestoneType } from "@/interfaces/milestone";
import { getMonthAndYear } from "@/utils/get-month-and-year";
import { AnimatePresence, motion } from "motion/react";
import { useTimeline } from "./useMilestone";
import { X } from "lucide-react";

export const Milestone = ({
  milestone,
  isLast,
}: {
  milestone: MilestoneType;
  isLast: boolean;
}) => {
  const { ref, refModal, inView, active, setActive, id } = useTimeline();

  return (
    <>
      <AnimatePresence>
        {active ? (
          <div className="fixed inset-0 z-100 grid place-items-center p-4">
            <motion.div
              layoutId={`card-${milestone.title}-${id}`}
              ref={refModal}
              className="scrollbar- relative flex h-full w-full scrollbar-thumb-primary/40 scrollbar-track-transparent flex-col overflow-y-auto rounded-xl border bg-background shadow-2xl hover:scrollbar-thumb-primary/60 md:h-fit"
            >
              <motion.button
                key={`button-${milestone.title}-${id}`}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.05 } }}
                className="absolute top-4 right-4 z-101 flex h-8 w-8 items-center justify-center rounded-full bg-background shadow-lg"
                onClick={() => setActive(false)}
              >
                <X />
              </motion.button>
              <div className="p-6 md:p-6">
                <div className="mb-6 flex flex-col items-start justify-between gap-4 md:flex-row">
                  <div className="flex-1">
                    <motion.h3
                      layoutId={`title-${milestone.title}-${id}`}
                      className="mb-2 text-2xl font-bold"
                    >
                      {milestone.title}
                    </motion.h3>
                    <motion.p
                      layoutId={`company-${milestone.company}-${id}`}
                      className="mb-2 text-lg text-muted-foreground"
                    >
                      {milestone.company}
                    </motion.p>
                    <motion.p
                      layoutId={`dates-${milestone.title}-${id}`}
                      className="text-sm text-muted-foreground"
                    >
                      {getMonthAndYear(milestone.startDate)}
                      {milestone?.endDate &&
                        " - " + getMonthAndYear(milestone?.endDate)}
                    </motion.p>
                  </div>
                </div>

                <motion.div
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                >
                  {milestone.description && (
                    <div className="text-base leading-relaxed">
                      {milestone.description}
                    </div>
                  )}
                </motion.div>
              </div>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>

      <motion.div
        layoutId={`card-${milestone.title}-${id}`}
        className="relative w-full"
      >
        <div
          ref={ref}
          className={`flex w-full items-start transition-all duration-1000 ${inView ? "opacity-100" : "opacity-0"}`}
          style={{ minHeight: 80 }}
        >
          <div className="mr-4 flex flex-col items-center justify-center pl-1">
            <div
              className={`flex h-4 w-4 items-center justify-center rounded-full bg-primary transition-transform duration-500 ${inView ? "scale-100" : "scale-0"}`}
            >
              <div className="h-1 w-1 rounded-full bg-secondary" />
            </div>
            {!isLast && (
              <div
                className={`w-1 flex-1 origin-top bg-border transition-transform duration-1000 ${inView ? "scale-y-100" : "scale-y-0"}`}
              />
            )}
          </div>

          <div
            onClick={() => setActive(true)}
            className={`w-full cursor-pointer rounded-lg border p-4 transition-all duration-300 hover:scale-99 hover:shadow-lg ${inView ? "translate-x-0 opacity-100" : "-translate-x-5 opacity-0"}`}
          >
            <motion.p
              layoutId={`dates-${milestone.title}-${id}`}
              className="mb-2 text-sm text-muted-foreground"
            >
              {getMonthAndYear(milestone.startDate)}
              {milestone?.endDate &&
                " - " + getMonthAndYear(milestone?.endDate)}
            </motion.p>
            <motion.h4
              layoutId={`title-${milestone.title}-${id}`}
              className="mb-1 text-lg font-bold"
            >
              {milestone.title}
            </motion.h4>
            <motion.p
              layoutId={`company-${milestone.company}-${id}`}
              className="text-base text-muted-foreground"
            >
              {milestone.company}
            </motion.p>
          </div>
        </div>
      </motion.div>
    </>
  );
};
