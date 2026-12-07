import { useEffect, useState } from 'react';
import { ExternalLink, FolderGit2, GitFork, Sparkles, Star } from 'lucide-react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../../data/portfolio';
import { formatRelativeDate, useLiveGitHubStats } from '../../lib/github';
import { ProjectPreview } from '../components/ProjectPreview';

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Mobile & AI',
  'Security & Systems',
  'Web & Creative',
];

const ACCENT_RING: Record<string, string> = {
  emerald: 'border-emerald-400/35 bg-emerald-500/10 text-emerald-300',
  amber: 'border-amber-400/35 bg-amber-500/10 text-amber-300',
  cyan: 'border-cyan-400/35 bg-cyan-500/10 text-cyan-300',
  rose: 'border-rose-400/35 bg-rose-500/10 text-rose-300',
  fuchsia: 'border-fuchsia-400/35 bg-fuchsia-500/10 text-fuchsia-300',
  sky: 'border-sky-400/35 bg-sky-500/10 text-sky-300',
  indigo: 'border-indigo-400/35 bg-indigo-500/10 text-indigo-300',
};

interface ProjectsAppProps {
  selectedProjectId?: string | null;
  onOpenApp?: (appId: string) => void;
  onSound?: () => void;
}

export function ProjectsApp({
  selectedProjectId,
  onOpenApp,
  onSound,
}: ProjectsAppProps) {
  const [category, setCategory] = useState<ProjectCategory>('All');
  const [selected, setSelected] = useState<ProjectItem>(() => {
    if (selectedProjectId) {
      return PROJECTS.find((p) => p.id === selectedProjectId) ?? PROJECTS[0];
    }
    return PROJECTS[0];
  });
  const gh = useLiveGitHubStats();

  useEffect(() => {
    if (!selectedProjectId) return;
    const match = PROJECTS.find((p) => p.id === selectedProjectId);
    if (match) {
      setCategory('All');
      setSelected(match);
    }
  }, [selectedProjectId]);

  const filtered =
    category === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === category);

  const selectedLive = gh.reposByName[selected.repoName.toLowerCase()];

  return (
    <div className="flex h-full flex-col bg-[#0a0f17]/95 text-slate-200">
      {/* Filter Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-4 py-2.5">
        <div className="flex flex-wrap items-center gap-1.5">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  onSound?.();
                  setCategory(cat);
                  const nextList =
                    cat === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === cat);
                  if (nextList.length && !nextList.some((p) => p.id === selected.id)) {
                    setSelected(nextList[0]);
                  }
                }}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition ${
                  active
                    ? 'bg-emerald-400/20 text-emerald-200 ring-1 ring-emerald-400/40'
                    : 'bg-white/[0.04] text-slate-400 hover:bg-white/[0.08] hover:text-slate-200'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
        <span className="font-mono text-[11px] text-slate-400">
          {filtered.length} / {PROJECTS.length} repos ·{' '}
          {gh.loaded ? `live synced (${formatRelativeDate(gh.latestPush)})` : 'github.com/dani-danial'}
        </span>
      </div>

      {/* Split Master-Detail Explorer */}
      <div className="grid min-h-0 flex-1 grid-cols-1 md:grid-cols-12">
        {/* Left Project List */}
        <div className="os-scroll overflow-y-auto border-b border-white/10 p-2.5 md:col-span-5 md:border-r md:border-b-0">
          <div className="space-y-1.5">
            {filtered.map((project) => {
              const isSelected = selected.id === project.id;
              const live = gh.reposByName[project.repoName.toLowerCase()];
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => {
                    onSound?.();
                    setSelected(project);
                  }}
                  className={`w-full rounded-lg border p-3 text-left transition ${
                    isSelected
                      ? 'border-emerald-400/45 bg-emerald-500/10 shadow-[0_0_24px_rgba(16,185,129,0.08)]'
                      : 'border-white/5 bg-white/[0.025] hover:border-white/15 hover:bg-white/[0.05]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <FolderGit2 className="h-4 w-4 shrink-0 text-emerald-400" />
                      <span className="text-sm font-semibold text-slate-100">
                        {project.title}
                      </span>
                    </div>
                    {project.featured && (
                      <Star className="h-3.5 w-3.5 shrink-0 fill-amber-400 text-amber-400" />
                    )}
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs text-slate-400">
                    {project.tagline}
                  </p>
                  <div className="mt-2 flex items-center justify-between text-[11px]">
                    <span className="font-mono text-slate-300/90">{project.language}</span>
                    <span className="font-mono text-slate-500">
                      {live ? formatRelativeDate(live.pushedAt) : project.year}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Detail Inspector */}
        <div className="os-scroll overflow-y-auto p-5 md:col-span-7">
          {/* Custom Visual Preview Card */}
          <ProjectPreview project={selected} />

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] ${
                  ACCENT_RING[selected.accent] ?? ACCENT_RING.emerald
                }`}
              >
                {selected.category}
              </span>
              <span className="font-mono text-[11px] text-slate-400">
                dani-danial/{selected.repoName}
              </span>
            </div>

            {selectedLive && (
              <div className="flex items-center gap-2.5 font-mono text-[11px] text-slate-400">
                <span className="inline-flex items-center gap-1">
                  <Star className="h-3 w-3 text-amber-400" />
                  {selectedLive.stars}
                </span>
                <span className="inline-flex items-center gap-1">
                  <GitFork className="h-3 w-3 text-slate-400" />
                  {selectedLive.forks}
                </span>
              </div>
            )}
          </div>

          <h2 className="mt-3 text-xl font-bold tracking-tight text-white">
            {selected.title}
          </h2>
          <p className="mt-1 text-sm text-emerald-300/90">{selected.tagline}</p>

          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            {selected.summary}
          </p>

          <div className="mt-4">
            <h3 className="font-mono text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
              Key Engineering Highlights
            </h3>
            <ul className="mt-2 space-y-1.5">
              {selected.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2 text-xs leading-relaxed text-slate-300">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-4">
            <h3 className="font-mono text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
              Tech Stack
            </h3>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {selected.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-white/10 pt-4">
            <a
              href={selected.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 py-2 text-xs font-semibold text-slate-950 transition hover:bg-emerald-400"
            >
              View on GitHub
              <ExternalLink className="h-3.5 w-3.5" />
            </a>

            {selected.liveUrl && (
              <a
                href={selected.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-fuchsia-400/40 bg-fuchsia-500/15 px-3.5 py-2 text-xs font-semibold text-fuchsia-200 transition hover:bg-fuchsia-500/25"
              >
                Open Live App
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}

            {selected.id === 'ascii-bouquet' && onOpenApp && (
              <button
                type="button"
                onClick={() => onOpenApp('bouquet')}
                className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/35 bg-emerald-500/10 px-3.5 py-2 text-xs font-semibold text-emerald-200 transition hover:bg-emerald-500/20"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Launch Inside OS
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
