import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  BatteryCharging,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Monitor,
  Signal,
  Wifi,
} from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolio';
import { workstationAudio, type SoundEffect } from '../lib/audio';
import { postToHost, type HostToOsMessage } from '../lib/bridge';
import { formatMalaysiaClockShort, formatMalaysiaDateShort } from '../lib/time';
import { APPS, getApp, type AppId } from '../os/appRegistry';
import { AboutApp } from '../os/apps/AboutApp';
import { BouquetApp } from '../os/apps/BouquetApp';
import { ContactApp } from '../os/apps/ContactApp';
import { ExperienceApp } from '../os/apps/ExperienceApp';
import { ProjectsApp } from '../os/apps/ProjectsApp';
import { TerminalApp } from '../os/apps/TerminalApp';

interface PhoneOSProps {
  embedded?: boolean;
  onExitFullscreen?: () => void;
}

export function PhoneOS({ embedded = false, onExitFullscreen }: PhoneOSProps) {
  const [openAppId, setOpenAppId] = useState<AppId | null>(null);
  const [poweredFlash, setPoweredFlash] = useState(false);
  const [time, setTime] = useState(() => formatMalaysiaClockShort(new Date()));
  const [dateStr, setDateStr] = useState(() => formatMalaysiaDateShort(new Date()));

  const isIframe =
    embedded || (typeof window !== 'undefined' && window.parent !== window);

  const playSound = (sound: SoundEffect) => {
    if (isIframe) {
      postToHost({ type: 'play-sound', sound });
    } else {
      workstationAudio.play(sound);
    }
  };

  useEffect(() => {
    const id = window.setInterval(() => {
      const now = new Date();
      setTime(formatMalaysiaClockShort(now));
      setDateStr(formatMalaysiaDateShort(now));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (!isIframe) return;
    postToHost({ type: 'os-ready' });

    const onMessage = (event: MessageEvent<HostToOsMessage>) => {
      const data = event.data;
      if (!data || data.source !== 'danial-host') return;
      if (data.type === 'open-app') {
        setOpenAppId(data.appId as AppId);
      } else if (data.type === 'power-on') {
        setPoweredFlash(true);
        setTimeout(() => setPoweredFlash(false), 600);
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [isIframe]);

  const handleOpenApp = (appId: AppId) => {
    playSound('window-open');
    setOpenAppId(appId);
  };

  const handleGoHome = () => {
    playSound('window-close');
    setOpenAppId(null);
  };

  const renderApp = (id: AppId) => {
    switch (id) {
      case 'welcome':
        return <AboutApp onOpenApp={(a) => handleOpenApp(a as AppId)} />;
      case 'projects':
        return (
          <ProjectsApp
            onOpenApp={(a) => handleOpenApp(a as AppId)}
            onSound={() => playSound('click')}
          />
        );
      case 'about':
        return <AboutApp onOpenApp={(a) => handleOpenApp(a as AppId)} />;
      case 'experience':
        return <ExperienceApp />;
      case 'terminal':
        return (
          <TerminalApp
            onOpenApp={(a) => handleOpenApp(a as AppId)}
            onKeySound={() => playSound('key')}
          />
        );
      case 'contact':
        return <ContactApp />;
      case 'bouquet':
        return <BouquetApp />;
    }
  };

  const mobileApps = APPS.filter((a) => a.id !== 'welcome');
  const dockApps: AppId[] = ['projects', 'about', 'terminal', 'contact'];

  return (
    <div
      className={`relative flex h-full w-full flex-col overflow-hidden bg-[#060a11] text-slate-100 select-none ${
        poweredFlash ? 'animate-crt-on' : ''
      }`}
    >
      {/* Ambient Phone Wallpaper */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-aurora absolute -top-20 -left-16 h-64 w-64 rounded-full bg-emerald-500/22 blur-[80px]" />
        <div className="animate-aurora absolute right-[-18%] bottom-[8%] h-64 w-64 rounded-full bg-amber-500/16 blur-[85px]" />
        <div className="absolute top-1/2 left-1/2 h-52 w-52 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-[85px]" />
      </div>

      {/* Smartphone Status Bar + Dynamic Island */}
      <header className="relative z-20 flex h-11 shrink-0 items-center justify-between px-4 pt-1 font-mono text-[11px]">
        <span className="font-semibold text-white">{time}</span>

        {/* Sleek Dynamic Island Pill */}
        <div className="flex h-5 w-24 items-center justify-center gap-1.5 rounded-full bg-black/90 ring-1 ring-white/10">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          <span className="text-[9px] tracking-wider text-slate-300">MYT</span>
        </div>

        <div className="flex items-center gap-1.5 text-slate-200">
          <Signal className="h-3 w-3" />
          <Wifi className="h-3 w-3" />
          <BatteryCharging className="h-3.5 w-3.5 text-emerald-400" />
        </div>
      </header>

      {/* Active App Screen OR Home Screen */}
      {openAppId ? (
        <div className="relative z-10 flex min-h-0 flex-1 flex-col bg-[#0a0f17]/95">
          <div className="flex h-11 shrink-0 items-center justify-between border-y border-white/10 bg-slate-950/90 px-3">
            <button
              type="button"
              onClick={handleGoHome}
              className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-emerald-300 transition hover:bg-white/10"
            >
              <ArrowLeft className="h-4 w-4" />
              Home
            </button>
            <span className="truncate font-mono text-xs font-semibold text-slate-100">
              {getApp(openAppId).shortLabel}
            </span>
            <span className="w-12" />
          </div>
          <div className="min-h-0 flex-1 select-text">{renderApp(openAppId)}</div>
        </div>
      ) : (
        <main className="os-scroll relative z-10 flex flex-1 flex-col justify-between overflow-y-auto px-4 pt-3 pb-3">
          <div>
            {/* Live MYT Clock + Date Hero */}
            <div className="text-center">
              <div className="font-mono text-4xl font-bold tracking-tight text-white">
                {time}
              </div>
              <div className="mt-0.5 font-mono text-[11px] tracking-wider text-emerald-300/90 uppercase">
                {dateStr} · Malaysia Time
              </div>
            </div>

            {/* Compact Developer Identity Widget */}
            <button
              type="button"
              onClick={() => handleOpenApp('about')}
              className="mt-4 flex w-full items-center gap-3 rounded-2xl border border-white/12 bg-slate-900/75 p-3 text-left backdrop-blur-xl transition active:scale-[0.98] hover:border-emerald-400/40"
            >
              <img
                src={PROFILE.avatarUrl}
                alt={PROFILE.shortName}
                className="h-12 w-12 shrink-0 rounded-xl border border-emerald-400/40 object-cover"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate text-sm font-bold text-white">
                    {PROFILE.shortName}
                  </span>
                  <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 font-mono text-[9px] text-emerald-300">
                    CGPA {PROFILE.cgpa}
                  </span>
                </div>
                <p className="truncate text-[11px] text-slate-300">
                  UiTM Melaka · {PROFILE.honors}
                </p>
                <p className="mt-0.5 font-mono text-[10px] text-slate-400">
                  {PROJECTS.length} public repos · tap for profile
                </p>
              </div>
            </button>

            {/* App Grid */}
            <div className="mt-5 grid grid-cols-3 gap-3">
              {mobileApps.map((app) => {
                const Icon = app.icon;
                return (
                  <button
                    key={app.id}
                    type="button"
                    onClick={() => handleOpenApp(app.id)}
                    className="group flex flex-col items-center gap-1.5 rounded-2xl p-2 transition active:scale-92 hover:bg-white/[0.06]"
                  >
                    <div className="flex h-13 w-13 items-center justify-center rounded-2xl border border-white/12 bg-slate-900/85 shadow-lg transition group-hover:border-emerald-400/40">
                      <Icon className={`h-6 w-6 ${app.accentClass}`} />
                    </div>
                    <span className="text-[11px] font-medium text-slate-200">
                      {app.shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Resume PDF & Social Quick Pills */}
            <div className="mt-4 flex flex-col gap-2">
              <a
                href={PROFILE.resumeUrl}
                download="Muhammad-Danial-Danny-Resume.pdf"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-400 py-2 font-mono text-[11px] font-semibold text-slate-950 transition hover:bg-emerald-300"
              >
                <Download className="h-3.5 w-3.5" />
                Download Resume PDF (CGPA {PROFILE.cgpa})
              </a>

              <div className="grid grid-cols-2 gap-2">
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] py-2 font-mono text-[11px] text-slate-200 transition hover:border-sky-400/40"
                >
                  <Linkedin className="h-3.5 w-3.5 text-sky-400" />
                  LinkedIn
                  <ExternalLink className="h-2.5 w-2.5 text-slate-400" />
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] py-2 font-mono text-[11px] text-slate-200 transition hover:border-emerald-400/40"
                >
                  <Github className="h-3.5 w-3.5 text-emerald-400" />
                  GitHub
                  <ExternalLink className="h-2.5 w-2.5 text-slate-400" />
                </a>
              </div>

              {onExitFullscreen && (
                <button
                  type="button"
                  onClick={onExitFullscreen}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-500/10 py-2 font-mono text-[11px] text-emerald-300"
                >
                  <Monitor className="h-3.5 w-3.5" />
                  Back to 3D Phone Desk
                </button>
              )}
            </div>
          </div>

          {/* Bottom Glass Smartphone Dock */}
          <div className="mt-4 flex items-center justify-around rounded-2xl border border-white/12 bg-slate-950/75 px-3 py-2 backdrop-blur-xl">
            {dockApps.map((appId) => {
              const app = getApp(appId);
              const Icon = app.icon;
              return (
                <button
                  key={app.id}
                  type="button"
                  onClick={() => handleOpenApp(app.id)}
                  aria-label={app.shortLabel}
                  className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/[0.06] transition active:scale-90 hover:bg-white/12"
                >
                  <Icon className={`h-5 w-5 ${app.accentClass}`} />
                </button>
              );
            })}
          </div>
        </main>
      )}

      {/* Home Gesture Bar */}
      <button
        type="button"
        onClick={openAppId ? handleGoHome : undefined}
        aria-label="Home bar"
        className="relative z-20 flex h-5 shrink-0 items-center justify-center bg-transparent"
      >
        <span className="h-1 w-28 rounded-full bg-white/35 transition hover:bg-emerald-400/80" />
      </button>
    </div>
  );
}
