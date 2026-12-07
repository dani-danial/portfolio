import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BootGate, type BootStep } from './components/BootGate';
import { PhoneOS } from './components/PhoneOS';
import { WorkspaceHud } from './components/WorkspaceHud';
import { workstationAudio } from './lib/audio';
import { postToOs, type CameraPreset, type OsToHostMessage } from './lib/bridge';
import { DeskWorkspace } from './scene/DeskWorkspace';

function detectWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      canvas.getContext('webgl2') || canvas.getContext('webgl')
    );
  } catch {
    return false;
  }
}

function useCompactMode(): boolean {
  const [compact, setCompact] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.innerWidth < 900 || window.matchMedia('(pointer: coarse)').matches;
  });

  useEffect(() => {
    const check = () => {
      setCompact(
        window.innerWidth < 900 || window.matchMedia('(pointer: coarse)').matches
      );
    };
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  return compact;
}

export function App() {
  const compactViewport = useCompactMode();
  const [force3D, setForce3D] = useState(false);
  const [webglSupported] = useState(() => detectWebGL());

  const [sceneReady, setSceneReady] = useState(false);
  const [osReady, setOsReady] = useState(false);
  const [started, setStarted] = useState(false);

  const [cameraPreset, setCameraPreset] = useState<CameraPreset>('desk');
  const [lampOn, setLampOn] = useState(true);
  const [crtEnabled, setCrtEnabled] = useState(true);
  const [muted, setMuted] = useState(false);

  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  const usePhoneFallback = !webglSupported || (compactViewport && !force3D);

  // Listen to messages from embedded DanialOS iframe
  useEffect(() => {
    const onMessage = (event: MessageEvent<OsToHostMessage>) => {
      const data = event.data;
      if (!data || data.source !== 'danial-os') return;

      if (data.type === 'os-ready') {
        setOsReady(true);
      } else if (data.type === 'play-sound') {
        workstationAudio.play(data.sound);
      } else if (data.type === 'toggle-crt') {
        setCrtEnabled(data.enabled);
      } else if (data.type === 'focus-monitor') {
        setCameraPreset('monitor');
      }
    };

    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  // Fallback readiness safety timer if iframe postMessage arrives before listener
  useEffect(() => {
    if (usePhoneFallback) return;
    const t = window.setTimeout(() => setOsReady(true), 2200);
    return () => window.clearTimeout(t);
  }, [usePhoneFallback]);

  const handleSceneReady = useCallback(() => {
    setSceneReady(true);
  }, []);

  const handleToggleLamp = useCallback(() => {
    workstationAudio.play('lamp');
    setLampOn((prev) => !prev);
  }, []);

  const handleToggleCrt = useCallback(() => {
    workstationAudio.play('click');
    setCrtEnabled((prev) => {
      const next = !prev;
      postToOs(iframeRef.current, { type: 'set-crt', enabled: next });
      return next;
    });
  }, []);

  const handleToggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      workstationAudio.setMuted(next);
      if (!next) workstationAudio.play('click');
      return next;
    });
  }, []);

  const handleCameraPreset = useCallback((preset: CameraPreset) => {
    workstationAudio.play('click');
    setCameraPreset(preset);
  }, []);

  const handleStart = useCallback(() => {
    workstationAudio.play('boot');
    workstationAudio.startAmbient();
    setStarted(true);
    postToOs(iframeRef.current, { type: 'power-on' });
    postToOs(iframeRef.current, { type: 'set-crt', enabled: crtEnabled });
  }, [crtEnabled]);

  const bootSteps = useMemo<BootStep[]>(
    () => [
      { id: 'webgl', label: 'Checking WebGL2 & CSS3D renderer', done: webglSupported },
      { id: 'desk', label: 'Mounting 3D Studio Desk & Lighting', done: sceneReady },
      { id: 'os', label: 'Starting DanialOS v2.6 Window Manager', done: osReady },
    ],
    [webglSupported, sceneReady, osReady]
  );

  if (usePhoneFallback) {
    return (
      <PhoneOS
        onForce3D={webglSupported ? () => setForce3D(true) : undefined}
      />
    );
  }

  return (
    <main className="relative h-dvh w-full overflow-hidden bg-[#070a10]">
      <DeskWorkspace
        started={started}
        cameraPreset={cameraPreset}
        lampOn={lampOn}
        osSrc="/os.html"
        iframeRef={iframeRef}
        onSceneReady={handleSceneReady}
        onToggleLamp={handleToggleLamp}
      />

      {!started && (
        <BootGate
          steps={bootSteps}
          ready={sceneReady && osReady}
          onStart={handleStart}
        />
      )}

      {started && (
        <WorkspaceHud
          cameraPreset={cameraPreset}
          onCameraPreset={handleCameraPreset}
          lampOn={lampOn}
          onToggleLamp={handleToggleLamp}
          crtEnabled={crtEnabled}
          onToggleCrt={handleToggleCrt}
          muted={muted}
          onToggleMute={handleToggleMute}
        />
      )}
    </main>
  );
}
