import { ReactNode } from "react";
import { Box } from "@/components/Box";

export const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <Box
      as="main"
      display="flex"
      direction="col"
      align="center"
      height="auto"
      className="screen-layout relative min-h-dvh text-primary dark:text-primary-foreground"
    >
      {children}
    </Box>
  );
};
