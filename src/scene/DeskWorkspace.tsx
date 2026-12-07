import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import type { CameraPreset, LightingMood } from '../lib/bridge';
import { computeQuadMatrix3d } from '../lib/homography';
import {
  createFeltTexture,
  createKeyboardTexture,
  createMonitorAmbientTexture,
  createMonitorBadgeTexture,
  createPhoneScreenTexture,
  createPosterTexture,
  createStickyNoteTexture,
  createWoodTexture,
} from './textures';

interface DeskWorkspaceProps {
  started: boolean;
  mobile: boolean;
  cameraPreset: CameraPreset;
  lightingMood: LightingMood;
  lampOn: boolean;
  osSrc: string;
  iframeRef: React.RefObject<HTMLIFrameElement | null>;
  onSceneReady: () => void;
  onToggleLamp: () => void;
  onPcRgbCycle: () => void;
  onSelectPreset: (preset: CameraPreset) => void;
}

const SCREEN_PX_W = 1280;
const SCREEN_PX_H = 800;
const SCREEN_W = 5.44;
const SCREEN_H = 3.4;
const MONITOR_POS = new THREE.Vector3(0, 2.55, -1.12);
const MONITOR_ROT_X = -0.045;

const PHONE_PX_W = 390;
const PHONE_PX_H = 844;
const PHONE_W = 0.62;
const PHONE_H = (PHONE_W * PHONE_PX_H) / PHONE_PX_W;
const PHONE_POS = new THREE.Vector3(-3.15, 0.84, 0.56);
const PHONE_ROT_Y = 0.42;
const PHONE_ROT_X = -0.22;

const PRESET_VIEWS: Record<
  'boot' | 'desk' | 'monitor' | 'closeup',
  { pos: THREE.Vector3; target: THREE.Vector3 }
> = {
  boot: {
    pos: new THREE.Vector3(3.2, 3.65, 8.6),
    target: new THREE.Vector3(0, 2.15, -0.9),
  },
  desk: {
    pos: new THREE.Vector3(0.22, 2.82, 6.75),
    target: new THREE.Vector3(0, 2.14, -0.95),
  },
  monitor: {
    pos: new THREE.Vector3(0, 2.55, 4.35),
    target: new THREE.Vector3(0, 2.46, -1.12),
  },
  closeup: {
    pos: new THREE.Vector3(0, 2.54, 3.35),
    target: new THREE.Vector3(0, 2.52, -1.12),
  },
};

const MOOD_THEMES: Record<
  LightingMood,
  {
    bg: string;
    ambientColor: string;
    ambientInt: number;
    hemiSky: string;
    hemiInt: number;
    lampColor: string;
    lampSpotInt: number;
    biasColor: string;
    biasInt: number;
    screenColor: string;
    exposure: number;
  }
> = {
  night: {
    bg: '#070a10',
    ambientColor: '#1f2c40',
    ambientInt: 0.85,
    hemiSky: '#3b5170',
    hemiInt: 0.55,
    lampColor: '#ffad4d',
    lampSpotInt: 16,
    biasColor: '#0ea5e9',
    biasInt: 2.8,
    screenColor: '#38d9a9',
    exposure: 1.12,
  },
  cyber: {
    bg: '#080716',
    ambientColor: '#251a48',
    ambientInt: 0.95,
    hemiSky: '#6d28d9',
    hemiInt: 0.65,
    lampColor: '#d946ef',
    lampSpotInt: 14,
    biasColor: '#22d3ee',
    biasInt: 4.5,
    screenColor: '#38bdf8',
    exposure: 1.18,
  },
  dawn: {
    bg: '#131924',
    ambientColor: '#4c576c',
    ambientInt: 1.55,
    hemiSky: '#fde68a',
    hemiInt: 1.15,
    lampColor: '#ffcf86',
    lampSpotInt: 13,
    biasColor: '#34d399',
    biasInt: 2.2,
    screenColor: '#6ee7b7',
    exposure: 1.24,
  },
};

const PC_RGB_PALETTE = ['#10b981', '#06b6d4', '#a855f7', '#f59e0b'];

