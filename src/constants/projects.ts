import {
  Beer,
  Wallet,
  LayoutTemplate,
  Dices,
  Gamepad2,
  PawPrint,
  BriefcaseBusiness,
  type LucideIcon,
} from "lucide-react";

type SelectedProject = {
  name: string;
  stack: string[];
  description: string;
  link: string;
  linkText?: string;
  /** Source code, when `link` goes to a live site. */
  repo?: string;
  icon: LucideIcon;
};

export const SELECTED_PROJECTS: SelectedProject[] = [
  {
    name: "Job Saver",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle", "Gemini API"],
    description:
      "Job-hunt tracker that fetches new offers every day, reads job postings from a link and writes cover letters with AI. The demo works without an account.",
    link: "https://jobsaving.vercel.app/demo",
    linkText: "Try the demo",
    repo: "https://github.com/KondyKox/job-saver",
    icon: BriefcaseBusiness,
  },
  {
    name: "Flaszkopedia",
    stack: ["Next.js", "MongoDB", "NextAuth"],
    description:
      "Price-comparison app for vodka across Polish retailers, built for SEO with SSR.",
    link: "https://github.com/orgs/Flaszkopedia/repositories",
    icon: Beer,
  },
  {
    name: "Wydatkonator",
    stack: ["React", "TypeScript", "Supabase", "Tailwind"],
    description: "Personal finance and work-shift tracking app.",
    link: "https://wydatkonator.vercel.app/",
    icon: Wallet,
  },
  {
    name: "Roblox Horse Game",
    stack: ["roblox-ts", "Rojo"],
    description: "Ranch/collecting simulation game.",
    link: "https://github.com/KondyDev/roblox-horses-game",
    icon: PawPrint,
  },
  {
    name: "roblox-ts-template",
    stack: ["TypeScript", "Rojo", "Open Source"],
    description:
      "Starter template for Roblox games in TypeScript, used by other developers.",
    link: "https://github.com/KondyDev/roblox-ts-template",
    icon: LayoutTemplate,
  },
];

export const OTHER_PROJECTS = [
  {
    name: "Alkopoly",
    description: "Monopoly meets alcohol, built with TypeScript + React.",
    icon: Dices,
  },
  {
    name: "graboga.pl",
    description: "Card game, JS.",
    icon: Gamepad2,
  },
];
