import { ReactNode } from "react";
import { Box } from "@/components/Box";

export const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <Box
      as="main"
      display="flex"
      direction="col"
      align="center"
      className="screen-layout relative h-dvh overflow-auto text-primary dark:text-primary-foreground"
    >
      {children}
    </Box>
  );
};
