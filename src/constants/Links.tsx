import { ILink } from "@/interfaces/link";
import { SOCIAL_PROFILES } from "@/constants/socialProfiles";
import {
  BookUser,
  Home,
  User,
  Github,
  Linkedin,
  // Settings2,
} from "lucide-react";

const homeIcon = <Home size={16} className="text-current" />;
const blogIcon = <BookUser size={16} className="text-current" />;
const aboutIcon = <User size={16} className="text-current" />;
const githubIcon = <Github className="h-[20px] w-[20px]" />;
const linkedinIcon = <Linkedin className="h-[20px] w-[20px]" />;

type routesConfigKeyType = "home" | "about" | "blog";

export const getRoutesConfig = (t: (key: routesConfigKeyType) => string) =>
  [
    {
      href: "/",
      icon: homeIcon,
      title: t("home"),
      label: "Navigate to Home page",
    },
    {
      href: "/about",
      icon: aboutIcon,
      title: t("about"),
      label: "Navigate to About page",
    },
    {
      href: "/blog",
      icon: blogIcon,
      title: t("blog"),
      label: "Navigate to Blog page",
    },

    // {
    //   href: "/setup",
    //   icon: <Settings2 size={20} className="text-primary" />,
    //   title: "Setup",
    //   label: "Navigate to Setup page",
    // },
  ] satisfies ILink[];

const SOCIAL_ICONS: Record<string, React.ReactNode> = {
  Github: githubIcon,
  LinkedIn: linkedinIcon,
};

export const socialLinks: ILink[] = SOCIAL_PROFILES.map((profile) => ({
  ...profile,
  icon: SOCIAL_ICONS[profile.title],
})) satisfies ILink[];
