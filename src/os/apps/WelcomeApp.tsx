import {
  ArrowRight,
  Award,
  Briefcase,
  Download,
  FolderGit2,
  Github,
  Linkedin,
  Mail,
  Search,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { PROFILE, PROJECTS, WORK_EXPERIENCE } from '../../data/portfolio';
import { formatRelativeDate, useLiveGitHubStats } from '../../lib/github';

interface WelcomeAppProps {
  onOpenApp: (appId: string, projectId?: string) => void;
  onOpenSpotlight: () => void;
}

export function WelcomeApp({ onOpenApp, onOpenSpotlight }: WelcomeAppProps) {
  const gh = useLiveGitHubStats();
  const featured = PROJECTS.filter((p) => p.featured).slice(0, 3);

  return (
    <div className="os-scroll h-full overflow-y-auto bg-[#0a0f17]/95 p-5 text-slate-200">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-2xl border border-emerald-400/25 bg-gradient-to-br from-emerald-500/12 via-slate-900/90 to-amber-500/8 p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <img
            src={PROFILE.avatarUrl}
            alt={PROFILE.shortName}
            className="h-18 w-18 shrink-0 rounded-2xl border border-emerald-400/45 object-cover shadow-lg shadow-emerald-950/60"
          />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                OPEN TO INTERNSHIPS & ROLES
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/35 bg-amber-500/15 px-2.5 py-0.5 font-mono text-[10px] text-amber-200">
                <Award className="h-3 w-3" />
                CGPA {PROFILE.cgpa} · {PROFILE.honors}
              </span>
            </div>
            <h1 className="mt-2 text-xl font-bold tracking-tight text-white sm:text-2xl">
              {PROFILE.fullName}
            </h1>
            <p className="mt-0.5 text-xs text-slate-300">
              {PROFILE.program} · {PROFILE.university}
            </p>
          </div>
        </div>

        {/* Primary Recruiter Action Row */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <a
            href={PROFILE.resumeUrl}
            download="Muhammad-Danial-Danny-Resume.pdf"
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-400 px-3.5 py-2 text-xs font-semibold text-slate-950 shadow-lg shadow-emerald-950/50 transition hover:bg-emerald-300"
          >
            <Download className="h-3.5 w-3.5" />
            Download Resume (PDF)
          </a>

          <button
            type="button"
            onClick={() => onOpenApp('projects')}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.06] px-3.5 py-2 text-xs font-medium text-white transition hover:border-emerald-400/40 hover:bg-emerald-500/10"
          >
            <FolderGit2 className="h-3.5 w-3.5 text-emerald-400" />
            All {gh.repoCount} Projects
          </button>

          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.04] px-3 py-2 text-xs font-medium text-slate-200 transition hover:bg-white/10"
          >
            <Mail className="h-3.5 w-3.5 text-sky-400" />
            Email
          </a>

          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.04] px-3 py-2 text-xs font-medium text-slate-200 transition hover:bg-white/10"
          >
            <Linkedin className="h-3.5 w-3.5 text-sky-400" />
            LinkedIn
          </a>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.04] px-3 py-2 text-xs font-medium text-slate-200 transition hover:bg-white/10"
          >
            <Github className="h-3.5 w-3.5 text-slate-300" />
            GitHub
          </a>
        </div>
      </div>

      {/* Live Metrics Strip */}
      <div className="mt-4 grid grid-cols-2 gap-2.5">
        <div className="rounded-xl border border-white/8 bg-white/[0.025] p-3">
          <div className="font-mono text-[10px] text-slate-400">FINAL CGPA</div>
          <div className="mt-0.5 font-mono text-lg font-bold text-emerald-300">3.40</div>
          <div className="text-[10px] text-slate-400">UiTM Sem 6 · Dean&apos;s List</div>
        </div>
        <div className="rounded-xl border border-white/8 bg-white/[0.025] p-3">
          <div className="font-mono text-[10px] text-slate-400">GITHUB REPOS</div>
          <div className="mt-0.5 font-mono text-lg font-bold text-white">{gh.repoCount}</div>
          <div className="text-[10px] text-emerald-300/80">
            {gh.loaded ? `Synced · ${formatRelativeDate(gh.latestPush)}` : 'Public Projects'}
          </div>
        </div>
      </div>

      {/* Current Work Experience Highlight */}
      {WORK_EXPERIENCE[0] && (
        <button
          type="button"
          onClick={() => onOpenApp('experience')}
          className="group mt-3.5 flex w-full items-center justify-between gap-3 rounded-xl border border-amber-400/25 bg-gradient-to-r from-amber-500/[0.08] via-slate-900/70 to-emerald-500/[0.06] p-3.5 text-left transition hover:border-amber-400/50"
        >
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-400/30 bg-slate-950/80 text-amber-400">
              <Briefcase className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[10px] font-semibold text-amber-300 uppercase">
                  Work Experience
                </span>
                <span className="font-mono text-[10px] text-slate-400">
                  · {WORK_EXPERIENCE[0].period}
                </span>
              </div>
              <div className="mt-0.5 truncate text-sm font-bold text-white">
                {WORK_EXPERIENCE[0].role} — {WORK_EXPERIENCE[0].company}
              </div>
              <div className="truncate text-[11px] text-slate-300">
                Kak Kenduri Ops (57% payload cut), Tender Automation (GCP/Vercel), &amp; OE 3D Command Centre
              </div>
            </div>
          </div>
          <ArrowRight className="h-4 w-4 shrink-0 text-amber-300 transition group-hover:translate-x-1" />
        </button>
      )}

      {/* Featured Projects Spotlight */}
      <div className="mt-5">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
            Featured Engineering Work
          </span>
          <button
            type="button"
            onClick={() => onOpenApp('projects')}
            className="inline-flex items-center gap-1 font-mono text-[11px] text-emerald-300 hover:underline"
          >
            View all 7
            <ArrowRight className="h-3 w-3" />
          </button>
        </div>

        <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          {featured.map((proj) => (
            <button
              key={proj.id}
              type="button"
              onClick={() => onOpenApp('projects', proj.id)}
              className="group flex flex-col justify-between rounded-xl border border-white/10 bg-white/[0.03] p-3.5 text-left transition hover:border-emerald-400/45 hover:bg-emerald-500/[0.07]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] text-emerald-300">{proj.language}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-slate-500 transition group-hover:translate-x-0.5 group-hover:text-emerald-300" />
                </div>
                <h3 className="mt-1.5 text-sm font-bold text-white">{proj.title}</h3>
                <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-slate-400">
                  {proj.tagline}
                </p>
              </div>
              <div className="mt-3 flex flex-wrap gap-1">
                {proj.stack.slice(0, 2).map((s) => (
                  <span
                    key={s}
                    className="rounded bg-slate-950/80 px-1.5 py-0.5 font-mono text-[9px] text-slate-300"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Quick Interactive Hints */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/8 bg-slate-950/60 px-3.5 py-2.5 text-xs">
        <div className="flex items-center gap-2 text-slate-300">
          <Sparkles className="h-3.5 w-3.5 text-amber-400" />
          <span>Explore with apps below, or try the interactive shell.</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenSpotlight}
            className="inline-flex items-center gap-1.5 rounded-md border border-white/12 bg-white/[0.05] px-2.5 py-1 font-mono text-[11px] text-slate-200 transition hover:border-emerald-400/40"
          >
            <Search className="h-3 w-3 text-emerald-400" />
            Ctrl+K
          </button>
          <button
            type="button"
            onClick={() => onOpenApp('terminal')}
            className="inline-flex items-center gap-1.5 rounded-md border border-white/12 bg-white/[0.05] px-2.5 py-1 font-mono text-[11px] text-emerald-300 transition hover:bg-emerald-500/15"
          >
            <Terminal className="h-3 w-3" />
            Terminal
          </button>
        </div>
      </div>
    </div>
  );
}
