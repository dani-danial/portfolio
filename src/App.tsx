import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BootGate, type BootStep } from './components/BootGate';
import { PhoneOS } from './components/PhoneOS';
import { WorkspaceHud } from './components/WorkspaceHud';
import { workstationAudio } from './lib/audio';
import {
  postToOs,
  type CameraPreset,
  type LightingMood,
  type OsToHostMessage,
} from './lib/bridge';
import { DeskWorkspace } from './scene/DeskWorkspace';

function detectWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch {
    return false;
  }
}

function useMobileDevice(): boolean {
  const [mobile, setMobile] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.innerWidth < 900 || window.matchMedia('(pointer: coarse)').matches;
  });

  useEffect(() => {
    const check = () => {
      setMobile(
        window.innerWidth < 900 || window.matchMedia('(pointer: coarse)').matches
      );
    };
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  return mobile;
}

export function App() {
  const mobile = useMobileDevice();
  const [webglSupported] = useState(() => detectWebGL());
  const [fullscreenPhone, setFullscreenPhone] = useState(false);

  const [sceneReady, setSceneReady] = useState(false);
  const [osReady, setOsReady] = useState(false);
  const [started, setStarted] = useState(false);

  const [cameraPreset, setCameraPreset] = useState<CameraPreset>(() =>
    mobile ? 'phone' : 'desk'
  );
  const [lightingMood, setLightingMood] = useState<LightingMood>('night');
  const [lampOn, setLampOn] = useState(true);
  const [rainOn, setRainOn] = useState(false);
  const [crtEnabled, setCrtEnabled] = useState(true);
  const [muted, setMuted] = useState(false);

  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  // Sync default camera preset if viewport crosses mobile/desktop threshold
  useEffect(() => {
    setCameraPreset(mobile ? 'phone' : 'desk');
  }, [mobile]);

  const showFullscreenPhone = !webglSupported || (mobile && fullscreenPhone);

  // Listen to messages from embedded DanialOS / PhoneOS iframe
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
        setCameraPreset(mobile ? 'phone' : 'monitor');
      }
    };

    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [mobile]);

  // Safety readiness timer in case iframe fires os-ready early
  useEffect(() => {
    if (showFullscreenPhone) return;
    const t = window.setTimeout(() => setOsReady(true), 2200);
    return () => window.clearTimeout(t);
  }, [showFullscreenPhone]);

  const handleSceneReady = useCallback(() => {
    setSceneReady(true);
  }, []);

  const handleToggleLamp = useCallback(() => {
    workstationAudio.play('lamp');
    setLampOn((prev) => !prev);
  }, []);

  const handleCycleMood = useCallback(() => {
    workstationAudio.play('click');
    setLightingMood((prev) =>
      prev === 'night' ? 'cyber' : prev === 'cyber' ? 'dawn' : 'night'
    );
  }, []);

  const handleToggleRain = useCallback(() => {
    workstationAudio.play('click');
    setRainOn((prev) => {
      const next = !prev;
      workstationAudio.setRain(next);
      return next;
    });
  }, []);

  const handlePcRgbCycle = useCallback(() => {
    workstationAudio.play('rgb');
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
      { id: 'webgl', label: 'Checking WebGL2 & 3D projection', done: webglSupported },
      {
        id: 'desk',
        label: mobile
          ? 'Mounting 3D Desk & Smartphone Dock'
          : 'Mounting 3D Studio Desk & Lighting',
        done: sceneReady,
      },
      {
        id: 'os',
        label: mobile
          ? 'Booting DanialOS Mobile on 3D Phone'
          : 'Starting DanialOS v2.6 Window Manager',
        done: osReady,
      },
    ],
    [webglSupported, mobile, sceneReady, osReady]
  );

  if (showFullscreenPhone) {
    return (
      <div className="h-dvh w-full overflow-hidden">
        <PhoneOS
          onExitFullscreen={
            webglSupported ? () => setFullscreenPhone(false) : undefined
          }
        />
      </div>
    );
  }

  return (
    <main className="relative h-dvh w-full overflow-hidden bg-[#070a10]">
      <DeskWorkspace
        started={started}
        mobile={mobile}
        cameraPreset={cameraPreset}
        lightingMood={lightingMood}
        lampOn={lampOn}
        osSrc={mobile ? '/os.html?mode=phone' : '/os.html'}
        iframeRef={iframeRef}
        onSceneReady={handleSceneReady}
        onToggleLamp={handleToggleLamp}
        onPcRgbCycle={handlePcRgbCycle}
        onSelectPreset={handleCameraPreset}
      />

      {!started && (
        <BootGate
          steps={bootSteps}
          ready={sceneReady && osReady}
          mobile={mobile}
          onStart={handleStart}
          onSkipFullscreen={mobile ? () => setFullscreenPhone(true) : undefined}
        />
      )}

      {started && (
        <WorkspaceHud
          mobile={mobile}
          cameraPreset={cameraPreset}
          onCameraPreset={handleCameraPreset}
          lightingMood={lightingMood}
          onCycleMood={handleCycleMood}
          lampOn={lampOn}
          onToggleLamp={handleToggleLamp}
          rainOn={rainOn}
          onToggleRain={handleToggleRain}
          crtEnabled={crtEnabled}
          onToggleCrt={handleToggleCrt}
          muted={muted}
          onToggleMute={handleToggleMute}
          onFullscreenPhone={mobile ? () => setFullscreenPhone(true) : undefined}
        />
      )}
    </main>
  );
}
