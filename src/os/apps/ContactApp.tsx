import { useState } from 'react';
import { Check, Copy, ExternalLink, Github, Globe, Mail, Send } from 'lucide-react';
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

  const formattedMessage = `Hi Danial, I'm ${name || 'a visitor'} — saw your 3D Workstation Portfolio!\n\n${
    message || "I'd love to connect about a project / opportunity."
  }`;

  return (
    <div className="os-scroll h-full overflow-y-auto bg-[#0a0f17]/95 p-5 text-slate-200">
      <div className="rounded-xl border border-emerald-400/25 bg-emerald-500/[0.06] p-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-emerald-300">
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          {PROFILE.availability}
        </div>
        <h2 className="mt-1.5 text-lg font-bold text-white">Let&apos;s Build Something Great</h2>
        <p className="mt-1 text-xs leading-relaxed text-slate-300">
          Whether it&apos;s an internship, full-stack web app, Flutter/Android mobile build, or
          cybersecurity/forensics collaboration — reach out anytime!
        </p>
      </div>

      {/* Direct Links */}
      <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        <a
          href={PROFILE.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] p-3.5 transition hover:border-emerald-400/40 hover:bg-emerald-500/10"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-emerald-400">
              <Github className="h-4 w-4" />
            </div>
            <div>
              <div className="text-xs font-semibold text-white">GitHub</div>
              <div className="font-mono text-[11px] text-slate-400">@dani-danial</div>
            </div>
          </div>
          <ExternalLink className="h-4 w-4 text-slate-500 transition group-hover:text-emerald-300" />
        </a>

        <a
          href={PROFILE.liveBouquetUrl}
          target="_blank"
          rel="noreferrer"
          className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] p-3.5 transition hover:border-amber-400/40 hover:bg-amber-500/10"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-amber-400">
              <Globe className="h-4 w-4" />
            </div>
            <div>
              <div className="text-xs font-semibold text-white">Live Side Project</div>
              <div className="font-mono text-[11px] text-slate-400">ascii-bouquet PWA</div>
            </div>
          </div>
          <ExternalLink className="h-4 w-4 text-slate-500 transition group-hover:text-amber-300" />
        </a>
      </div>

      {/* Quick Message Composer */}
      <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.025] p-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-100">
          <Mail className="h-4 w-4 text-emerald-400" />
          Quick Intro Message Builder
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
            <button
              type="button"
              onClick={() => copyText('msg', formattedMessage)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 py-2 text-xs font-semibold text-slate-950 transition hover:bg-emerald-400"
            >
              {copiedKey === 'msg' ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  Message Copied!
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy Formatted Intro
                </>
              )}
            </button>
            <a
              href={`${PROFILE.githubUrl}?tab=repositories`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.05] px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:bg-white/10"
            >
              <Send className="h-3.5 w-3.5 text-emerald-400" />
              Connect on GitHub
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
