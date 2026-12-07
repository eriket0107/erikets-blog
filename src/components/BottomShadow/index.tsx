import { cn } from "@/utils";

export const BottomShadow = ({ className }: { className?: string }) => {
  return (
    <div
      className={cn(
        "to-background/100 from-background/0 pointer-events-none fixed bottom-[50px] z-40 h-[50px] w-full bg-gradient-to-b",
        className,
      )}
    />
  );
};
