import { getTranslations } from "next-intl/server";
import { Box } from "@/components/Box";
import { PageWrapper } from "@/components/PageWrapper";
import { Typography } from "@/components/Typography";
import { SetupExplorer } from "./components/SetupExplorer";
import { SetupSuggestionBanner } from "./components/SetupSuggestionBanner";
import { SETUP_CATEGORIES, SETUP_ITEMS } from "./constants/setup";
import { SetupFilterKey, SetupLabels } from "./models/setup";
import {
  parseSetupItemMessages,
  resolveSetupGroups,
} from "./utils/setupFilters";

interface SetupProps {
  initialFilter?: SetupFilterKey;
}

export const Setup = async ({
  initialFilter = "hardware",
}: SetupProps = {}) => {
  const t = await getTranslations("SetupPage");
  const itemMessages = parseSetupItemMessages(t.raw("items"));

  const groups = resolveSetupGroups({
    items: SETUP_ITEMS,
    categories: SETUP_CATEGORIES,
    itemMessages,
    getCategoryTitle: (category) => t(`categories.${category}.title`),
    getSubgroupTitle: (subgroup) => t(`subgroups.${subgroup}`),
    getSpecsLabel: (count) => t("view_specs", { count }),
    getOpenLinkAriaLabel: (name) => t("open_link_aria", { name }),
  });

  const labels: SetupLabels = {
    filterAriaLabel: t("filter_aria_label"),
    allFilterLabel: t("filters.all"),
    filterLabels: {
      hardware: t("filters.hardware"),
      apps: t("filters.apps"),
      ai: t("filters.ai"),
      workflow: t("filters.workflow"),
    },
    usageLabel: t("usage_label"),
    whyLabel: t("why_label"),
    emptyStateLabel: t("empty_state"),
  };

  return (
    <PageWrapper>
      <Box
        as="section"
        direction="col"
        width="full"
        height="auto"
        className="animate-fade-in-fast z-10 px-4 pt-3 md:pt-8"
        gap="2"
      >
        <Typography.H2
          id="setup-heading"
          className="text-gradient pb-0 text-3xl sm:text-4xl md:text-5xl"
        >
          {t("title")}
        </Typography.H2>

        <Typography.P
          spacingTop={false}
          className="max-w-2xl text-base/relaxed text-muted-foreground md:text-lg/relaxed"
        >
          {t("subtitle")}
        </Typography.P>
      </Box>

      <section
        aria-label={labels.filterAriaLabel}
        className="animate-fade-in-slow z-10 w-full px-4"
      >
        <SetupExplorer
          groups={groups}
          labels={labels}
          activeFilter={initialFilter}
        />
      </section>

      <section className="animate-fade-in-slow z-10 w-full px-4">
        <SetupSuggestionBanner
          title={t("suggestions_callout.title")}
          description={t("suggestions_callout.description")}
        />
      </section>
    </PageWrapper>
  );
};
