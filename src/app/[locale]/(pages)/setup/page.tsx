import { getTranslations } from "next-intl/server";
import { Setup as SetupTemplate } from "@/templates/Setup";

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

const Setup = async () => {
  return <SetupTemplate />;
};

export default Setup;
