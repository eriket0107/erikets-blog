interface SetupSuggestionBannerProps {
  title: string;
  description: string;
}

export const SetupSuggestionBanner = ({
  title,
  description,
}: SetupSuggestionBannerProps) => {
  return (
    <div className="flex w-full flex-col gap-0.5 border-t border-border/50 pt-5">
      <p className="text-sm font-medium text-primary">{title}</p>
      <p className="text-xs/relaxed text-muted-foreground">{description}</p>
    </div>
  );
};
