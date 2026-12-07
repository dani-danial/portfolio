import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ExternalLink,
  Github,
  Linkedin,
  Maximize2,
  Minimize2,
  Minus,
  Monitor,
  Search,
  Tv,
  X,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { workstationAudio, type SoundEffect } from '../lib/audio';
import { postToHost, type HostToOsMessage } from '../lib/bridge';
import { formatMalaysiaTime } from '../lib/time';
import { APPS, getApp, type AppId } from './appRegistry';
import { AboutApp } from './apps/AboutApp';
import { BouquetApp } from './apps/BouquetApp';
import { ContactApp } from './apps/ContactApp';
import { ExperienceApp } from './apps/ExperienceApp';
import { ProjectsApp } from './apps/ProjectsApp';
import { TerminalApp } from './apps/TerminalApp';
import { WelcomeApp } from './apps/WelcomeApp';
import { SpotlightModal } from './components/SpotlightModal';

interface WindowState {
  id: AppId;
  open: boolean;
  minimized: boolean;
  maximized: boolean;
  x: number;
  y: number;
  w: number;
  h: number;
  z: number;
}

function createInitialWindows(): Record<AppId, WindowState> {
  const map = {} as Record<AppId, WindowState>;
  APPS.forEach((app, idx) => {
    map[app.id] = {
      id: app.id,
      open: app.id === 'welcome',
      minimized: false,
      maximized: false,
      x: app.defaultPos.x,
      y: app.defaultPos.y,
      w: app.defaultSize.w,
      h: app.defaultSize.h,
      z: app.id === 'welcome' ? 20 : idx + 1,
    };
  });
  return map;
}

function useClock(): string {
  const [time, setTime] = useState(() => `${formatMalaysiaTime(new Date())} MYT`);
  useEffect(() => {
    const timer = window.setInterval(
      () => setTime(`${formatMalaysiaTime(new Date())} MYT`),
      1000
    );
    return () => window.clearInterval(timer);
  }, []);
  return time;
}

