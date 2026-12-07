import { Box } from "@/components/Box";
import { Typography } from "@/components/Typography";

import ProfileImage from "@/assets/profile-erik.webp";
import { AboutAccordion } from "@/components/AboutAccordion";
import { AnimatedNumber } from "@/components/AnimatedNumber";
import { PageWrapper } from "@/components/PageWrapper";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Emojis } from "@/constants/emojis";
import Image from "next/image";
import { Location } from "@/components/Location";
import { getTranslations } from "next-intl/server";

export const About = async () => {
  const t = await getTranslations("AboutPage");
  const now = new Date();
  const birthDate = new Date("1998/07/01");
  const currentAge =
    now.getFullYear() -
    birthDate.getFullYear() -
    (now.getMonth() < birthDate.getMonth() ||
      (now.getMonth() === birthDate.getMonth() &&
        now.getDate() < birthDate.getDate())
      ? 1
      : 0);
  const currentYear = now.getFullYear();

  return (
    <PageWrapper>
      <Box
        as="section"
        width="full"
        height="auto"
        className="animate-fade-in-slow z-10 px-4 pt-4 md:pt-10"
        gap="4"
      >
        <div className="grid w-full grid-cols-[115px_1fr] items-center gap-x-4 gap-y-5 md:grid-cols-[330px_1fr] md:items-start md:gap-x-8 md:gap-y-4">
          <div className="md:row-span-2">
            <Image
              alt="Erik Oliveira's profile picture"
              src={ProfileImage.src}
              className="border-accent-foreground block aspect-[115/140] rounded-md border-2 object-cover md:hidden"
              width={115}
              height={140}
            />
            <Image
              alt="Erik Oliveira's profile picture"
              src={ProfileImage.src}
              className="border-accent-foreground hidden rounded-md border-2 object-cover md:block"
              width={330}
              height={300}
            />
          </div>

          <div className="min-w-0">
            <Typography.H2
              id="profile-heading"
              className="text-gradient text-3xl sm:text-4xl md:text-6xl"
            >
              Erik Oliveira,{" "}
              <AnimatedNumber
                value={currentAge}
                className="text-2xl sm:text-3xl md:text-5xl"
              />
              <Tooltip>
                <TooltipTrigger asChild>
                  <Emojis.Coffee className="ml-3 md:ml-4" />
                </TooltipTrigger>
                <TooltipContent>{t("curiosity")}</TooltipContent>
              </Tooltip>
            </Typography.H2>

            <Typography.H4 className="text-accent-foreground text-lg sm:text-xl md:text-3xl">
              {t("role")}
            </Typography.H4>
            <Location />
          </div>

          <div className="col-span-2 flex flex-col gap-4 md:col-span-1 md:col-start-2">
            <Typography.P
              spacingTop={false}
              className="text-accent-foreground space-0 p-0 text-lg"
            >
              {t.rich("introduction", {
                br: () => <br />,
                years: () => <strong>{currentYear - 2022}</strong>,
              })}
            </Typography.P>
            <Typography.P
              spacingTop={false}
              className="text-accent-foreground max-w-full text-lg"
            >
              {t("professional_summary")}
            </Typography.P>
          </div>
        </div>
      </Box>
      <AboutAccordion />
    </PageWrapper>
  );
};
