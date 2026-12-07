import type { LucideIcon } from 'lucide-react';
import {
  Briefcase,
  FolderGit2,
  Home,
  Mail,
  Sparkles,
  Terminal,
  User,
} from 'lucide-react';

export type AppId =
  | 'welcome'
  | 'projects'
  | 'about'
  | 'experience'
  | 'terminal'
  | 'contact'
  | 'bouquet';

export interface AppDefinition {
  id: AppId;
  title: string;
  shortLabel: string;
  icon: LucideIcon;
  accentClass: string;
  defaultPos: { x: number; y: number };
  defaultSize: { w: number; h: number };
  minSize: { w: number; h: number };
}

export const APPS: AppDefinition[] = [
  {
    id: 'welcome',
    title: 'Overview — Danial Danny',
    shortLabel: 'Home',
    icon: Home,
    accentClass: 'text-emerald-400',
    defaultPos: { x: 175, y: 58 },
    defaultSize: { w: 920, h: 615 },
    minSize: { w: 560, h: 420 },
  },
  {
    id: 'projects',
    title: 'Projects Explorer — dani-danial',
    shortLabel: 'Projects',
    icon: FolderGit2,
    accentClass: 'text-emerald-400',
    defaultPos: { x: 155, y: 52 },
    defaultSize: { w: 920, h: 610 },
    minSize: { w: 540, h: 380 },
  },
  {
    id: 'about',
    title: 'About Me — Danial Danny',
    shortLabel: 'About',
    icon: User,
    accentClass: 'text-cyan-400',
    defaultPos: { x: 225, y: 64 },
    defaultSize: { w: 720, h: 590 },
    minSize: { w: 460, h: 360 },
  },
  {
    id: 'experience',
    title: 'Experience & Education — Danial Danny',
    shortLabel: 'Experience',
    icon: Briefcase,
    accentClass: 'text-amber-400',
    defaultPos: { x: 205, y: 58 },
    defaultSize: { w: 820, h: 610 },
    minSize: { w: 500, h: 380 },
  },
  {
    id: 'terminal',
    title: 'Terminal — danial@workstation',
    shortLabel: 'Terminal',
    icon: Terminal,
    accentClass: 'text-emerald-300',
    defaultPos: { x: 310, y: 120 },
    defaultSize: { w: 690, h: 450 },
    minSize: { w: 420, h: 260 },
  },
  {
    id: 'contact',
    title: 'Contact & Socials',
    shortLabel: 'Contact',
    icon: Mail,
    accentClass: 'text-sky-400',
    defaultPos: { x: 290, y: 84 },
    defaultSize: { w: 640, h: 565 },
    minSize: { w: 420, h: 380 },
  },
  {
    id: 'bouquet',
    title: 'ASCII Bouquet — Live Demo',
    shortLabel: 'Bouquet',
    icon: Sparkles,
    accentClass: 'text-fuchsia-400',
    defaultPos: { x: 340, y: 60 },
    defaultSize: { w: 560, h: 585 },
    minSize: { w: 380, h: 420 },
  },
];

export function getApp(id: AppId): AppDefinition {
  const found = APPS.find((a) => a.id === id);
  if (!found) throw new Error(`Unknown app: ${id}`);
  return found;
}
