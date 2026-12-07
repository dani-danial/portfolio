import { useState } from 'react';
import {
  Award,
  Briefcase,
  Building2,
  Check,
  Cloud,
  Copy,
  Download,
  GraduationCap,
  Layers,
  MapPin,
  Shield,
} from 'lucide-react';
import { PROFILE, TIMELINE, WORK_EXPERIENCE } from '../../data/portfolio';

type SectionTab = 'work' | 'education';

export function ExperienceApp() {
  const [tab, setTab] = useState<SectionTab>('work');
  const [copied, setCopied] = useState(false);

  const handleCopySummary = async () => {
    const workLines = WORK_EXPERIENCE.flatMap((w) => [
      `${w.role} — ${w.company} (${w.period})`,
      ...w.initiatives.flatMap((init) => [
        `  * ${init.name}:`,
        ...init.bullets.map((b) => `    - ${b}`),
      ]),
    ]);

    const summary = [
      `${PROFILE.fullName} (${PROFILE.handle})`,
      `${PROFILE.program} — ${PROFILE.university} | Final CGPA: ${PROFILE.cgpa} (${PROFILE.honors})`,
      `Email: ${PROFILE.email} | LinkedIn: ${PROFILE.linkedinUrl} | GitHub: ${PROFILE.githubUrl}`,
      '',
      'Work Experience:',
      ...workLines,
      '',
      'Education & Achievements:',
      ...TIMELINE.map(
        (t) => `- [${t.period}] ${t.title} (${t.org})${t.metric ? ` [${t.metric}]` : ''}`
      ),
    ].join('\n');

    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked in sandboxed context
    }
  };

  return (
    <div className="flex h-full flex-col bg-[#0a0f17]/95 text-slate-200">
      {/* Header & Section Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-3.5">
        <div className="flex items-center gap-1.5 rounded-lg bg-white/[0.04] p-1">
          <button
            type="button"
            onClick={() => setTab('work')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition ${
              tab === 'work'
                ? 'bg-emerald-400 text-slate-950'
                : 'text-slate-300 hover:bg-white/10 hover:text-white'
            }`}
          >
            <Briefcase className="h-3.5 w-3.5" />
            Work Experience
          </button>
          <button
            type="button"
            onClick={() => setTab('education')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition ${
              tab === 'education'
                ? 'bg-emerald-400 text-slate-950'
                : 'text-slate-300 hover:bg-white/10 hover:text-white'
            }`}
          >
            <GraduationCap className="h-3.5 w-3.5" />
            Education &amp; Honors
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href={PROFILE.resumeUrl}
            download="Muhammad-Danial-Danny-Resume.pdf"
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-400 px-3 py-1.5 text-xs font-semibold text-slate-950 transition hover:bg-emerald-300"
          >
            <Download className="h-3.5 w-3.5" />
            Download Resume PDF
          </a>
          <button
            type="button"
            onClick={handleCopySummary}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.05] px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-emerald-400/40 hover:bg-emerald-500/10"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-slate-400" />
                Copy Text
              </>
            )}
          </button>
        </div>
      </div>

      {/* Scrollable Body */}
      <div className="os-scroll flex-1 overflow-y-auto p-5">
        {tab === 'work' ? (
          <div className="space-y-5">
            {WORK_EXPERIENCE.map((job) => (
              <div key={job.company} className="space-y-4">
                {/* Role Hero Card */}
                <div className="rounded-xl border border-emerald-400/25 bg-gradient-to-br from-emerald-500/10 via-slate-900/90 to-amber-500/5 p-4">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-300">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        {job.badge}
                      </div>
                      <h2 className="mt-2 text-lg font-bold text-white">{job.role}</h2>
                      <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-300">
                        <span className="inline-flex items-center gap-1.5 font-medium text-amber-200">
                          <Building2 className="h-3.5 w-3.5 text-amber-400" />
                          {job.company}
                        </span>
                        <span className="inline-flex items-center gap-1 text-slate-400">
                          <MapPin className="h-3.5 w-3.5 text-emerald-400" />
                          {job.location}
                        </span>
                      </div>
                    </div>
                    <span className="rounded-lg border border-white/10 bg-slate-950/70 px-2.5 py-1 font-mono text-xs text-amber-300">
                      {job.period}
                    </span>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-slate-300">
                    {job.overview}
                  </p>

                  {/* Quantified Impact Strip */}
                  <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {job.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-lg border border-white/10 bg-slate-950/65 px-3 py-2"
                      >
                        <div className="font-mono text-base font-bold text-emerald-300">
                          {m.value}
                        </div>
                        <div className="text-[11px] text-slate-400">{m.label}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Production Systems / Key Initiatives */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                    <Layers className="h-3.5 w-3.5 text-emerald-400" />
                    Production Systems &amp; Key Contributions
                  </div>

                  {job.initiatives.map((init) => (
                    <div
                      key={init.name}
                      className="rounded-xl border border-white/10 bg-white/[0.025] p-4 transition hover:border-emerald-400/30"
                    >
                      <h3 className="text-sm font-bold text-white">{init.name}</h3>
                      <p className="mt-0.5 text-xs text-emerald-300/85">{init.summary}</p>
                      <ul className="mt-3 space-y-1.5">
                        {init.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2 text-xs leading-relaxed text-slate-300"
                          >
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {init.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded border border-white/10 bg-slate-950/75 px-2 py-0.5 font-mono text-[10px] text-slate-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Education, Leadership & Certifications Timeline */
          <div className="relative space-y-3.5 pl-6 before:absolute before:top-2 before:bottom-2 before:left-2 before:w-px before:bg-gradient-to-b before:from-emerald-400/60 before:via-amber-400/40 before:to-slate-700">
            {TIMELINE.map((item) => {
              const Icon =
                item.type === 'Education'
                  ? GraduationCap
                  : item.type === 'Leadership'
                    ? Shield
                    : item.type === 'Certification'
                      ? Cloud
                      : Award;
              return (
                <div
                  key={item.title}
                  className="relative rounded-xl border border-white/8 bg-white/[0.025] p-4 transition hover:border-emerald-400/30"
                >
                  <span className="absolute top-4 -left-[22px] flex h-3 w-3 items-center justify-center rounded-full bg-emerald-400 ring-4 ring-[#0a0f17]" />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-300">
                        <Icon className="h-3.5 w-3.5" />
                        {item.type}
                      </span>
                      {item.metric && (
                        <span className="rounded-full border border-amber-400/35 bg-amber-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-amber-200">
                          {item.metric}
                        </span>
                      )}
                    </div>
                    <span className="font-mono text-[11px] text-slate-400">{item.period}</span>
                  </div>
                  <h3 className="mt-1.5 text-sm font-bold text-white">{item.title}</h3>
                  <p className="text-xs font-medium text-slate-400">{item.org}</p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-white/10 bg-slate-950/70 px-2 py-0.5 font-mono text-[10px] text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
