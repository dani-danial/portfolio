import { useState } from 'react';
import { Check, Copy, Download, ExternalLink, Github, Linkedin, Mail, Send } from 'lucide-react';
import { PROFILE } from '../../data/portfolio';

export function ContactApp() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // Ignore if clipboard blocked
    }
  };

  const formattedMessage = `Hi Danial, I'm ${name || 'a visitor'} — I came across your 3D Workstation Portfolio!\n\n${
    message || "I'd love to connect about a Software Engineering / Backend opportunity."
  }`;

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `Portfolio Inquiry from ${name || 'Visitor'}`
  )}&body=${encodeURIComponent(formattedMessage)}`;

  return (
    <div className="os-scroll h-full overflow-y-auto bg-[#0a0f17]/95 p-5 text-slate-200">
      <div className="rounded-xl border border-emerald-400/25 bg-emerald-500/[0.06] p-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-emerald-300">
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          {PROFILE.availability}
        </div>
        <h2 className="mt-1.5 text-lg font-bold text-white">Let&apos;s Build Something Great</h2>
        <p className="mt-1 text-xs leading-relaxed text-slate-300">
          Based in {PROFILE.location} · Open to Software Engineering, Backend Systems, Full-Stack,
          Mobile, and Cybersecurity roles.
        </p>
      </div>

      {/* Direct Channels */}
      <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {/* Email Card */}
        <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] p-3.5 transition hover:border-emerald-400/40">
          <a href={`mailto:${PROFILE.email}`} className="flex min-w-0 flex-1 items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-emerald-400">
              <Mail className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <div className="text-xs font-semibold text-white">Email</div>
              <div className="truncate font-mono text-[11px] text-slate-400">
                {PROFILE.email}
              </div>
            </div>
          </a>
          <button
            type="button"
            onClick={() => copyText('email', PROFILE.email)}
            title="Copy email address"
            className="ml-2 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-white/10 bg-white/5 text-slate-300 hover:bg-emerald-500/20 hover:text-emerald-300"
          >
            {copiedKey === 'email' ? (
              <Check className="h-3.5 w-3.5 text-emerald-400" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
          </button>
        </div>

        {/* LinkedIn Card */}
        <a
          href={PROFILE.linkedinUrl}
          target="_blank"
          rel="noreferrer"
          className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] p-3.5 transition hover:border-sky-400/45 hover:bg-sky-500/10"
        >
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-sky-400">
              <Linkedin className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <div className="text-xs font-semibold text-white">LinkedIn</div>
              <div className="truncate font-mono text-[11px] text-slate-400">
                muhammad-danial-danny
              </div>
            </div>
          </div>
          <ExternalLink className="h-4 w-4 shrink-0 text-slate-500 transition group-hover:text-sky-300" />
        </a>

        {/* GitHub Card */}
        <a
          href={PROFILE.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] p-3.5 transition hover:border-emerald-400/40 hover:bg-emerald-500/10"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-emerald-400">
              <Github className="h-4 w-4" />
            </div>
            <div>
              <div className="text-xs font-semibold text-white">GitHub</div>
              <div className="font-mono text-[11px] text-slate-400">@dani-danial</div>
            </div>
          </div>
          <ExternalLink className="h-4 w-4 text-slate-500 transition group-hover:text-emerald-300" />
        </a>

        {/* Resume PDF Download Card */}
        <a
          href={PROFILE.resumeUrl}
          download="Muhammad-Danial-Danny-Resume.pdf"
          className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] p-3.5 transition hover:border-amber-400/45 hover:bg-amber-500/10"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-amber-400">
              <Download className="h-4 w-4" />
            </div>
            <div>
              <div className="text-xs font-semibold text-white">Resume (PDF)</div>
              <div className="font-mono text-[11px] text-slate-400">CGPA 3.40 · Updated</div>
            </div>
          </div>
          <Download className="h-4 w-4 text-slate-500 transition group-hover:text-amber-300" />
        </a>
      </div>

      {/* Quick Message Composer */}
      <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.025] p-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-100">
          <Send className="h-4 w-4 text-emerald-400" />
          Send a Direct Message
        </div>
        <div className="mt-3 space-y-2.5">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name or company"
            className="w-full rounded-lg border border-white/10 bg-slate-950/80 px-3 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:border-emerald-400/50 focus:outline-none"
          />
          <textarea
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell me about your role, project, or idea..."
            className="w-full resize-none rounded-lg border border-white/10 bg-slate-950/80 px-3 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:border-emerald-400/50 focus:outline-none"
          />
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={mailtoHref}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-400 px-3.5 py-2 text-xs font-semibold text-slate-950 transition hover:bg-emerald-300"
            >
              <Mail className="h-3.5 w-3.5" />
              Open in Email Client
            </a>
            <button
              type="button"
              onClick={() => copyText('msg', formattedMessage)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.05] px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:bg-white/10"
            >
              {copiedKey === 'msg' ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-slate-400" />
                  Copy Intro
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
