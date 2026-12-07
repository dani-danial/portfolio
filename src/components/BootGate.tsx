import { useEffect } from 'react';
import { CheckCircle2, Loader2, Power, Terminal } from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolio';

export interface BootStep {
  id: string;
  label: string;
  done: boolean;
}

interface BootGateProps {
  steps: BootStep[];
  ready: boolean;
  mobile: boolean;
  onStart: () => void;
  onSkipFullscreen?: () => void;
}

export function BootGate({
  steps,
  ready,
  mobile,
  onStart,
  onSkipFullscreen,
}: BootGateProps) {
  useEffect(() => {
    if (!ready) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onStart();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [ready, onStart]);

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-[#05080d]/92 px-4 backdrop-blur-md">
      <div className="crt-scanlines pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative w-full max-w-xl rounded-2xl border border-emerald-400/30 bg-[#080d15]/95 p-6 shadow-[0_0_80px_rgba(16,185,129,0.14)] sm:p-8">
        {/* BIOS Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3 font-mono text-[11px] text-slate-400">
          <span className="flex items-center gap-2 text-emerald-300">
            <Terminal className="h-3.5 w-3.5" />
            {PROFILE.biosVersion}
          </span>
          <span>MEM: 65536K OK</span>
        </div>

        {/* Title */}
        <div className="mt-5">
          <p className="font-mono text-xs text-amber-300/90">
            // INTERACTIVE 3D WORKSTATION PORTFOLIO
          </p>
          <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {PROFILE.shortName}
            <span className="animate-cursor ml-1 inline-block text-emerald-400">_</span>
          </h1>
          <p className="mt-1.5 text-sm text-slate-400">
            {PROFILE.program} · {PROFILE.university}
          </p>
        </div>

        {/* POST Boot Checklist */}
        <div className="mt-6 space-y-2 rounded-xl border border-white/8 bg-black/45 p-4 font-mono text-xs">
          {steps.map((step) => (
            <div key={step.id} className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                {step.done ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                ) : (
                  <Loader2 className="h-4 w-4 shrink-0 animate-spin text-amber-400" />
                )}
                <span className={step.done ? 'text-slate-200' : 'text-slate-400'}>
                  {step.label}
                </span>
              </div>
              <span
                className={
                  step.done ? 'text-emerald-400' : 'text-amber-300/80'
                }
              >
                {step.done ? '[ OK ]' : '[ .. ]'}
              </span>
            </div>
          ))}
          <div className="border-t border-white/10 pt-2 text-[11px] text-slate-500">
            GitHub index: {PROJECTS.length} public repositories · github.com/{PROFILE.handle}
          </div>
        </div>

        {/* Action Row */}
        <div className="mt-6 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            disabled={!ready}
            onClick={onStart}
            className={`group inline-flex items-center justify-center gap-2.5 rounded-xl px-5 py-3 font-mono text-sm font-semibold transition ${
              ready
                ? 'cursor-pointer bg-emerald-400 text-slate-950 shadow-[0_0_30px_rgba(52,211,153,0.45)] hover:bg-emerald-300'
                : 'cursor-wait bg-slate-800 text-slate-400'
            }`}
          >
            <Power className="h-4 w-4 transition-transform group-hover:scale-110" />
            {ready
              ? mobile
                ? 'POWER ON PHONE'
                : 'POWER ON WORKSPACE'
              : 'INITIALIZING DESK...'}
          </button>

          {mobile && onSkipFullscreen ? (
            <button
              type="button"
              onClick={onSkipFullscreen}
              className="text-center font-mono text-xs text-slate-400 underline decoration-slate-600 underline-offset-4 transition hover:text-emerald-300"
            >
              Skip to Fullscreen PhoneOS →
            </button>
          ) : (
            <a
              href="/os.html"
              className="text-center font-mono text-xs text-slate-400 underline decoration-slate-600 underline-offset-4 transition hover:text-emerald-300"
            >
              Skip to 2D OS →
            </a>
          )}
        </div>

        {ready && (
          <p className="mt-4 font-mono text-[11px] text-slate-500">
            Press <kbd className="rounded border border-white/15 bg-white/5 px-1.5 py-0.5 text-slate-300">Enter</kbd> to boot with subtle workstation sound.
          </p>
        )}
      </div>
    </div>
  );
}
