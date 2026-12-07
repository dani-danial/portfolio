import {
  Expand,
  Eye,
  LampDesk,
  Maximize2,
  Monitor,
  Tv,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { CameraPreset } from '../lib/bridge';

interface WorkspaceHudProps {
  cameraPreset: CameraPreset;
  onCameraPreset: (preset: CameraPreset) => void;
  lampOn: boolean;
  onToggleLamp: () => void;
  crtEnabled: boolean;
  onToggleCrt: () => void;
  muted: boolean;
  onToggleMute: () => void;
}

const PRESETS: { id: CameraPreset; label: string; icon: typeof Monitor }[] = [
  { id: 'desk', label: 'Desk', icon: Eye },
  { id: 'monitor', label: 'Monitor', icon: Monitor },
  { id: 'closeup', label: 'Close-Up', icon: Expand },
];

export function WorkspaceHud({
  cameraPreset,
  onCameraPreset,
  lampOn,
  onToggleLamp,
  crtEnabled,
  onToggleCrt,
  muted,
  onToggleMute,
}: WorkspaceHudProps) {
  return (
    <>
      {/* Top-Left Minimal Identity Pill */}
      <div className="pointer-events-none fixed top-4 left-4 z-30 flex items-center gap-2 rounded-full border border-white/10 bg-slate-950/75 px-3.5 py-1.5 font-mono text-xs text-slate-300 backdrop-blur-md">
        <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
        <span className="font-semibold text-white">DANIAL.OS</span>
        <span className="hidden text-slate-500 sm:inline">· 3D Studio Desk</span>
      </div>

      {/* Top-Right Direct 2D Fullscreen Button */}
      <div className="fixed top-4 right-4 z-30 flex items-center gap-2">
        <a
          href="/os.html"
          className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-slate-950/75 px-3 py-1.5 font-mono text-xs text-slate-200 backdrop-blur-md transition hover:border-emerald-400/45 hover:text-emerald-300"
        >
          <Maximize2 className="h-3.5 w-3.5" />
          2D OS
        </a>
      </div>

      {/* Bottom Interactive Control Bar */}
      <div className="fixed bottom-4 left-1/2 z-30 flex -translate-x-1/2 flex-wrap items-center justify-center gap-2 rounded-2xl border border-white/12 bg-slate-950/80 px-3 py-2 shadow-2xl backdrop-blur-xl">
        {/* Camera Presets */}
        <div className="flex items-center gap-1 rounded-xl bg-white/[0.04] p-1">
          {PRESETS.map((p) => {
            const Icon = p.icon;
            const active = cameraPreset === p.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => onCameraPreset(p.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 font-mono text-xs transition ${
                  active
                    ? 'bg-emerald-400 text-slate-950 font-semibold'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {p.label}
              </button>
            );
          })}
        </div>

        <div className="hidden h-5 w-px bg-white/12 sm:block" />

        {/* Environment Toggles */}
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onToggleLamp}
            title="Toggle Desk Lamp (or click the 3D lamp)"
            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 font-mono text-xs transition ${
              lampOn
                ? 'bg-amber-400/20 text-amber-300 ring-1 ring-amber-400/40'
                : 'text-slate-400 hover:bg-white/10 hover:text-slate-200'
            }`}
          >
            <LampDesk className="h-3.5 w-3.5" />
            Lamp
          </button>

          <button
            type="button"
            onClick={onToggleCrt}
            title="Toggle CRT Scanlines"
            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 font-mono text-xs transition ${
              crtEnabled
                ? 'bg-emerald-400/20 text-emerald-300 ring-1 ring-emerald-400/40'
                : 'text-slate-400 hover:bg-white/10 hover:text-slate-200'
            }`}
          >
            <Tv className="h-3.5 w-3.5" />
            CRT
          </button>

          <button
            type="button"
            onClick={onToggleMute}
            title={muted ? 'Unmute Sound' : 'Mute Sound'}
            className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 font-mono text-xs text-slate-300 transition hover:bg-white/10 hover:text-white"
          >
            {muted ? (
              <VolumeX className="h-3.5 w-3.5 text-rose-400" />
            ) : (
              <Volume2 className="h-3.5 w-3.5 text-emerald-400" />
            )}
            <span className="hidden sm:inline">{muted ? 'Muted' : 'Sound'}</span>
          </button>
        </div>
      </div>

      {/* Subtle Bottom-Right Interaction Hint */}
      <div className="pointer-events-none fixed right-4 bottom-4 z-20 hidden rounded-lg border border-white/8 bg-slate-950/65 px-2.5 py-1.5 font-mono text-[10px] text-slate-400 backdrop-blur-md lg:block">
        Drag outside screen to orbit · Scroll to zoom · Click lamp to toggle
      </div>
    </>
  );
}
