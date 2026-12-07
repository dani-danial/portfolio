import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  BatteryCharging,
  ExternalLink,
  Github,
  Monitor,
  Wifi,
} from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolio';
import { APPS, getApp, type AppId } from '../os/appRegistry';
import { AboutApp } from '../os/apps/AboutApp';
import { BouquetApp } from '../os/apps/BouquetApp';
import { ContactApp } from '../os/apps/ContactApp';
import { ExperienceApp } from '../os/apps/ExperienceApp';
import { ProjectsApp } from '../os/apps/ProjectsApp';
import { TerminalApp } from '../os/apps/TerminalApp';

interface PhoneOSProps {
  onForce3D?: () => void;
}

export function PhoneOS({ onForce3D }: PhoneOSProps) {
  const [openAppId, setOpenAppId] = useState<AppId | null>(null);
  const [time, setTime] = useState(() =>
    new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    }, 15000);
    return () => window.clearInterval(id);
  }, []);

  const renderApp = (id: AppId) => {
    switch (id) {
      case 'projects':
        return <ProjectsApp onOpenApp={(a) => setOpenAppId(a as AppId)} />;
      case 'about':
        return <AboutApp onOpenApp={(a) => setOpenAppId(a as AppId)} />;
      case 'experience':
        return <ExperienceApp />;
      case 'terminal':
        return <TerminalApp onOpenApp={(a) => setOpenAppId(a as AppId)} />;
      case 'contact':
        return <ContactApp />;
      case 'bouquet':
        return <BouquetApp />;
    }
  };

  return (
    <div className="relative flex h-dvh w-full flex-col overflow-hidden bg-[#070b12] text-slate-100">
      {/* Ambient backdrop */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-emerald-500/20 blur-[90px]" />
        <div className="absolute right-[-15%] bottom-[-10%] h-72 w-72 rounded-full bg-amber-500/15 blur-[95px]" />
      </div>

      {/* Mobile Status Bar */}
      <header className="relative z-20 flex h-10 shrink-0 items-center justify-between border-b border-white/8 bg-slate-950/80 px-4 font-mono text-xs backdrop-blur-md">
        <span className="font-semibold text-white">{time}</span>
        <span className="text-[11px] text-emerald-300">DANIAL.OS MOBILE</span>
        <div className="flex items-center gap-2 text-slate-300">
          <Wifi className="h-3.5 w-3.5" />
          <BatteryCharging className="h-4 w-4 text-emerald-400" />
        </div>
      </header>

      {/* Active App Sheet OR Home Screen */}
      {openAppId ? (
        <div className="relative z-10 flex min-h-0 flex-1 flex-col">
          <div className="flex h-11 shrink-0 items-center justify-between border-b border-white/10 bg-slate-900/90 px-3">
            <button
              type="button"
              onClick={() => setOpenAppId(null)}
              className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-medium text-emerald-300 hover:bg-white/10"
            >
              <ArrowLeft className="h-4 w-4" />
              Home
            </button>
            <span className="truncate font-mono text-xs font-semibold text-slate-200">
              {getApp(openAppId).shortLabel}
            </span>
            <span className="w-12" />
          </div>
          <div className="min-h-0 flex-1">{renderApp(openAppId)}</div>
        </div>
      ) : (
        <main className="os-scroll relative z-10 flex flex-1 flex-col justify-between overflow-y-auto px-5 py-6">
          <div>
            {/* Profile Hero Widget */}
            <div className="rounded-2xl border border-white/10 bg-slate-900/75 p-4 backdrop-blur-xl">
              <div className="flex items-center gap-3.5">
                <img
                  src={PROFILE.avatarUrl}
                  alt={PROFILE.shortName}
                  className="h-14 w-14 rounded-2xl border border-emerald-400/40 object-cover"
                />
                <div className="min-w-0">
                  <h1 className="truncate text-base font-bold text-white">
                    {PROFILE.shortName}
                  </h1>
                  <p className="truncate text-xs text-emerald-300">
                    Netcentric Computing · CDCS251
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-slate-400">
                    {PROJECTS.length} GitHub repos · UiTM Melaka
                  </p>
                </div>
              </div>
            </div>

            {/* App Grid */}
            <div className="mt-6 grid grid-cols-3 gap-4">
              {APPS.map((app) => {
                const Icon = app.icon;
                return (
                  <button
                    key={app.id}
                    type="button"
                    onClick={() => setOpenAppId(app.id)}
                    className="flex flex-col items-center gap-2 rounded-2xl border border-white/8 bg-slate-900/65 p-3.5 transition active:scale-95 hover:border-emerald-400/35"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-950/90 shadow-inner">
                      <Icon className={`h-6 w-6 ${app.accentClass}`} />
                    </div>
                    <span className="text-xs font-medium text-slate-200">
                      {app.shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bottom Utility Actions */}
          <div className="mt-6 space-y-2.5 pb-2">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.05] py-2.5 text-xs font-semibold text-slate-100"
            >
              <Github className="h-4 w-4 text-emerald-400" />
              github.com/dani-danial
              <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
            </a>

            {onForce3D && (
              <button
                type="button"
                onClick={onForce3D}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-400/25 bg-emerald-500/10 py-2.5 font-mono text-xs text-emerald-300"
              >
                <Monitor className="h-3.5 w-3.5" />
                Preview 3D Desk Mode
              </button>
            )}
          </div>
        </main>
      )}
    </div>
  );
}
