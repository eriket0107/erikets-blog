import { Box } from "../Box";
import { Typography } from "../Typography";
import { NavLink } from "../NavLink";
import { socialLinks } from "@/constants/Links";
import { Emojis } from "@/constants/emojis";

export const Footer = () => {
  return (
    <Box
      as="footer"
      align="center"
      justify="between"
      className="fixed bottom-0 z-50 mx-auto mt-auto flex h-[50px] flex-row gap-10 border-t border-border/50 bg-background/80 p-3 px-6 backdrop-blur-md"
      aria-label="Footer of screen"
      data-testid="footer"
    >
      <Typography.Small className="w-[450px] text-muted-foreground md:w-full">
        by: Erik Oliveira ⓒ - <Emojis.BrazilFlag /> - {new Date().getFullYear()}
      </Typography.Small>
      <Box as="span" justify="end" className="w-auto" gap="5">
        {socialLinks.map((link) => (
          <NavLink
            link={link}
            key={link.href}
            isFooter
            target="_blank"
            className="flex flex-row items-center gap-1 border-b-1 border-b-transparent text-sm text-muted-foreground hover:border-b-muted-foreground"
          />
        ))}
      </Box>
    </Box>
  );
};
