import { cn } from "@/utils";

export const BottomShadow = ({ className }: { className?: string }) => {
  return (
    <div
      className={cn(
        "pointer-events-none fixed bottom-[50px] z-40 h-[50px] w-full bg-gradient-to-b from-background/0 to-background/100",
        className,
      )}
    />
  );
};
