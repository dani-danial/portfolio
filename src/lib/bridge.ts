import type { SoundEffect } from './audio';

export type CameraPreset = 'desk' | 'monitor' | 'closeup' | 'phone';
export type LightingMood = 'night' | 'cyber' | 'dawn';

export type OsToHostPayload =
  | { type: 'os-ready' }
  | { type: 'play-sound'; sound: SoundEffect }
  | { type: 'focus-monitor' }
  | { type: 'toggle-crt'; enabled: boolean };

export type HostToOsPayload =
  | { type: 'set-crt'; enabled: boolean }
  | { type: 'set-muted'; muted: boolean }
  | { type: 'open-app'; appId: string }
  | { type: 'power-on' };

export type OsToHostMessage = { source: 'danial-os' } & OsToHostPayload;
export type HostToOsMessage = { source: 'danial-host' } & HostToOsPayload;

export function postToHost(msg: OsToHostPayload): void {
  if (typeof window === 'undefined' || window.parent === window) return;
  window.parent.postMessage({ source: 'danial-os', ...msg }, '*');
}

export function postToOs(
  iframe: HTMLIFrameElement | null,
  msg: HostToOsPayload
): void {
  if (!iframe?.contentWindow) return;
  iframe.contentWindow.postMessage({ source: 'danial-host', ...msg }, '*');
}
