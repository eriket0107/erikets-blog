import { Box } from "@/components/Box";
import { PageWrapper } from "@/components/PageWrapper";
import { Typography } from "@/components/Typography";
import { getTranslations } from "next-intl/server";
import { SetupExplorer } from "./components/SetupExplorer";
import { SetupSuggestionBanner } from "./components/SetupSuggestionBanner";

export const Setup = async () => {
  const t = await getTranslations("SetupPage");

  return (
    <PageWrapper>
      <Box
        as="section"
        direction="col"
        width="full"
        height="auto"
        className="animate-fade-in-fast z-10 px-4 pt-4 md:pt-10"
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
        aria-label={t("filter_aria_label")}
        className="animate-fade-in-slow z-10 w-full px-4"
      >
        <SetupExplorer />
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
