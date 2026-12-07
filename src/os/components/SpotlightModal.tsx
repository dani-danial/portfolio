import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Download,
  ExternalLink,
  FolderGit2,
  Linkedin,
  Mail,
  Search,
} from 'lucide-react';
import { PROFILE, PROJECTS } from '../../data/portfolio';
import { APPS, type AppId } from '../appRegistry';

interface SpotlightItem {
  id: string;
  label: string;
  sub: string;
  group: 'Apps' | 'Projects' | 'Quick Actions';
  keywords: string;
  onSelect: () => void;
  external?: boolean;
}

interface SpotlightModalProps {
  open: boolean;
  onClose: () => void;
  onOpenApp: (appId: AppId, projectId?: string) => void;
}

export function SpotlightModal({ open, onClose, onOpenApp }: SpotlightModalProps) {
  const [query, setQuery] = useState('');
  const [cursor, setCursor] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items = useMemo<SpotlightItem[]>(() => {
    const appItems: SpotlightItem[] = APPS.map((app) => ({
      id: `app-${app.id}`,
      label: app.shortLabel,
      sub: app.title,
      group: 'Apps',
      keywords: `${app.id} ${app.shortLabel} ${app.title}`.toLowerCase(),
      onSelect: () => {
        onOpenApp(app.id);
        onClose();
      },
    }));

    const projectItems: SpotlightItem[] = PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      label: p.title,
      sub: `${p.language} · ${p.tagline}`,
      group: 'Projects',
      keywords: `${p.title} ${p.repoName} ${p.language} ${p.stack.join(' ')} ${p.category}`.toLowerCase(),
      onSelect: () => {
        onOpenApp('projects', p.id);
        onClose();
      },
    }));

    const actionItems: SpotlightItem[] = [
      {
        id: 'act-resume',
        label: 'Download Resume PDF (CGPA 3.40)',
        sub: 'Muhammad-Danial-Danny-Resume.pdf',
        group: 'Quick Actions',
        keywords: 'resume cv pdf download cgpa 3.40',
        external: true,
        onSelect: () => {
          const a = document.createElement('a');
          a.href = PROFILE.resumeUrl;
          a.download = 'Muhammad-Danial-Danny-Resume.pdf';
          a.click();
          onClose();
        },
      },
      {
        id: 'act-email',
        label: 'Send Email to Danial',
        sub: PROFILE.email,
        group: 'Quick Actions',
        keywords: 'email mail contact hire danialdanny1413',
        external: true,
        onSelect: () => {
          window.open(`mailto:${PROFILE.email}`, '_blank');
          onClose();
        },
      },
      {
        id: 'act-linkedin',
        label: 'Open LinkedIn Profile',
        sub: PROFILE.linkedinHandle,
        group: 'Quick Actions',
        keywords: 'linkedin social profile network',
        external: true,
        onSelect: () => {
          window.open(PROFILE.linkedinUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'act-github',
        label: 'Open GitHub Profile',
        sub: 'github.com/dani-danial',
        group: 'Quick Actions',
        keywords: 'github code repos dani-danial',
        external: true,
        onSelect: () => {
          window.open(PROFILE.githubUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ];

    return [...actionItems, ...appItems, ...projectItems];
  }, [onOpenApp, onClose]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 10);
    return items.filter(
      (i) => i.label.toLowerCase().includes(q) || i.keywords.includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    setCursor(0);
    setTimeout(() => inputRef.current?.focus(), 10);
  }, [open]);

  useEffect(() => {
    setCursor(0);
  }, [query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[90] flex items-start justify-center bg-black/55 px-4 pt-16 backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="animate-win-pop w-full max-w-lg overflow-hidden rounded-2xl border border-emerald-400/35 bg-[#0a101a]/98 shadow-[0_28px_90px_rgba(0,0,0,0.85)]">
        <div className="flex items-center gap-2.5 border-b border-white/10 px-4 py-3">
          <Search className="h-4 w-4 shrink-0 text-emerald-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') {
                e.preventDefault();
                onClose();
              } else if (e.key === 'ArrowDown') {
                e.preventDefault();
                setCursor((c) => Math.min(filtered.length - 1, c + 1));
              } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setCursor((c) => Math.max(0, c - 1));
              } else if (e.key === 'Enter' && filtered[cursor]) {
                e.preventDefault();
                filtered[cursor].onSelect();
              }
            }}
            placeholder="Search apps, projects, skills, or actions..."
            className="w-full bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none"
          />
          <kbd className="rounded border border-white/15 bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
            ESC
          </kbd>
        </div>

        <div className="os-scroll max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="px-4 py-8 text-center font-mono text-xs text-slate-500">
              No matching apps or projects for &quot;{query}&quot;
            </div>
          ) : (
            filtered.map((item, idx) => {
              const selected = idx === cursor;
              const Icon =
                item.id === 'act-resume'
                  ? Download
                  : item.id === 'act-email'
                    ? Mail
                    : item.id === 'act-linkedin'
                      ? Linkedin
                      : item.group === 'Projects'
                        ? FolderGit2
                        : ArrowRight;

              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setCursor(idx)}
                  onClick={item.onSelect}
                  className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition ${
                    selected
                      ? 'bg-emerald-500/18 text-white ring-1 ring-emerald-400/35'
                      : 'text-slate-300 hover:bg-white/[0.05]'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <Icon className="h-4 w-4 shrink-0 text-emerald-400" />
                    <div className="min-w-0">
                      <div className="truncate text-xs font-semibold">{item.label}</div>
                      <div className="truncate font-mono text-[10px] text-slate-400">
                        {item.sub}
                      </div>
                    </div>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 rounded bg-white/[0.05] px-1.5 py-0.5 font-mono text-[9px] text-slate-400">
                    {item.group}
                    {item.external && <ExternalLink className="h-2.5 w-2.5" />}
                  </span>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
