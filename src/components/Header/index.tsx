import { Box } from "@/components/Box";

import { Navbar } from "@/components/Navbar";
import { BurgerMenu } from "@/components/BurgerMenu";
import { Logo } from "@/components/Logo";
import { QuickConfigMini } from "../QuickConfigButton";

export const Header = () => {
  return (
    <Box
      as="header"
      justify="between"
      align="center"
      className={
        "header animate-fade-in fixed inset-x-0 top-0 z-[100] mx-auto flex-row border-b-1 bg-background/30 p-6 shadow shadow-accent backdrop-blur-md"
      }
      aria-label="Header of screen"
      data-testid="header-box"
      height="100px"
    >
      <Logo />

      <div className="flex items-center justify-end gap-4">
        <Navbar />
        <QuickConfigMini />
      </div>
      <BurgerMenu />
    </Box>
  );
};
