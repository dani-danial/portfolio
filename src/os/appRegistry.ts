import type { LucideIcon } from 'lucide-react';
import {
  Briefcase,
  FolderGit2,
  Mail,
  Sparkles,
  Terminal,
  User,
} from 'lucide-react';

export type AppId =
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
    id: 'projects',
    title: 'Projects Explorer — dani-danial',
    shortLabel: 'Projects',
    icon: FolderGit2,
    accentClass: 'text-emerald-400',
    defaultPos: { x: 165, y: 54 },
    defaultSize: { w: 860, h: 555 },
    minSize: { w: 540, h: 380 },
  },
  {
    id: 'about',
    title: 'About Me — Danial Danny',
    shortLabel: 'About',
    icon: User,
    accentClass: 'text-cyan-400',
    defaultPos: { x: 225, y: 74 },
    defaultSize: { w: 680, h: 535 },
    minSize: { w: 460, h: 360 },
  },
  {
    id: 'experience',
    title: 'Experience & Education',
    shortLabel: 'Resume',
    icon: Briefcase,
    accentClass: 'text-amber-400',
    defaultPos: { x: 265, y: 88 },
    defaultSize: { w: 680, h: 520 },
    minSize: { w: 460, h: 360 },
  },
  {
    id: 'terminal',
    title: 'Terminal — danial@workstation',
    shortLabel: 'Terminal',
    icon: Terminal,
    accentClass: 'text-emerald-300',
    defaultPos: { x: 520, y: 235 },
    defaultSize: { w: 630, h: 395 },
    minSize: { w: 420, h: 260 },
  },
  {
    id: 'contact',
    title: 'Contact & Socials',
    shortLabel: 'Contact',
    icon: Mail,
    accentClass: 'text-sky-400',
    defaultPos: { x: 325, y: 110 },
    defaultSize: { w: 560, h: 495 },
    minSize: { w: 420, h: 380 },
  },
  {
    id: 'bouquet',
    title: 'ASCII Bouquet — Live App',
    shortLabel: 'Bouquet',
    icon: Sparkles,
    accentClass: 'text-fuchsia-400',
    defaultPos: { x: 350, y: 66 },
    defaultSize: { w: 540, h: 565 },
    minSize: { w: 380, h: 420 },
  },
];

export function getApp(id: AppId): AppDefinition {
  const found = APPS.find((a) => a.id === id);
  if (!found) throw new Error(`Unknown app: ${id}`);
  return found;
}