export function DanialOS() {
  const [windows, setWindows] = useState<Record<AppId, WindowState>>(createInitialWindows);
  const [activeId, setActiveId] = useState<AppId>('welcome');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [spotlightOpen, setSpotlightOpen] = useState(false);
  const [crtEnabled, setCrtEnabled] = useState(true);
  const [poweredFlash, setPoweredFlash] = useState(false);
  const zCounterRef = useRef(30);
  const desktopRef = useRef<HTMLDivElement>(null);
  const clock = useClock();

  const isEmbedded = typeof window !== 'undefined' && window.parent !== window;

  const triggerSound = useCallback(
    (sound: SoundEffect) => {
      if (isEmbedded) {
        postToHost({ type: 'play-sound', sound });
      } else {
        workstationAudio.play(sound);
      }
    },
    [isEmbedded]
  );

  const bringToFront = useCallback((id: AppId) => {
    zCounterRef.current += 1;
    const nextZ = zCounterRef.current;
    setActiveId(id);
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], z: nextZ },
    }));
  }, []);

  const openApp = useCallback(
    (rawId: string, projectId?: string) => {
      const id = rawId as AppId;
      if (!APPS.some((a) => a.id === id)) return;
      if (projectId) setSelectedProjectId(projectId);
      zCounterRef.current += 1;
      const nextZ = zCounterRef.current;
      setActiveId(id);
      setWindows((prev) => {
        const cur = prev[id];
        if (!cur.open) triggerSound('window-open');
        else triggerSound('click');
        return {
          ...prev,
          [id]: {
            ...cur,
            open: true,
            minimized: false,
            z: nextZ,
          },
        };
      });
    },
    [triggerSound]
  );

  const closeApp = useCallback(
    (id: AppId) => {
      triggerSound('window-close');
      setWindows((prev) => ({
        ...prev,
        [id]: { ...prev[id], open: false, minimized: false, maximized: false },
      }));
    },
    [triggerSound]
  );

  const minimizeApp = useCallback(
    (id: AppId) => {
      triggerSound('click');
      setWindows((prev) => ({
        ...prev,
        [id]: { ...prev[id], minimized: true },
      }));
    },
    [triggerSound]
  );

  const toggleMaximize = useCallback(
    (id: AppId) => {
      triggerSound('click');
      zCounterRef.current += 1;
      const nextZ = zCounterRef.current;
      setActiveId(id);
      setWindows((prev) => ({
        ...prev,
        [id]: { ...prev[id], maximized: !prev[id].maximized, z: nextZ },
      }));
    },
    [triggerSound]
  );

  // Global Ctrl+K / Cmd+K Spotlight shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        triggerSound('click');
        setSpotlightOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [triggerSound]);

  // Sync with parent 3D workspace host
  useEffect(() => {
    postToHost({ type: 'os-ready' });

    const onMessage = (event: MessageEvent<HostToOsMessage>) => {
      const data = event.data;
      if (!data || data.source !== 'danial-host') return;
      if (data.type === 'set-crt') {
        setCrtEnabled(data.enabled);
      } else if (data.type === 'open-app') {
        openApp(data.appId);
      } else if (data.type === 'power-on') {
        setPoweredFlash(true);
        setTimeout(() => setPoweredFlash(false), 650);
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [openApp]);

  // Dragging handler
  const startDrag = (id: AppId, e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    const win = windows[id];
    if (win.maximized) return;

    e.preventDefault();
    bringToFront(id);

    const startX = e.clientX;
    const startY = e.clientY;
    const origX = win.x;
    const origY = win.y;
    const bounds = desktopRef.current?.getBoundingClientRect();

    const onMove = (ev: PointerEvent) => {
      const dx = ev.clientX - startX;
      const dy = ev.clientY - startY;
      const maxX = (bounds?.width ?? 1280) - 180;
      const maxY = (bounds?.height ?? 800) - 120;
      setWindows((prev) => ({
        ...prev,
        [id]: {
          ...prev[id],
          x: Math.max(-140, Math.min(maxX, origX + dx)),
          y: Math.max(38, Math.min(maxY, origY + dy)),
        },
      }));
    };

    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  // Resizing handler (bottom-right corner)
  const startResize = (id: AppId, e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    bringToFront(id);

    const app = getApp(id);
    const win = windows[id];
    const startX = e.clientX;
    const startY = e.clientY;
    const origW = win.w;
    const origH = win.h;

    const onMove = (ev: PointerEvent) => {
      const dx = ev.clientX - startX;
      const dy = ev.clientY - startY;
      setWindows((prev) => ({
        ...prev,
        [id]: {
          ...prev[id],
          w: Math.max(app.minSize.w, Math.min(1180, origW + dx)),
          h: Math.max(app.minSize.h, Math.min(700, origH + dy)),
        },
      }));
    };

    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  const renderAppContent = (id: AppId) => {
    switch (id) {
      case 'welcome':
        return (
          <WelcomeApp
            onOpenApp={openApp}
            onOpenSpotlight={() => {
              triggerSound('click');
              setSpotlightOpen(true);
            }}
          />
        );
      case 'projects':
        return (
          <ProjectsApp
            selectedProjectId={selectedProjectId}
            onOpenApp={openApp}
            onSound={() => triggerSound('click')}
          />
        );
      case 'about':
        return <AboutApp onOpenApp={openApp} />;
      case 'experience':
        return <ExperienceApp />;
      case 'terminal':
        return (
          <TerminalApp
            onOpenApp={openApp}
            onKeySound={() => triggerSound('key')}
          />
        );
      case 'contact':
        return <ContactApp />;
      case 'bouquet':
        return <BouquetApp />;
    }
  };

  const activeTitle =
    windows[activeId]?.open && !windows[activeId]?.minimized
      ? getApp(activeId).shortLabel
      : 'Desktop';

  const desktopApps = APPS.filter((a) => a.id !== 'welcome');

  return (
    <div
      ref={desktopRef}
      className={`relative h-full w-full overflow-hidden bg-[#070b12] text-slate-100 select-none ${
        poweredFlash ? 'animate-crt-on' : ''
      }`}
    >
      {/* Procedural Dark Aurora Wallpaper */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-aurora absolute -top-28 -left-24 h-[460px] w-[620px] rounded-full bg-emerald-500/14 blur-[110px]" />
        <div className="animate-aurora absolute right-[-8%] bottom-[-15%] h-[420px] w-[540px] rounded-full bg-amber-500/12 blur-[120px]" />
        <div className="absolute top-1/3 left-1/2 h-[340px] w-[420px] -translate-x-1/2 rounded-full bg-cyan-500/8 blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(148,163,184,0.45) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.45) 1px, transparent 1px)',
            backgroundSize: '42px 42px',
          }}
        />
        <div className="absolute right-6 bottom-20 text-right opacity-25">
          <div className="font-mono text-xs tracking-[0.22em] text-emerald-300">
            {PROFILE.osVersion.toUpperCase()}
          </div>
          <div className="font-mono text-[10px] text-slate-400">
            {PROFILE.fullName} · CGPA {PROFILE.cgpa}
          </div>
        </div>
      </div>

      {/* Top System Menu Bar */}
      <header className="relative z-50 flex h-9 items-center justify-between border-b border-white/10 bg-slate-950/75 px-3.5 text-xs backdrop-blur-md">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => openApp('welcome')}
            className="flex items-center gap-1.5 font-mono font-semibold text-emerald-300 transition hover:text-emerald-200"
          >
            <Monitor className="h-3.5 w-3.5" />
            <span>DANIAL.OS</span>
          </button>
          <span className="text-slate-600">/</span>
          <span className="font-medium text-slate-200">{activeTitle}</span>
        </div>

        <div className="flex items-center gap-2">
          {!isEmbedded && (
            <a
              href="/"
              className="rounded border border-emerald-400/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] text-emerald-300 transition hover:bg-emerald-500/20"
            >
              ← 3D Desk View
            </a>
          )}

          <button
            type="button"
            onClick={() => {
              triggerSound('click');
              setSpotlightOpen(true);
            }}
            title="Spotlight Search (Ctrl+K)"
            className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-slate-300 transition hover:border-emerald-400/40 hover:text-white"
          >
            <Search className="h-3 w-3 text-emerald-400" />
            <span>Search</span>
            <kbd className="rounded bg-white/10 px-1 text-[9px] text-slate-400">⌘K</kbd>
          </button>

          <button
            type="button"
            onClick={() => {
              const next = !crtEnabled;
              setCrtEnabled(next);
              triggerSound('click');
              postToHost({ type: 'toggle-crt', enabled: next });
            }}
            title="Toggle CRT Scanlines"
            className={`inline-flex items-center gap-1 rounded px-2 py-0.5 font-mono text-[11px] transition ${
              crtEnabled
                ? 'bg-emerald-500/15 text-emerald-300'
                : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
            }`}
          >
            <Tv className="h-3 w-3" />
            CRT
          </button>

          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            title="LinkedIn"
            className="inline-flex items-center rounded p-1 text-slate-300 transition hover:bg-white/10 hover:text-sky-300"
          >
            <Linkedin className="h-3.5 w-3.5" />
          </a>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            title="GitHub"
            className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 font-mono text-[11px] text-slate-300 transition hover:bg-white/10"
          >
            <Github className="h-3 w-3" />
            dani-danial
          </a>

          <span className="font-mono text-[11px] text-slate-300">{clock}</span>
        </div>
      </header>

      {/* Left Desktop Shortcuts Column */}
      <aside className="relative z-10 flex w-28 flex-col gap-1.5 p-3">
        {desktopApps.map((app) => {
          const Icon = app.icon;
          const isOpen = windows[app.id].open && !windows[app.id].minimized;
          return (
            <button
              key={app.id}
              type="button"
              onClick={() => openApp(app.id)}
              className="group flex flex-col items-center gap-1.5 rounded-xl p-1.5 text-center transition hover:bg-white/[0.08] focus:bg-white/[0.1] focus:outline-none"
            >
              <div
                className={`relative flex h-11 w-11 items-center justify-center rounded-xl border bg-slate-900/80 shadow-md transition group-hover:scale-105 ${
                  isOpen
                    ? 'border-emerald-400/50 shadow-emerald-950/60'
                    : 'border-white/10 group-hover:border-white/25'
                }`}
              >
                <Icon className={`h-5 w-5 ${app.accentClass}`} />
                {isOpen && (
                  <span className="absolute -right-0.5 -bottom-0.5 h-2 w-2 rounded-full bg-emerald-400 ring-2 ring-slate-900" />
                )}
              </div>
              <span className="rounded bg-slate-950/60 px-1.5 py-0.5 text-[11px] font-medium text-slate-200 shadow">
                {app.shortLabel}
              </span>
            </button>
          );
        })}

        <a
          href={PROFILE.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="group flex flex-col items-center gap-1.5 rounded-xl p-1.5 text-center transition hover:bg-white/[0.08]"
        >
          <div className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-slate-900/80 shadow-md transition group-hover:scale-105 group-hover:border-white/25">
            <Github className="h-5 w-5 text-slate-200" />
            <ExternalLink className="absolute top-1 right-1 h-2.5 w-2.5 text-slate-400" />
          </div>
          <span className="rounded bg-slate-950/60 px-1.5 py-0.5 text-[11px] font-medium text-slate-200 shadow">
            GitHub
          </span>
        </a>
      </aside>

      {/* Open Application Windows */}
      {APPS.map((app) => {
        const win = windows[app.id];
        if (!win.open || win.minimized) return null;

        const isActive = activeId === app.id;
        const Icon = app.icon;

        const style: React.CSSProperties = win.maximized
          ? {
              left: 10,
              top: 44,
              width: 'calc(100% - 20px)',
              height: 'calc(100% - 118px)',
              zIndex: win.z,
            }
          : {
              left: win.x,
              top: win.y,
              width: win.w,
              height: win.h,
              zIndex: win.z,
            };

        return (
          <section
            key={app.id}
            style={style}
            onPointerDown={() => bringToFront(app.id)}
            className={`animate-win-pop absolute flex flex-col overflow-hidden rounded-xl border bg-[#0a0f17]/95 shadow-2xl backdrop-blur-xl transition-shadow ${
              isActive
                ? 'border-emerald-400/40 shadow-[0_22px_65px_rgba(0,0,0,0.72),0_0_24px_rgba(16,185,129,0.12)]'
                : 'border-white/12 shadow-[0_14px_40px_rgba(0,0,0,0.55)]'
            }`}
          >
            {/* Window Title Bar */}
            <div
              onPointerDown={(e) => startDrag(app.id, e)}
              onDoubleClick={() => toggleMaximize(app.id)}
              className={`flex h-9 shrink-0 cursor-grab items-center justify-between border-b px-3 active:cursor-grabbing ${
                isActive
                  ? 'border-white/10 bg-slate-900/95'
                  : 'border-white/8 bg-slate-950/90'
              }`}
            >
              <div className="flex min-w-0 items-center gap-2">
                <Icon className={`h-3.5 w-3.5 shrink-0 ${app.accentClass}`} />
                <span className="truncate font-mono text-xs font-medium text-slate-200">
                  {app.title}
                </span>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  aria-label="Minimize"
                  onClick={() => minimizeApp(app.id)}
                  className="flex h-6 w-6 items-center justify-center rounded-md text-slate-400 transition hover:bg-white/10 hover:text-white"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  aria-label={win.maximized ? 'Restore' : 'Maximize'}
                  onClick={() => toggleMaximize(app.id)}
                  className="flex h-6 w-6 items-center justify-center rounded-md text-slate-400 transition hover:bg-white/10 hover:text-white"
                >
                  {win.maximized ? (
                    <Minimize2 className="h-3 w-3" />
                  ) : (
                    <Maximize2 className="h-3 w-3" />
                  )}
                </button>
                <button
                  type="button"
                  aria-label="Close"
                  onClick={() => closeApp(app.id)}
                  className="flex h-6 w-6 items-center justify-center rounded-md text-slate-400 transition hover:bg-rose-500/80 hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Window Body */}
            <div className="relative min-h-0 flex-1 select-text">
              {renderAppContent(app.id)}
            </div>

            {/* Resize Grip */}
            {!win.maximized && (
              <div
                onPointerDown={(e) => startResize(app.id, e)}
                className="absolute right-0 bottom-0 h-4 w-4 cursor-nwse-resize"
                title="Drag to resize"
              >
                <span className="absolute right-1 bottom-1 block h-2 w-2 border-r-2 border-b-2 border-slate-500/50" />
              </div>
            )}
          </section>
        );
      })}

      {/* Floating Bottom Dock */}
      <nav
        aria-label="Application Dock"
        className="absolute bottom-3 left-1/2 z-50 flex -translate-x-1/2 items-center gap-1.5 rounded-2xl border border-white/12 bg-slate-950/80 px-2.5 py-2 shadow-2xl backdrop-blur-xl"
      >
        {APPS.map((app) => {
          const Icon = app.icon;
          const win = windows[app.id];
          const isRunning = win.open;
          const isFocused = win.open && !win.minimized && activeId === app.id;
          return (
            <button
              key={app.id}
              type="button"
              onClick={() => {
                if (isFocused) {
                  minimizeApp(app.id);
                } else {
                  openApp(app.id);
                }
              }}
              title={app.title}
              className={`group relative flex h-11 w-11 items-center justify-center rounded-xl border transition-all hover:-translate-y-1 ${
                isFocused
                  ? 'border-emerald-400/50 bg-emerald-500/15'
                  : 'border-white/8 bg-white/[0.04] hover:border-white/25 hover:bg-white/10'
              }`}
            >
              <Icon className={`h-5 w-5 ${app.accentClass}`} />
              {isRunning && (
                <span
                  className={`absolute -bottom-1 h-1 w-3 rounded-full ${
                    isFocused ? 'bg-emerald-400' : 'bg-slate-400'
                  }`}
                />
              )}
              <span className="pointer-events-none absolute -top-8 rounded-md border border-white/10 bg-slate-950/95 px-2 py-0.5 font-mono text-[10px] whitespace-nowrap text-slate-200 opacity-0 shadow-lg transition group-hover:opacity-100">
                {app.shortLabel}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Spotlight Command Palette */}
      <SpotlightModal
        open={spotlightOpen}
        onClose={() => setSpotlightOpen(false)}
        onOpenApp={openApp}
      />

      {/* Optional CRT Scanlines & Phosphor Vignette Overlay */}
      {crtEnabled && (
        <div className="crt-scanlines pointer-events-none absolute inset-0 z-[70] opacity-65" />
      )}
    </div>
  );
}