export function DeskWorkspace({
  started,
  mobile,
  cameraPreset,
  lightingMood,
  lampOn,
  osSrc,
  iframeRef,
  onSceneReady,
  onToggleLamp,
  onPcRgbCycle,
  onSelectPreset,
}: DeskWorkspaceProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const startedRef = useRef(started);
  const presetRef = useRef<CameraPreset>(cameraPreset);
  const moodRef = useRef<LightingMood>(lightingMood);
  const lampOnRef = useRef(lampOn);
  const onToggleLampRef = useRef(onToggleLamp);
  const onPcRgbCycleRef = useRef(onPcRgbCycle);
  const onSelectPresetRef = useRef(onSelectPreset);

  // Orbit offset controlled by dragging outside the monitor
  const orbitOffsetRef = useRef({ yaw: 0, pitch: 0, zoom: 0 });
  const lampVisualRef = useRef<{
    spot: THREE.SpotLight | null;
    point: THREE.PointLight | null;
    bulbMat: THREE.MeshStandardMaterial | null;
  }>({ spot: null, point: null, bulbMat: null });

  useEffect(() => {
    startedRef.current = started;
  }, [started]);

  useEffect(() => {
    presetRef.current = cameraPreset;
    // Reset custom orbit offset gently when user selects a preset
    orbitOffsetRef.current = { yaw: 0, pitch: 0, zoom: 0 };
  }, [cameraPreset]);

  useEffect(() => {
    moodRef.current = lightingMood;
  }, [lightingMood]);

  useEffect(() => {
    lampOnRef.current = lampOn;
  }, [lampOn]);

  useEffect(() => {
    onToggleLampRef.current = onToggleLamp;
  }, [onToggleLamp]);

  useEffect(() => {
    onPcRgbCycleRef.current = onPcRgbCycle;
  }, [onPcRgbCycle]);

  useEffect(() => {
    onSelectPresetRef.current = onSelectPreset;
  }, [onSelectPreset]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let viewW = container.clientWidth || window.innerWidth;
    let viewH = container.clientHeight || window.innerHeight;

    // 1. Core WebGL Scene setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#070a10');
    scene.fog = new THREE.FogExp2('#070a10', 0.036);

    const camera = new THREE.PerspectiveCamera(42, viewW / viewH, 0.1, 60);
    camera.position.copy(PRESET_VIEWS.boot.pos);
    const currentLookAt = PRESET_VIEWS.boot.target.clone();
    camera.lookAt(currentLookAt);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(viewW, viewH);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.domElement.style.position = 'absolute';
    renderer.domElement.style.inset = '0';
    renderer.domElement.style.zIndex = '1';
    renderer.domElement.style.touchAction = 'none';
    container.appendChild(renderer.domElement);

    // 2. Embedded iframe (Desktop Monitor OS or Mobile 3D Smartphone OS) via 4-corner homography
    const overlayPxW = mobile ? PHONE_PX_W : SCREEN_PX_W;
    const overlayPxH = mobile ? PHONE_PX_H : SCREEN_PX_H;

    const overlayLayer = document.createElement('div');
    overlayLayer.style.position = 'absolute';
    overlayLayer.style.inset = '0';
    overlayLayer.style.zIndex = '2';
    overlayLayer.style.overflow = 'hidden';
    overlayLayer.style.pointerEvents = 'none';
    container.appendChild(overlayLayer);

    const screenHolder = document.createElement('div');
    screenHolder.style.position = 'absolute';
    screenHolder.style.top = '0';
    screenHolder.style.left = '0';
    screenHolder.style.width = `${overlayPxW}px`;
    screenHolder.style.height = `${overlayPxH}px`;
    screenHolder.style.transformOrigin = '0 0';
    screenHolder.style.willChange = 'transform';
    screenHolder.style.background = '#070a0f';
    screenHolder.style.borderRadius = mobile ? '32px' : '8px';
    screenHolder.style.overflow = 'hidden';
    screenHolder.style.boxShadow = mobile
      ? '0 0 24px rgba(16, 185, 129, 0.2)'
      : '0 0 36px rgba(16, 185, 129, 0.18)';
    screenHolder.style.pointerEvents = 'auto';

    const iframe = document.createElement('iframe');
    iframe.src = osSrc;
    iframe.title = mobile ? 'DanialOS Smartphone Screen' : 'DanialOS Desktop Screen';
    iframe.style.width = `${overlayPxW}px`;
    iframe.style.height = `${overlayPxH}px`;
    iframe.style.border = '0';
    iframe.style.display = 'block';
    iframe.style.background = '#070a0f';
    iframe.setAttribute('allow', 'clipboard-write');
    screenHolder.appendChild(iframe);

    // Subtle glass sheen reflection over the monitor/phone display
    const glare = document.createElement('div');
    glare.style.position = 'absolute';
    glare.style.inset = '0';
    glare.style.pointerEvents = 'none';
    glare.style.background =
      'linear-gradient(132deg, rgba(255,255,255,0.065) 0%, rgba(255,255,255,0.015) 26%, rgba(255,255,255,0) 48%)';
    screenHolder.appendChild(glare);

    overlayLayer.appendChild(screenHolder);
    iframeRef.current = iframe;

    // 3. Textures & Shared Materials
    const woodTex = createWoodTexture();
    const feltTex = createFeltTexture();
    const kbTex = createKeyboardTexture();
    const posterTex = createPosterTexture();
    const phoneScreenData = createPhoneScreenTexture();
    const phoneTex = phoneScreenData.texture;
    const badgeTex = createMonitorBadgeTexture();
    const stickyTex = createStickyNoteTexture();
    const monitorAmbientTex = mobile ? createMonitorAmbientTexture() : null;

    const phoneClockInterval = window.setInterval(phoneScreenData.updateClock, 10000);

    const darkChassisMat = new THREE.MeshStandardMaterial({
      color: '#181e29',
      roughness: 0.45,
      metalness: 0.35,
    });
    const darkMetalMat = new THREE.MeshStandardMaterial({
      color: '#11151d',
      roughness: 0.35,
      metalness: 0.72,
    });
    const brushedAluminumMat = new THREE.MeshStandardMaterial({
      color: '#323c4e',
      roughness: 0.32,
      metalness: 0.78,
    });
    const emeraldGlowMat = new THREE.MeshStandardMaterial({
      color: '#34d399',
      emissive: '#10b981',
      emissiveIntensity: 2.2,
      roughness: 0.2,
    });
    const amberGlowMat = new THREE.MeshStandardMaterial({
      color: '#fbbf24',
      emissive: '#f59e0b',
      emissiveIntensity: 1.9,
      roughness: 0.2,
    });

    // 4. Lighting — Moody Studio Vibe (Warm Amber Lamp + Cool Monitor Spill + Rim Light)
    const ambient = new THREE.AmbientLight('#1f2c40', 0.85);
    scene.add(ambient);

    const hemi = new THREE.HemisphereLight('#3b5170', '#120d0a', 0.55);
    scene.add(hemi);

    // Monitor soft emerald-cyan screen spill onto keyboard & desk
    const screenLight = new THREE.PointLight('#38d9a9', 3.4, 10, 1.7);
    screenLight.position.set(0, 2.45, 0.35);
    scene.add(screenLight);

    // Rear monitor bias LED light casting glow on wood slats
    const biasLight = new THREE.PointLight('#0ea5e9', 2.8, 8.5, 1.8);
    biasLight.position.set(0, 2.7, -2.6);
    scene.add(biasLight);

    // Warm desk lamp spotlight + point fill
    const lampSpot = new THREE.SpotLight('#ffad4d', 16, 15, Math.PI / 3.1, 0.62, 1.4);
    lampSpot.position.set(-3.45, 3.35, -0.2);
    lampSpot.target.position.set(-1.35, 0.0, 0.65);
    lampSpot.castShadow = true;
    lampSpot.shadow.mapSize.set(1024, 1024);
    lampSpot.shadow.bias = -0.0005;
    scene.add(lampSpot);
    scene.add(lampSpot.target);

    const lampFill = new THREE.PointLight('#ff9f43', 3.5, 7, 1.8);
    lampFill.position.set(-3.45, 3.05, -0.15);
    scene.add(lampFill);

    // Subtle PC tower interior glow
    const pcGlow = new THREE.PointLight('#10b981', 2.2, 6, 1.8);
    pcGlow.position.set(4.1, 1.45, -0.75);
    scene.add(pcGlow);

    // 5. Desk & Back Studio Wall
    const deskGroup = new THREE.Group();
    scene.add(deskGroup);

    const tabletop = new THREE.Mesh(
      new THREE.BoxGeometry(14.5, 0.36, 6.8),
      new THREE.MeshStandardMaterial({
        map: woodTex,
        roughness: 0.62,
        metalness: 0.08,
      })
    );
    tabletop.position.set(0, -0.18, 0.15);
    tabletop.receiveShadow = true;
    deskGroup.add(tabletop);

    // Steel desk legs
    [-6.2, 6.2].forEach((lx) => {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.28, 5.2, 4.6), darkMetalMat);
      leg.position.set(lx, -2.9, 0.1);
      deskGroup.add(leg);
    });

    // Dark back studio wall
    const backWall = new THREE.Mesh(
      new THREE.PlaneGeometry(34, 18),
      new THREE.MeshStandardMaterial({ color: '#0c1018', roughness: 0.92 })
    );
    backWall.position.set(0, 4.5, -3.55);
    backWall.receiveShadow = true;
    scene.add(backWall);

    // Acoustic wooden wall slats behind monitor
    const slatMat = new THREE.MeshStandardMaterial({
      color: '#251a14',
      roughness: 0.72,
      metalness: 0.05,
    });
    for (let i = -14; i <= 14; i++) {
      const slat = new THREE.Mesh(new THREE.BoxGeometry(0.24, 10, 0.14), slatMat);
      slat.position.set(i * 0.44, 4.4, -3.46);
      slat.receiveShadow = true;
      scene.add(slat);
    }

    // Framed technical poster on left wall
    const posterGroup = new THREE.Group();
    posterGroup.position.set(-4.9, 4.15, -3.35);
    const frameOuter = new THREE.Mesh(new THREE.BoxGeometry(2.35, 2.92, 0.1), darkMetalMat);
    const posterArt = new THREE.Mesh(
      new THREE.PlaneGeometry(2.12, 2.68),
      new THREE.MeshStandardMaterial({ map: posterTex, roughness: 0.4 })
    );
    posterArt.position.z = 0.056;
    posterGroup.add(frameOuter, posterArt);
    scene.add(posterGroup);

    // Floating dark shelf on upper right wall + accent books
    const shelf = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.14, 0.85), darkMetalMat);
    shelf.position.set(4.55, 4.7, -3.05);
    scene.add(shelf);

    const bookColors = ['#065f46', '#92400e', '#1e3a5f', '#312e81'];
    bookColors.forEach((col, idx) => {
      const book = new THREE.Mesh(
        new THREE.BoxGeometry(0.18, 0.82 + (idx % 2) * 0.14, 0.56),
        new THREE.MeshStandardMaterial({ color: col, roughness: 0.65 })
      );
      book.position.set(3.55 + idx * 0.22, 5.18 + (idx % 2) * 0.07, -3.05);
      scene.add(book);
    });

    // Subtle LED bar under shelf
    const shelfLed = new THREE.Mesh(new THREE.BoxGeometry(2.9, 0.04, 0.05), amberGlowMat);
    shelfLed.position.set(4.55, 4.61, -3.32);
    scene.add(shelfLed);

    // 6. Charcoal Felt Desk Mat
    const deskMat = new THREE.Mesh(
      new THREE.BoxGeometry(8.5, 0.03, 3.45),
      new THREE.MeshStandardMaterial({ map: feltTex, roughness: 0.94 })
    );
    deskMat.position.set(-0.05, 0.015, 0.72);
    deskMat.receiveShadow = true;
    scene.add(deskMat);

    // 7. Retro-Modern Dark CRT / Studio Monitor Chassis
    const monitorGroup = new THREE.Group();
    monitorGroup.position.copy(MONITOR_POS);
    monitorGroup.rotation.x = MONITOR_ROT_X;
    scene.add(monitorGroup);

    const bezelPadTop = 0.26;
    const bezelPadBottom = 0.44;
    const bezelPadSide = 0.26;
    const outerW = SCREEN_W + bezelPadSide * 2;
    const outerH = SCREEN_H + bezelPadTop + bezelPadBottom;
    const bezelDepth = 0.26;

    // 4 framing bezel bars so the center stays clean for the recessed CSS3D screen
    const topBar = new THREE.Mesh(
      new THREE.BoxGeometry(outerW, bezelPadTop, bezelDepth),
      darkChassisMat
    );
    topBar.position.set(0, SCREEN_H / 2 + bezelPadTop / 2, 0.01);
    topBar.castShadow = true;

    const bottomBar = new THREE.Mesh(
      new THREE.BoxGeometry(outerW, bezelPadBottom, bezelDepth),
      darkChassisMat
    );
    bottomBar.position.set(0, -SCREEN_H / 2 - bezelPadBottom / 2, 0.01);
    bottomBar.castShadow = true;

    const leftBar = new THREE.Mesh(
      new THREE.BoxGeometry(bezelPadSide, SCREEN_H, bezelDepth),
      darkChassisMat
    );
    leftBar.position.set(-SCREEN_W / 2 - bezelPadSide / 2, 0, 0.01);
    leftBar.castShadow = true;

    const rightBar = new THREE.Mesh(
      new THREE.BoxGeometry(bezelPadSide, SCREEN_H, bezelDepth),
      darkChassisMat
    );
    rightBar.position.set(SCREEN_W / 2 + bezelPadSide / 2, 0, 0.01);
    rightBar.castShadow = true;

    // Back backing plate directly behind the iframe
    const screenBackPlate = new THREE.Mesh(
      new THREE.BoxGeometry(SCREEN_W + 0.1, SCREEN_H + 0.1, 0.12),
      darkMetalMat
    );
    screenBackPlate.position.set(0, 0, -0.1);

    // Chunky retro-modern tapered CRT rear shell
    const rearShell = new THREE.Mesh(
      new THREE.BoxGeometry(outerW * 0.86, outerH * 0.82, 0.78),
      darkChassisMat
    );
    rearShell.position.set(0, -0.05, -0.52);
    rearShell.castShadow = true;

    const rearTaper = new THREE.Mesh(
      new THREE.BoxGeometry(outerW * 0.62, outerH * 0.58, 0.56),
      darkMetalMat
    );
    rearTaper.position.set(0, -0.06, -1.08);
    rearTaper.castShadow = true;

    // Rear bias LED strip
    const rearLed = new THREE.Mesh(
      new THREE.BoxGeometry(outerW * 0.68, 0.07, 0.06),
      emeraldGlowMat
    );
    rearLed.position.set(0, 0.1, -0.92);

    // Monitor front brand badge + emerald power LED
    const badgePlane = new THREE.Mesh(
      new THREE.PlaneGeometry(1.45, 0.18),
      new THREE.MeshBasicMaterial({ map: badgeTex, transparent: true })
    );
    badgePlane.position.set(0, -SCREEN_H / 2 - bezelPadBottom / 2, bezelDepth / 2 + 0.014);

    const powerLed = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.04, 16), emeraldGlowMat);
    powerLed.rotation.x = Math.PI / 2;
    powerLed.position.set(SCREEN_W / 2 - 0.18, -SCREEN_H / 2 - bezelPadBottom / 2, bezelDepth / 2 + 0.01);

    // Subtle front status dots
    const amberDot = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.04, 12), amberGlowMat);
    amberDot.rotation.x = Math.PI / 2;
    amberDot.position.set(SCREEN_W / 2 - 0.36, -SCREEN_H / 2 - bezelPadBottom / 2, bezelDepth / 2 + 0.01);

    // Tactile yellow sticky note stuck on lower-left monitor bezel
    const stickyNote = new THREE.Mesh(
      new THREE.PlaneGeometry(0.48, 0.48),
      new THREE.MeshStandardMaterial({
        map: stickyTex,
        roughness: 0.78,
        metalness: 0.02,
      })
    );
    stickyNote.position.set(-SCREEN_W / 2 + 0.32, -SCREEN_H / 2 - 0.14, bezelDepth / 2 + 0.025);
    stickyNote.rotation.z = 0.075;

    monitorGroup.add(
      topBar,
      bottomBar,
      leftBar,
      rightBar,
      screenBackPlate,
      rearShell,
      rearTaper,
      rearLed,
      badgePlane,
      powerLed,
      amberDot,
      stickyNote
    );

    if (monitorAmbientTex) {
      const ambientScreen = new THREE.Mesh(
        new THREE.PlaneGeometry(SCREEN_W, SCREEN_H),
        new THREE.MeshBasicMaterial({ map: monitorAmbientTex })
      );
      ambientScreen.position.z = 0.04;
      monitorGroup.add(ambientScreen);
    }

    // Monitor Stand Neck & Heavy Base
    const standNeck = new THREE.Mesh(new THREE.BoxGeometry(0.68, 1.35, 0.24), brushedAluminumMat);
    standNeck.position.set(0, 0.68, -1.48);
    standNeck.rotation.x = 0.12;
    standNeck.castShadow = true;

    const standBase = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.1, 1.55), brushedAluminumMat);
    standBase.position.set(0, 0.06, -1.22);
    standBase.castShadow = true;
    standBase.receiveShadow = true;
    scene.add(standNeck, standBase);

    // 8. Mechanical 75% Keyboard + Coiled Cable + Mouse
    const kbGroup = new THREE.Group();
    kbGroup.position.set(-0.25, 0.12, 1.08);
    kbGroup.rotation.x = 0.08;
    const kbCase = new THREE.Mesh(new THREE.BoxGeometry(3.3, 0.18, 1.24), darkChassisMat);
    kbCase.castShadow = true;
    kbCase.receiveShadow = true;
    const kbTop = new THREE.Mesh(
      new THREE.PlaneGeometry(3.14, 1.1),
      new THREE.MeshStandardMaterial({ map: kbTex, roughness: 0.5 })
    );
    kbTop.rotation.x = -Math.PI / 2;
    kbTop.position.y = 0.095;
    const kbStrip = new THREE.Mesh(new THREE.BoxGeometry(3.26, 0.03, 0.04), emeraldGlowMat);
    kbStrip.position.set(0, -0.05, 0.62);
    kbGroup.add(kbCase, kbTop, kbStrip);
    scene.add(kbGroup);

    // Coiled USB cable curve
    const cableCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.9, 0.12, 0.45),
      new THREE.Vector3(-0.9, 0.08, -0.1),
      new THREE.Vector3(-0.4, 0.06, -0.35),
      new THREE.Vector3(0.45, 0.06, -0.42),
      new THREE.Vector3(1.2, 0.06, -1.2),
    ]);
    const cableMesh = new THREE.Mesh(
      new THREE.TubeGeometry(cableCurve, 32, 0.032, 8, false),
      new THREE.MeshStandardMaterial({ color: '#10b981', roughness: 0.6 })
    );
    scene.add(cableMesh);

    // Wireless ergonomic mouse
    const mouseGroup = new THREE.Group();
    mouseGroup.position.set(2.45, 0.1, 1.15);
    const mouseBody = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.24, 0.42, 8, 16),
      darkChassisMat
    );
    mouseBody.rotation.x = Math.PI / 2;
    mouseBody.scale.set(1.1, 1, 0.55);
    mouseBody.castShadow = true;
    const scrollWheel = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.14), emeraldGlowMat);
    scrollWheel.position.set(0, 0.11, -0.16);
    mouseGroup.add(mouseBody, scrollWheel);
    scene.add(mouseGroup);

    // 9. Articulated Studio Desk Lamp (Interactive clickable!)
    const lampGroup = new THREE.Group();
    lampGroup.position.set(-4.45, 0, -0.65);
    lampGroup.rotation.y = 0.48;
    scene.add(lampGroup);

    const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.68, 0.14, 28), darkMetalMat);
    lampBase.position.y = 0.07;
    lampBase.castShadow = true;

    const lowerArm = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.35, 12), brushedAluminumMat);
    lowerArm.position.set(-0.18, 1.18, 0);
    lowerArm.rotation.z = 0.22;
    lowerArm.castShadow = true;

    const joint = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 14), darkChassisMat);
    joint.position.set(-0.42, 2.28, 0);

    const upperArm = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 2.0, 12), brushedAluminumMat);
    upperArm.position.set(0.32, 2.86, 0);
    upperArm.rotation.z = -0.92;
    upperArm.castShadow = true;

    const shade = new THREE.Mesh(
      new THREE.ConeGeometry(0.56, 0.72, 24, 1, true),
      new THREE.MeshStandardMaterial({
        color: '#171c26',
        roughness: 0.42,
        metalness: 0.55,
        side: THREE.DoubleSide,
      })
    );
    shade.position.set(1.15, 3.22, 0);
    shade.rotation.z = 0.45;
    shade.castShadow = true;

    const bulbMat = new THREE.MeshStandardMaterial({
      color: '#ffe4b5',
      emissive: '#ffaa33',
      emissiveIntensity: 3.4,
      roughness: 0.15,
    });
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 16), bulbMat);
    bulb.position.set(1.22, 3.05, 0);

    lampGroup.add(lampBase, lowerArm, joint, upperArm, shade, bulb);
    lampVisualRef.current = { spot: lampSpot, point: lampFill, bulbMat };

    // 10. Custom PC Tower with Clickable Spinning RGB Fans
    let pcRgbIdx = 0;
    const pcAccentMat = new THREE.MeshStandardMaterial({
      color: PC_RGB_PALETTE[0],
      emissive: PC_RGB_PALETTE[0],
      emissiveIntensity: 2.2,
      roughness: 0.2,
    });

    const pcGroup = new THREE.Group();
    pcGroup.position.set(4.85, 1.42, -0.95);
    pcGroup.rotation.y = -0.22;
    scene.add(pcGroup);

    const pcBody = new THREE.Mesh(new THREE.BoxGeometry(1.55, 2.84, 2.75), darkChassisMat);
    pcBody.castShadow = true;
    pcBody.receiveShadow = true;
    pcGroup.add(pcBody);

    // Smoked glass left panel facing the desk
    const glassPanel = new THREE.Mesh(
      new THREE.PlaneGeometry(2.35, 2.35),
      new THREE.MeshPhysicalMaterial({
        color: '#0b1620',
        roughness: 0.12,
        metalness: 0.2,
        transparent: true,
        opacity: 0.55,
      })
    );
    glassPanel.rotation.y = -Math.PI / 2;
    glassPanel.position.set(-0.785, 0.04, 0);
    pcGroup.add(glassPanel);

    // Front glowing light strip
    const pcFrontLed = new THREE.Mesh(new THREE.BoxGeometry(0.06, 2.4, 0.06), pcAccentMat);
    pcFrontLed.position.set(-0.62, 0, 1.38);
    pcGroup.add(pcFrontLed);

    // 2 Rotating Cooling Fans inside front/side of PC
    const fans: THREE.Group[] = [];
    [0.52, -0.42].forEach((fy) => {
      const fan = new THREE.Group();
      fan.position.set(-0.72, fy, 0.58);
      fan.rotation.y = -Math.PI / 2;

      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.032, 10, 24), pcAccentMat);
      fan.add(ring);

      for (let b = 0; b < 5; b++) {
        const blade = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.3, 0.02), brushedAluminumMat);
        const angle = (b * Math.PI * 2) / 5;
        blade.position.set(Math.cos(angle) * 0.16, Math.sin(angle) * 0.16, 0);
        blade.rotation.z = angle + 0.4;
        fan.add(blade);
      }

      pcGroup.add(fan);
      fans.push(fan);
    });

    // GPU amber light bar inside PC
    const gpuBar = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.07, 1.35), amberGlowMat);
    gpuBar.position.set(-0.66, -0.05, -0.15);
    pcGroup.add(gpuBar);

    // 11. Coffee Mug + Coaster + Rising Steam
    const mugGroup = new THREE.Group();
    mugGroup.position.set(-3.1, 0, 1.28);
    scene.add(mugGroup);

    const coaster = new THREE.Mesh(
      new THREE.CylinderGeometry(0.46, 0.46, 0.04, 24),
      new THREE.MeshStandardMaterial({ color: '#5c4033', roughness: 0.9 })
    );
    coaster.position.y = 0.02;

    const mug = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.28, 0.68, 24),
      new THREE.MeshStandardMaterial({ color: '#d6d3d1', roughness: 0.35 })
    );
    mug.position.y = 0.38;
    mug.castShadow = true;

    const coffee = new THREE.Mesh(
      new THREE.CircleGeometry(0.29, 20),
      new THREE.MeshStandardMaterial({ color: '#2b160c', roughness: 0.2 })
    );
    coffee.rotation.x = -Math.PI / 2;
    coffee.position.y = 0.69;

    const handle = new THREE.Mesh(
      new THREE.TorusGeometry(0.17, 0.04, 10, 18, Math.PI),
      new THREE.MeshStandardMaterial({ color: '#d6d3d1', roughness: 0.35 })
    );
    handle.rotation.z = -Math.PI / 2;
    handle.position.set(0.3, 0.38, 0);

    mugGroup.add(coaster, mug, coffee, handle);

    // Rising translucent coffee steam wisps
    const steamCount = 22;
    const steamPositions = new Float32Array(steamCount * 3);
    const steamSeeds = new Float32Array(steamCount);
    for (let i = 0; i < steamCount; i++) {
      steamSeeds[i] = Math.random();
      steamPositions[i * 3] = (Math.random() - 0.5) * 0.22;
      steamPositions[i * 3 + 1] = 0.78 + steamSeeds[i] * 0.95;
      steamPositions[i * 3 + 2] = (Math.random() - 0.5) * 0.22;
    }
    const steamGeo = new THREE.BufferGeometry();
    steamGeo.setAttribute('position', new THREE.BufferAttribute(steamPositions, 3));
    const steamMat = new THREE.PointsMaterial({
      color: '#e2e8f0',
      size: 0.11,
      transparent: true,
      opacity: 0.2,
      depthWrite: false,
    });
    const steamPoints = new THREE.Points(steamGeo, steamMat);
    mugGroup.add(steamPoints);

    // 12. Flagship Smartphone on Wireless Charging Desk Dock
    const phoneDock = new THREE.Group();
    phoneDock.position.set(PHONE_POS.x, 0, PHONE_POS.z);
    phoneDock.rotation.y = PHONE_ROT_Y;

    const dockBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.42, 0.48, 0.08, 28),
      darkMetalMat
    );
    dockBase.position.y = 0.04;
    dockBase.castShadow = true;
    dockBase.receiveShadow = true;

    const dockRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.41, 0.015, 8, 32),
      emeraldGlowMat
    );
    dockRing.rotation.x = Math.PI / 2;
    dockRing.position.y = 0.085;

    const dockStem = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.72, 0.1),
      brushedAluminumMat
    );
    dockStem.position.set(0, 0.42, -0.14);
    dockStem.rotation.x = -0.22;
    dockStem.castShadow = true;

    phoneDock.add(dockBase, dockRing, dockStem);
    scene.add(phoneDock);

    const phoneGroup = new THREE.Group();
    phoneGroup.position.copy(PHONE_POS);
    phoneGroup.rotation.order = 'YXZ';
    phoneGroup.rotation.y = PHONE_ROT_Y;
    phoneGroup.rotation.x = PHONE_ROT_X;

    const phoneOuterW = PHONE_W + 0.075;
    const phoneOuterH = PHONE_H + 0.085;
    const phoneBody = new THREE.Mesh(
      new THREE.BoxGeometry(phoneOuterW, phoneOuterH, 0.075),
      brushedAluminumMat
    );
    phoneBody.castShadow = true;

    const phoneFrontRim = new THREE.Mesh(
      new THREE.BoxGeometry(PHONE_W + 0.04, PHONE_H + 0.045, 0.082),
      darkMetalMat
    );

    const powerBtn = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.16, 0.025), darkMetalMat);
    powerBtn.position.set(phoneOuterW / 2 + 0.008, 0.16, 0);

    const volUpBtn = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.12, 0.025), darkMetalMat);
    volUpBtn.position.set(-phoneOuterW / 2 - 0.008, 0.24, 0);

    const volDownBtn = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.12, 0.025), darkMetalMat);
    volDownBtn.position.set(-phoneOuterW / 2 - 0.008, 0.08, 0);

    phoneGroup.add(phoneBody, phoneFrontRim, powerBtn, volUpBtn, volDownBtn);

    if (!mobile) {
      const phoneScreen = new THREE.Mesh(
        new THREE.PlaneGeometry(PHONE_W, PHONE_H),
        new THREE.MeshBasicMaterial({ map: phoneTex })
      );
      phoneScreen.position.z = 0.044;
      phoneGroup.add(phoneScreen);
    }
    scene.add(phoneGroup);

    // 13. Potted Succulent on Right Back Corner
    const plantGroup = new THREE.Group();
    plantGroup.position.set(3.42, 0, -1.78);
    const pot = new THREE.Mesh(
      new THREE.CylinderGeometry(0.38, 0.28, 0.56, 18),
      new THREE.MeshStandardMaterial({ color: '#334155', roughness: 0.78 })
    );
    pot.position.y = 0.28;
    pot.castShadow = true;
    plantGroup.add(pot);

    const leafMat = new THREE.MeshStandardMaterial({ color: '#15803d', roughness: 0.55 });
    for (let i = 0; i < 8; i++) {
      const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.46, 6), leafMat);
      const angle = (i * Math.PI * 2) / 8;
      leaf.position.set(Math.cos(angle) * 0.14, 0.66, Math.sin(angle) * 0.14);
      leaf.rotation.z = -Math.cos(angle) * 0.48;
      leaf.rotation.x = Math.sin(angle) * 0.48;
      plantGroup.add(leaf);
    }
    scene.add(plantGroup);

    // 13b. Mini Framed Desk Photo under the Monitor
    const deskPhotoTex = new THREE.TextureLoader().load('/desk-photo.jpg');
    deskPhotoTex.colorSpace = THREE.SRGBColorSpace;
    deskPhotoTex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());

    const photoFrameGroup = new THREE.Group();
    photoFrameGroup.position.set(1.62, 0.37, -0.28);
    photoFrameGroup.rotation.order = 'YXZ';
    photoFrameGroup.rotation.y = -0.18;
    photoFrameGroup.rotation.x = -0.22;

    const frameWoodMat = new THREE.MeshStandardMaterial({
      color: '#3f2a1d',
      roughness: 0.52,
      metalness: 0.08,
    });
    const frameW = 0.7;
    const frameH = 0.7;
    const frameThick = 0.055;
    const rail = 0.055;

    const pfBack = new THREE.Mesh(
      new THREE.BoxGeometry(frameW - 0.02, frameH - 0.02, 0.025),
      darkMetalMat
    );
    pfBack.position.z = -0.015;
    pfBack.castShadow = true;

    const pfTop = new THREE.Mesh(new THREE.BoxGeometry(frameW, rail, frameThick), frameWoodMat);
    pfTop.position.set(0, frameH / 2 - rail / 2, 0.01);
    pfTop.castShadow = true;

    const pfBot = new THREE.Mesh(new THREE.BoxGeometry(frameW, rail, frameThick), frameWoodMat);
    pfBot.position.set(0, -frameH / 2 + rail / 2, 0.01);
    pfBot.castShadow = true;

    const pfLeft = new THREE.Mesh(
      new THREE.BoxGeometry(rail, frameH - rail * 2, frameThick),
      frameWoodMat
    );
    pfLeft.position.set(-frameW / 2 + rail / 2, 0, 0.01);
    pfLeft.castShadow = true;

    const pfRight = new THREE.Mesh(
      new THREE.BoxGeometry(rail, frameH - rail * 2, frameThick),
      frameWoodMat
    );
    pfRight.position.set(frameW / 2 - rail / 2, 0, 0.01);
    pfRight.castShadow = true;

    const pfMatBoard = new THREE.Mesh(
      new THREE.PlaneGeometry(frameW - rail * 2, frameH - rail * 2),
      new THREE.MeshStandardMaterial({ color: '#f3efe8', roughness: 0.85 })
    );
    pfMatBoard.position.z = 0.008;

    const pfPhoto = new THREE.Mesh(
      new THREE.PlaneGeometry(frameW - rail * 2 - 0.06, frameH - rail * 2 - 0.06),
      new THREE.MeshStandardMaterial({
        map: deskPhotoTex,
        emissiveMap: deskPhotoTex,
        emissive: new THREE.Color('#ffffff'),
        emissiveIntensity: 0.28,
        roughness: 0.35,
      })
    );
    pfPhoto.position.z = 0.012;

    const pfStand = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.42, 0.025), frameWoodMat);
    pfStand.position.set(0, -0.08, -0.15);
    pfStand.rotation.x = 0.48;
    pfStand.castShadow = true;

    photoFrameGroup.add(pfBack, pfTop, pfBot, pfLeft, pfRight, pfMatBoard, pfPhoto, pfStand);
    scene.add(photoFrameGroup);

    // 14. Floating Ambient Dust Motes
    const moteCount = 90;
    const motePositions = new Float32Array(moteCount * 3);
    for (let i = 0; i < moteCount; i++) {
      motePositions[i * 3] = (Math.random() - 0.5) * 11;
      motePositions[i * 3 + 1] = 0.4 + Math.random() * 5.2;
      motePositions[i * 3 + 2] = -2.8 + Math.random() * 5.5;
    }
    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute('position', new THREE.BufferAttribute(motePositions, 3));
    const moteMat = new THREE.PointsMaterial({
      color: '#fde68a',
      size: 0.045,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
    });
    const dustMotes = new THREE.Points(moteGeo, moteMat);
    scene.add(dustMotes);

    // 15. Pointer Orbit / Parallax + Raycast on 3D Lamp
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const mouseParallax = { x: 0, y: 0 };
    let isDragging = false;
    let dragMoved = false;
    let lastX = 0;
    let lastY = 0;

    const onPointerDown = (e: PointerEvent) => {
      if (!startedRef.current) return;
      isDragging = true;
      dragMoved = false;
      lastX = e.clientX;
      lastY = e.clientY;
      // Temporarily disable iframe pointer events while dragging camera smoothly
      screenHolder.style.pointerEvents = 'none';
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      mouseParallax.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      mouseParallax.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

      if (!isDragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      if (Math.abs(dx) + Math.abs(dy) > 3) dragMoved = true;
      lastX = e.clientX;
      lastY = e.clientY;

      orbitOffsetRef.current.yaw = THREE.MathUtils.clamp(
        orbitOffsetRef.current.yaw - dx * 0.0042,
        -0.62,
        0.62
      );
      orbitOffsetRef.current.pitch = THREE.MathUtils.clamp(
        orbitOffsetRef.current.pitch - dy * 0.0032,
        -0.28,
        0.34
      );
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!isDragging) return;
      isDragging = false;
      screenHolder.style.pointerEvents = 'auto';

      // Click without drag: check interactive 3D objects (Desk Lamp, PC Tower RGB, 3D Phone)
      if (!dragMoved && startedRef.current) {
        const rect = renderer.domElement.getBoundingClientRect();
        pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);

        if (raycaster.intersectObjects(lampGroup.children, true).length > 0) {
          onToggleLampRef.current();
        } else if (raycaster.intersectObjects(pcGroup.children, true).length > 0) {
          pcRgbIdx = (pcRgbIdx + 1) % PC_RGB_PALETTE.length;
          const nextHex = PC_RGB_PALETTE[pcRgbIdx];
          pcAccentMat.color.set(nextHex);
          pcAccentMat.emissive.set(nextHex);
          pcGlow.color.set(nextHex);
          onPcRgbCycleRef.current();
        } else if (!mobile && raycaster.intersectObjects(phoneGroup.children, true).length > 0) {
          onSelectPresetRef.current(presetRef.current === 'phone' ? 'desk' : 'phone');
        }
      }
    };

    const onWheel = (e: WheelEvent) => {
      if (!startedRef.current) return;
      orbitOffsetRef.current.zoom = THREE.MathUtils.clamp(
        orbitOffsetRef.current.zoom + e.deltaY * 0.0022,
        -1.5,
        2.1
      );
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('wheel', onWheel, { passive: true });

    const onResize = () => {
      viewW = container.clientWidth || window.innerWidth;
      viewH = container.clientHeight || window.innerHeight;
      camera.aspect = viewW / viewH;
      camera.updateProjectionMatrix();
      renderer.setSize(viewW, viewH);
    };
    window.addEventListener('resize', onResize);

    // Precompute target screen corners (3D Monitor on Desktop, 3D Smartphone on Mobile)
    const targetGroup = mobile ? phoneGroup : monitorGroup;
    const targetW = mobile ? PHONE_W : SCREEN_W;
    const targetH = mobile ? PHONE_H : SCREEN_H;
    const screenPlaneZ = mobile ? 0.046 : 0.09;

    const localTL = new THREE.Vector3(-targetW / 2, targetH / 2, screenPlaneZ);
    const localTR = new THREE.Vector3(targetW / 2, targetH / 2, screenPlaneZ);
    const localBL = new THREE.Vector3(-targetW / 2, -targetH / 2, screenPlaneZ);
    const localBR = new THREE.Vector3(targetW / 2, -targetH / 2, screenPlaneZ);
    const projTL = new THREE.Vector3();
    const projTR = new THREE.Vector3();
    const projBL = new THREE.Vector3();
    const projBR = new THREE.Vector3();

    const phoneNormal = new THREE.Vector3(0, 0, 1).applyQuaternion(phoneGroup.quaternion).normalize();
    const phoneUp = new THREE.Vector3(0, 1, 0).applyQuaternion(phoneGroup.quaternion).normalize();

    const getPhoneFocusPose = (fillFactor: number): { pos: THREE.Vector3; target: THREE.Vector3 } => {
      const aspect = Math.max(0.35, viewW / Math.max(1, viewH));
      const halfTanV = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      const halfTanH = halfTanV * aspect;

      const distH = (PHONE_H * 0.56) / (fillFactor * halfTanV);
      const distW = (PHONE_W * 0.62) / (0.86 * halfTanH);
      const dist = Math.max(distH, distW);

      const target = PHONE_POS.clone().addScaledVector(phoneUp, -0.02);
      const pos = target.clone().addScaledVector(phoneNormal, dist);
      return { pos, target };
    };

    const syncScreenOverlay = () => {
      targetGroup.updateMatrixWorld(true);
      camera.updateMatrixWorld(true);

      projTL.copy(localTL).applyMatrix4(targetGroup.matrixWorld).project(camera);
      projTR.copy(localTR).applyMatrix4(targetGroup.matrixWorld).project(camera);
      projBL.copy(localBL).applyMatrix4(targetGroup.matrixWorld).project(camera);
      projBR.copy(localBR).applyMatrix4(targetGroup.matrixWorld).project(camera);

      // Hide overlay if any corner is behind the camera plane
      if (projTL.z > 1 || projTR.z > 1 || projBL.z > 1 || projBR.z > 1) {
        screenHolder.style.visibility = 'hidden';
        return;
      }

      const matrix = computeQuadMatrix3d(
        overlayPxW,
        overlayPxH,
        { x: (projTL.x * 0.5 + 0.5) * viewW, y: (-projTL.y * 0.5 + 0.5) * viewH },
        { x: (projTR.x * 0.5 + 0.5) * viewW, y: (-projTR.y * 0.5 + 0.5) * viewH },
        { x: (projBL.x * 0.5 + 0.5) * viewW, y: (-projBL.y * 0.5 + 0.5) * viewH },
        { x: (projBR.x * 0.5 + 0.5) * viewW, y: (-projBR.y * 0.5 + 0.5) * viewH }
      );

      if (matrix) {
        screenHolder.style.visibility = 'visible';
        screenHolder.style.transform = matrix;
      }
    };

    // Notify host that the 3D desk is mounted & ready
    onSceneReady();

    // 16. Main Animation Loop
    const clock = new THREE.Clock();
    let rafId = 0;
    const desiredPos = new THREE.Vector3();
    const desiredTarget = new THREE.Vector3();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      // Rotate PC fans
      fans.forEach((fan, idx) => {
        fan.rotation.z += dt * (4.2 + idx * 0.8);
      });

      // Gentle dust drift & curling coffee steam
      dustMotes.rotation.y = elapsed * 0.025;
      dustMotes.position.y = Math.sin(elapsed * 0.35) * 0.08;

      const sPos = steamGeo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < steamCount; i++) {
        const phase = (steamSeeds[i] + elapsed * 0.22) % 1;
        sPos.setXYZ(
          i,
          Math.sin(elapsed * 1.4 + i * 1.9) * (0.06 + phase * 0.14),
          0.74 + phase * 1.05,
          Math.cos(elapsed * 1.1 + i * 1.3) * (0.05 + phase * 0.11)
        );
      }
      sPos.needsUpdate = true;

      // Smoothly transition lighting mood & lamp intensity
      const moodCfg = MOOD_THEMES[moodRef.current];
      const moodLerp = dt * 4.2;
      (scene.background as THREE.Color).lerp(new THREE.Color(moodCfg.bg), moodLerp);
      if (scene.fog instanceof THREE.FogExp2) {
        scene.fog.color.lerp(new THREE.Color(moodCfg.bg), moodLerp);
      }
      ambient.color.lerp(new THREE.Color(moodCfg.ambientColor), moodLerp);
      ambient.intensity = THREE.MathUtils.lerp(ambient.intensity, moodCfg.ambientInt, moodLerp);
      hemi.color.lerp(new THREE.Color(moodCfg.hemiSky), moodLerp);
      hemi.intensity = THREE.MathUtils.lerp(hemi.intensity, moodCfg.hemiInt, moodLerp);
      biasLight.color.lerp(new THREE.Color(moodCfg.biasColor), moodLerp);
      biasLight.intensity = THREE.MathUtils.lerp(biasLight.intensity, moodCfg.biasInt, moodLerp);
      screenLight.color.lerp(new THREE.Color(moodCfg.screenColor), moodLerp);
      renderer.toneMappingExposure = THREE.MathUtils.lerp(
        renderer.toneMappingExposure,
        moodCfg.exposure,
        moodLerp
      );

      const targetSpot = lampOnRef.current ? moodCfg.lampSpotInt : 0;
      const targetPoint = lampOnRef.current ? 3.5 : 0;
      const targetEmissive = lampOnRef.current ? 3.4 : 0.05;
      if (lampVisualRef.current.spot && lampVisualRef.current.point && lampVisualRef.current.bulbMat) {
        lampVisualRef.current.spot.color.lerp(new THREE.Color(moodCfg.lampColor), moodLerp);
        lampVisualRef.current.point.color.lerp(new THREE.Color(moodCfg.lampColor), moodLerp);
        lampVisualRef.current.spot.intensity = THREE.MathUtils.lerp(
          lampVisualRef.current.spot.intensity,
          targetSpot,
          dt * 7
        );
        lampVisualRef.current.point.intensity = THREE.MathUtils.lerp(
          lampVisualRef.current.point.intensity,
          targetPoint,
          dt * 7
        );
        lampVisualRef.current.bulbMat.emissiveIntensity = THREE.MathUtils.lerp(
          lampVisualRef.current.bulbMat.emissiveIntensity,
          targetEmissive,
          dt * 7
        );
      }

      // Subtle screen glow breathing
      screenLight.intensity = 3.2 + Math.sin(elapsed * 1.4) * 0.18;

      // Compute camera target pose
      let basePos: THREE.Vector3;
      let baseTarget: THREE.Vector3;

      if (!startedRef.current) {
        basePos = PRESET_VIEWS.boot.pos;
        baseTarget = PRESET_VIEWS.boot.target;
      } else if (presetRef.current === 'phone') {
        const pose = getPhoneFocusPose(mobile ? 0.72 : 0.76);
        basePos = pose.pos;
        baseTarget = pose.target;
      } else if (mobile && presetRef.current === 'desk') {
        const pose = getPhoneFocusPose(0.42);
        basePos = pose.pos.clone().add(new THREE.Vector3(1.15, 0.7, 0.9));
        baseTarget = new THREE.Vector3(-2.1, 1.35, -0.2);
      } else {
        const presetKey =
          presetRef.current === 'monitor' || presetRef.current === 'closeup'
            ? presetRef.current
            : 'desk';
        basePos = PRESET_VIEWS[presetKey].pos;
        baseTarget = PRESET_VIEWS[presetKey].target;
      }

      desiredTarget.copy(baseTarget);

      const offsetVec = basePos.clone().sub(baseTarget);
      const spherical = new THREE.Spherical().setFromVector3(offsetVec);

      if (startedRef.current) {
        const parallaxScale =
          mobile || presetRef.current === 'phone'
            ? 0.008
            : presetRef.current === 'desk'
              ? 0.042
              : 0.014;
        spherical.theta += orbitOffsetRef.current.yaw + mouseParallax.x * parallaxScale;
        spherical.phi = THREE.MathUtils.clamp(
          spherical.phi + orbitOffsetRef.current.pitch + mouseParallax.y * (parallaxScale * 0.65),
          0.92,
          1.76
        );
        spherical.radius = THREE.MathUtils.clamp(
          spherical.radius + orbitOffsetRef.current.zoom,
          mobile ? 1.5 : 2.6,
          8.6
        );
      } else {
        // Gentle cinematic hover before power-on
        spherical.theta += Math.sin(elapsed * 0.25) * 0.12;
      }

      desiredPos.copy(desiredTarget).add(new THREE.Vector3().setFromSpherical(spherical));

      const damp = 1 - Math.exp(-5.2 * dt);
      camera.position.lerp(desiredPos, damp);
      currentLookAt.lerp(desiredTarget, damp);
      camera.lookAt(currentLookAt);

      renderer.render(scene, camera);
      syncScreenOverlay();
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.clearInterval(phoneClockInterval);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('wheel', onWheel);
      window.removeEventListener('resize', onResize);

      woodTex.dispose();
      feltTex.dispose();
      kbTex.dispose();
      posterTex.dispose();
      phoneTex.dispose();
      badgeTex.dispose();
      stickyTex.dispose();
      deskPhotoTex.dispose();
      monitorAmbientTex?.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      if (overlayLayer.parentNode === container) {
        container.removeChild(overlayLayer);
      }
    };
  }, [mobile, osSrc, iframeRef, onSceneReady]);

  return (
    <div
      ref={containerRef}
      className="relative h-full w-full overflow-hidden cursor-grab active:cursor-grabbing"
    />
  );
}
