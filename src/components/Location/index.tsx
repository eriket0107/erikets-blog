import { MapPin } from "lucide-react";
import { Typography } from "../Typography";
import { getTranslations } from "next-intl/server";

export const Location = async () => {
  const t = await getTranslations("LocationComponent");
  return (
    <div className="relative flex w-fit items-center gap-2 px-0 py-3">
      <MapPin className="text-accent-foreground" size={16} />
      <Typography.P className="text-accent-foreground! mt-0! text-lg">
        {t("location")}
      </Typography.P>
    </div>
  );
};
