import { cn } from "@/utils";

export const BottomShadow = ({ className }: { className?: string }) => {
  return (
    <div
      className={cn(
        "pointer-events-none fixed inset-x-0 bottom-[50px] z-40 h-[50px] w-full bg-linear-to-b from-background/0 to-background",
        className,
      )}
    />
  );
};
