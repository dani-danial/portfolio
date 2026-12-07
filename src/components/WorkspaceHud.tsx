import {
  CloudRain,
  Expand,
  Eye,
  LampDesk,
  Maximize2,
  Monitor,
  Moon,
  Smartphone,
  Sparkles,
  Sun,
  Tv,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { CameraPreset, LightingMood } from '../lib/bridge';

interface WorkspaceHudProps {
  mobile: boolean;
  cameraPreset: CameraPreset;
  onCameraPreset: (preset: CameraPreset) => void;
  lightingMood: LightingMood;
  onCycleMood: () => void;
  lampOn: boolean;
  onToggleLamp: () => void;
  rainOn: boolean;
  onToggleRain: () => void;
  crtEnabled: boolean;
  onToggleCrt: () => void;
  muted: boolean;
  onToggleMute: () => void;
  onFullscreenPhone?: () => void;
}

const DESKTOP_PRESETS: { id: CameraPreset; label: string; icon: typeof Monitor }[] = [
  { id: 'desk', label: 'Desk', icon: Eye },
  { id: 'monitor', label: 'Monitor', icon: Monitor },
  { id: 'closeup', label: 'Close-Up', icon: Expand },
];

const MOBILE_PRESETS: { id: CameraPreset; label: string; icon: typeof Monitor }[] = [
  { id: 'phone', label: 'Phone', icon: Smartphone },
  { id: 'desk', label: 'Desk', icon: Eye },
];

const MOOD_META: Record<LightingMood, { label: string; icon: typeof Moon; style: string }> = {
  night: {
    label: 'Night',
    icon: Moon,
    style: 'bg-slate-800/80 text-slate-200 ring-1 ring-white/15',
  },
  cyber: {
    label: 'Cyber',
    icon: Sparkles,
    style: 'bg-fuchsia-500/20 text-fuchsia-300 ring-1 ring-fuchsia-400/40',
  },
  dawn: {
    label: 'Studio',
    icon: Sun,
    style: 'bg-amber-400/20 text-amber-200 ring-1 ring-amber-300/40',
  },
};

export function WorkspaceHud({
  mobile,
  cameraPreset,
  onCameraPreset,
  lightingMood,
  onCycleMood,
  lampOn,
  onToggleLamp,
  rainOn,
  onToggleRain,
  crtEnabled,
  onToggleCrt,
  muted,
  onToggleMute,
  onFullscreenPhone,
}: WorkspaceHudProps) {
  const presets = mobile ? MOBILE_PRESETS : DESKTOP_PRESETS;
  const moodInfo = MOOD_META[lightingMood];
  const MoodIcon = moodInfo.icon;

  return (
    <>
      {/* Top-Left Minimal Identity Pill */}
      <div className="pointer-events-none fixed top-3 left-3 z-30 flex items-center gap-2 rounded-full border border-white/10 bg-slate-950/75 px-3 py-1.5 font-mono text-[11px] text-slate-300 backdrop-blur-md sm:top-4 sm:left-4 sm:px-3.5 sm:text-xs">
        <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
        <span className="font-semibold text-white">DANIAL.OS</span>
        <span className="hidden text-slate-500 sm:inline">
          · {mobile ? '3D Phone Dock' : '3D Studio Desk'}
        </span>
      </div>

      {/* Top-Right Direct Fullscreen Button */}
      <div className="fixed top-3 right-3 z-30 flex items-center gap-2 sm:top-4 sm:right-4">
        {mobile && onFullscreenPhone ? (
          <button
            type="button"
            onClick={onFullscreenPhone}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-slate-950/75 px-3 py-1.5 font-mono text-[11px] text-slate-200 backdrop-blur-md transition hover:border-emerald-400/45 hover:text-emerald-300"
          >
            <Maximize2 className="h-3 w-3" />
            Fullscreen
          </button>
        ) : (
          <a
            href="/os.html"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-slate-950/75 px-3 py-1.5 font-mono text-xs text-slate-200 backdrop-blur-md transition hover:border-emerald-400/45 hover:text-emerald-300"
          >
            <Maximize2 className="h-3.5 w-3.5" />
            2D OS
          </a>
        )}
      </div>

      {/* Bottom Interactive Control Bar */}
      <div className="fixed bottom-3 left-1/2 z-30 flex max-w-[96vw] -translate-x-1/2 items-center justify-center gap-1.5 rounded-2xl border border-white/12 bg-slate-950/82 px-2.5 py-1.5 shadow-2xl backdrop-blur-xl sm:bottom-4 sm:gap-2 sm:px-3 sm:py-2">
        {/* Camera Presets */}
        <div className="flex items-center gap-1 rounded-xl bg-white/[0.04] p-1">
          {presets.map((p) => {
            const Icon = p.icon;
            const active = cameraPreset === p.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => onCameraPreset(p.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 font-mono text-xs transition ${
                  active
                    ? 'bg-emerald-400 font-semibold text-slate-950'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {p.label}
              </button>
            );
          })}
        </div>

        <div className="h-5 w-px bg-white/12" />

        {/* Environment & Ambience Toggles */}
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onCycleMood}
            title="Cycle Studio Lighting Mood (Night / Cyber / Studio)"
            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 font-mono text-xs transition ${moodInfo.style}`}
          >
            <MoodIcon className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{moodInfo.label}</span>
          </button>

          <button
            type="button"
            onClick={onToggleLamp}
            title="Toggle Desk Lamp (or click the 3D lamp)"
            className={`inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 font-mono text-xs transition ${
              lampOn
                ? 'bg-amber-400/20 text-amber-300 ring-1 ring-amber-400/40'
                : 'text-slate-400 hover:bg-white/10 hover:text-slate-200'
            }`}
          >
            <LampDesk className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={onToggleRain}
            title="Toggle Cozy Lo-Fi Rain Ambience"
            className={`inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 font-mono text-xs transition ${
              rainOn && !muted
                ? 'bg-cyan-400/20 text-cyan-300 ring-1 ring-cyan-400/40'
                : 'text-slate-400 hover:bg-white/10 hover:text-slate-200'
            }`}
          >
            <CloudRain className="h-3.5 w-3.5" />
            <span className="hidden md:inline">Rain</span>
          </button>

          {!mobile && (
            <button
              type="button"
              onClick={onToggleCrt}
              title="Toggle CRT Scanlines"
              className={`inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 font-mono text-xs transition ${
                crtEnabled
                  ? 'bg-emerald-400/20 text-emerald-300 ring-1 ring-emerald-400/40'
                  : 'text-slate-400 hover:bg-white/10 hover:text-slate-200'
              }`}
            >
              <Tv className="h-3.5 w-3.5" />
            </button>
          )}

          <button
            type="button"
            onClick={onToggleMute}
            title={muted ? 'Unmute Sound' : 'Mute Sound'}
            className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 font-mono text-xs text-slate-300 transition hover:bg-white/10 hover:text-white"
          >
            {muted ? (
              <VolumeX className="h-3.5 w-3.5 text-rose-400" />
            ) : (
              <Volume2 className="h-3.5 w-3.5 text-emerald-400" />
            )}
          </button>
        </div>
      </div>

      {/* Subtle Bottom-Right Interaction Hint */}
      <div className="pointer-events-none fixed right-4 bottom-4 z-20 hidden rounded-lg border border-white/8 bg-slate-950/65 px-2.5 py-1.5 font-mono text-[10px] text-slate-400 backdrop-blur-md xl:block">
        Drag to orbit · Click lamp, PC RGB, or phone · Ctrl+K inside OS
      </div>
    </>
  );
}
