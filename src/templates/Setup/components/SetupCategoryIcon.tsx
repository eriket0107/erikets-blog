import {
  AppWindow,
  Bot,
  LayoutGrid,
  Monitor,
  Terminal,
  type LucideIcon,
} from "lucide-react";
import { SetupFilterKey } from "../models/setup";

const CATEGORY_ICON_MAP: Record<SetupFilterKey, LucideIcon> = {
  all: LayoutGrid,
  hardware: Monitor,
  workflow: Terminal,
  ai: Bot,
  apps: AppWindow,
};

interface SetupCategoryIconProps {
  category: SetupFilterKey;
  className?: string;
}

export const SetupCategoryIcon = ({
  category,
  className = "size-4",
}: SetupCategoryIconProps) => {
  const Icon = CATEGORY_ICON_MAP[category];
  return <Icon aria-hidden="true" className={className} />;
};
