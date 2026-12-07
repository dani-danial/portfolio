import { Code2, Cpu, GraduationCap, MapPin, ShieldCheck, Terminal } from 'lucide-react';
import { PROFILE, PROJECTS, SKILL_GROUPS } from '../../data/portfolio';

interface AboutAppProps {
  onOpenApp?: (appId: string) => void;
}

export function AboutApp({ onOpenApp }: AboutAppProps) {
  return (
    <div className="os-scroll h-full overflow-y-auto bg-[#0a0f17]/95 p-5 text-slate-200">
      {/* Header Identity Card */}
      <div className="flex flex-col gap-4 rounded-xl border border-white/10 bg-gradient-to-br from-emerald-500/10 via-slate-900/80 to-amber-500/5 p-4 sm:flex-row sm:items-center">
        <img
          src={PROFILE.avatarUrl}
          alt={PROFILE.shortName}
          className="h-20 w-20 shrink-0 rounded-2xl border border-emerald-400/40 object-cover shadow-lg shadow-emerald-950/50"
        />
        <div className="min-w-0 flex-1">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            {PROFILE.availability}
          </div>
          <h1 className="mt-2 text-lg font-bold text-white sm:text-xl">
            {PROFILE.fullName}
          </h1>
          <p className="text-xs font-medium text-emerald-300/90">{PROFILE.role}</p>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400">
            <span className="inline-flex items-center gap-1">
              <GraduationCap className="h-3.5 w-3.5 text-amber-400" />
              {PROFILE.university}
            </span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-emerald-400" />
              {PROFILE.location}
            </span>
          </div>
        </div>
      </div>

      {/* Bio */}
      <div className="mt-4 rounded-xl border border-white/8 bg-white/[0.025] p-4">
        <h2 className="font-mono text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
          About.md
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-300">
          I&apos;m <strong className="text-white">{PROFILE.shortName}</strong>, a{' '}
          <span className="text-emerald-300">Netcentric Computing (CDCS251)</span> developer at{' '}
          {PROFILE.university}. I love bridging practical software engineering with AI, mobile
          computer vision, and network forensics — from real-time Flutter pose-estimation apps and
          Python PCAP forensic analyzers to interactive 3D web experiences.
        </p>

        {/* Quick Stats */}
        <div className="mt-4 grid grid-cols-3 gap-2.5">
          <div className="rounded-lg border border-white/8 bg-slate-950/60 p-3 text-center">
            <div className="font-mono text-lg font-bold text-emerald-300">{PROJECTS.length}</div>
            <div className="text-[11px] text-slate-400">Public Repos</div>
          </div>
          <div className="rounded-lg border border-white/8 bg-slate-950/60 p-3 text-center">
            <div className="font-mono text-lg font-bold text-amber-300">6+</div>
            <div className="text-[11px] text-slate-400">Languages</div>
          </div>
          <div className="rounded-lg border border-white/8 bg-slate-950/60 p-3 text-center">
            <div className="font-mono text-lg font-bold text-cyan-300">CDCS251</div>
            <div className="text-[11px] text-slate-400">Netcentric</div>
          </div>
        </div>
      </div>

      {/* Skill Groups */}
      <div className="mt-4 space-y-3">
        <h2 className="font-mono text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
          Technical Arsenal
        </h2>
        <div className="grid grid-cols-1 gap-3">
          {SKILL_GROUPS.map((group, idx) => {
            const Icon = idx === 0 ? Cpu : idx === 1 ? Code2 : ShieldCheck;
            return (
              <div
                key={group.label}
                className="rounded-xl border border-white/8 bg-white/[0.025] p-3.5"
              >
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-100">
                  <Icon className="h-4 w-4 text-emerald-400" />
                  {group.label}
                </div>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-white/10 bg-slate-950/70 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick Navigation */}
      {onOpenApp && (
        <div className="mt-5 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onOpenApp('projects')}
            className="rounded-lg bg-emerald-500 px-3.5 py-2 text-xs font-semibold text-slate-950 transition hover:bg-emerald-400"
          >
            Explore All Projects
          </button>
          <button
            type="button"
            onClick={() => onOpenApp('terminal')}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.05] px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:bg-white/10"
          >
            <Terminal className="h-3.5 w-3.5 text-emerald-400" />
            Open Terminal
          </button>
        </div>
      )}
    </div>
  );
}
