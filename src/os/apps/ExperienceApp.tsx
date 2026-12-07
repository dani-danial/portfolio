import { Award, Check, Cloud, Copy, Download, GraduationCap, Shield } from 'lucide-react';
import { useState } from 'react';
import { PROFILE, TIMELINE } from '../../data/portfolio';

export function ExperienceApp() {
  const [copied, setCopied] = useState(false);

  const handleCopySummary = async () => {
    const summary = [
      `${PROFILE.fullName} (${PROFILE.handle})`,
      `${PROFILE.program} — ${PROFILE.university} | Final CGPA: ${PROFILE.cgpa} (${PROFILE.honors})`,
      `Email: ${PROFILE.email} | LinkedIn: ${PROFILE.linkedinUrl} | GitHub: ${PROFILE.githubUrl}`,
      '',
      'Education, Leadership & Certifications:',
      ...TIMELINE.map(
        (t) => `- [${t.period}] ${t.title} (${t.org})${t.metric ? ` [${t.metric}]` : ''}: ${t.description}`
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
    <div className="os-scroll h-full overflow-y-auto bg-[#0a0f17]/95 p-5 text-slate-200">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="font-mono text-[11px] text-emerald-400">
            RESUME // CGPA {PROFILE.cgpa} · {PROFILE.honors.toUpperCase()}
          </span>
          <h2 className="mt-0.5 text-lg font-bold text-white">
            Education, Leadership &amp; Certifications
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href={PROFILE.resumeUrl}
            download="Muhammad-Danial-Danny-Resume.pdf"
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-400 px-3 py-1.5 text-xs font-semibold text-slate-950 transition hover:bg-emerald-300"
          >
            <Download className="h-3.5 w-3.5" />
            Download PDF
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

      {/* Vertical Timeline */}
      <div className="relative mt-5 space-y-3.5 pl-6 before:absolute before:top-2 before:bottom-2 before:left-2 before:w-px before:bg-gradient-to-b before:from-emerald-400/60 before:via-amber-400/40 before:to-slate-700">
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
              <p className="mt-2 text-xs leading-relaxed text-slate-300">{item.description}</p>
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
    </div>
  );
}
