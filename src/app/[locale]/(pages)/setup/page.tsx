import { getTranslations } from "next-intl/server";
import { Setup as SetupTemplate } from "@/templates/Setup";
import { parseSetupFilter } from "@/templates/Setup/utils/setupFilters";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "MetadataSetup" });

  return {
    title: {
      default: t("title"),
      template: "%s | Coffe & Vanilla Code",
    },
  };
}

const Setup = async ({
  searchParams,
}: {
  searchParams?: Promise<{ category?: string }>;
}) => {
  const resolvedSearchParams = await searchParams;
  const initialFilter = parseSetupFilter(resolvedSearchParams?.category);

  return <SetupTemplate initialFilter={initialFilter} />;
};

export default Setup;
