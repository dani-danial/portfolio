import * as THREE from 'three';
import { formatMalaysiaClockShort, formatMalaysiaDateShort } from '../lib/time';

function createCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  return [canvas, ctx];
}

export function createWoodTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = createCanvas(1024, 512);
  ctx.fillStyle = '#2a1d15';
  ctx.fillRect(0, 0, 1024, 512);

  // Layered warm dark walnut wood grain
  for (let i = 0; i < 240; i++) {
    const y = Math.random() * 512;
    const h = 1 + Math.random() * 6;
    const shade = 22 + Math.floor(Math.random() * 24);
    ctx.fillStyle = `rgba(${shade + 18}, ${shade + 5}, ${Math.max(8, shade - 6)}, ${0.18 + Math.random() * 0.25})`;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(
      340,
      y + (Math.random() - 0.5) * 14,
      680,
      y + (Math.random() - 0.5) * 14,
      1024,
      y + (Math.random() - 0.5) * 8
    );
    ctx.lineTo(1024, y + h);
    ctx.lineTo(0, y + h);
    ctx.closePath();
    ctx.fill();
  }

  // Subtle plank seams
  ctx.strokeStyle = 'rgba(10, 6, 4, 0.32)';
  ctx.lineWidth = 2;
  for (let y = 128; y < 512; y += 128) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1024, y);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1.5, 1);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createFeltTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = createCanvas(512, 256);
  ctx.fillStyle = '#131720';
  ctx.fillRect(0, 0, 512, 256);

  for (let i = 0; i < 9000; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 256;
    const v = 16 + Math.floor(Math.random() * 24);
    ctx.fillStyle = `rgba(${v}, ${v + 4}, ${v + 12}, 0.28)`;
    ctx.fillRect(x, y, 2, 1);
  }

  // Subtle stitched edge border
  ctx.strokeStyle = 'rgba(52, 211, 153, 0.16)';
  ctx.lineWidth = 2;
  ctx.setLineDash([6, 5]);
  ctx.strokeRect(8, 8, 496, 240);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createKeyboardTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = createCanvas(1024, 384);
  ctx.fillStyle = '#0d1118';
  ctx.fillRect(0, 0, 1024, 384);

  const rows = [
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.8],
    [1.4, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.4],
    [1.7, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.1],
    [2.2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.6, 1],
    [1.3, 1.3, 1.3, 5.7, 1.2, 1.2, 1, 1, 1],
  ];

  const pad = 16;
  const gap = 8;
  const rowH = (384 - pad * 2 - gap * (rows.length - 1)) / rows.length;

  rows.forEach((row, rIdx) => {
    const totalUnits = row.reduce((acc, u) => acc + u, 0);
    const usableW = 1024 - pad * 2 - gap * (row.length - 1);
    const unitW = usableW / totalUnits;
    let x = pad;
    const y = pad + rIdx * (rowH + gap);

    row.forEach((u, cIdx) => {
      const w = u * unitW;
      const isEsc = rIdx === 0 && cIdx === 0;
      const isEnter = rIdx === 2 && cIdx === row.length - 1;
      const isArrow = (rIdx === 4 && cIdx >= row.length - 3) || (rIdx === 3 && cIdx === row.length - 1);
      const isSpace = rIdx === 4 && cIdx === 3;

      if (isEsc) {
        ctx.fillStyle = '#059669';
      } else if (isEnter) {
        ctx.fillStyle = '#10b981';
      } else if (isArrow) {
        ctx.fillStyle = '#b45309';
      } else if (isSpace) {
        ctx.fillStyle = '#1e2636';
      } else {
        ctx.fillStyle = '#19202e';
      }

      ctx.beginPath();
      ctx.roundRect(x, y, w, rowH, 6);
      ctx.fill();

      // Subtle top keycap highlight
      ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
      ctx.beginPath();
      ctx.roundRect(x + 4, y + 3, w - 8, rowH * 0.45, 4);
      ctx.fill();

      // Faint legend bar
      ctx.fillStyle = isEsc || isEnter ? 'rgba(236, 253, 245, 0.85)' : 'rgba(148, 163, 184, 0.35)';
      ctx.fillRect(x + 10, y + 12, Math.min(18, w - 20), 4);

      x += w + gap;
    });
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createPosterTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = createCanvas(512, 640);
  ctx.fillStyle = '#0b1019';
  ctx.fillRect(0, 0, 512, 640);

  // Subtle technical blueprint grid
  ctx.strokeStyle = 'rgba(52, 211, 153, 0.08)';
  ctx.lineWidth = 1;
  for (let x = 24; x < 512; x += 32) {
    ctx.beginPath();
    ctx.moveTo(x, 24);
    ctx.lineTo(x, 616);
    ctx.stroke();
  }
  for (let y = 24; y < 640; y += 32) {
    ctx.beginPath();
    ctx.moveTo(24, y);
    ctx.lineTo(488, y);
    ctx.stroke();
  }

  // Border
  ctx.strokeStyle = 'rgba(52, 211, 153, 0.35)';
  ctx.lineWidth = 3;
  ctx.strokeRect(26, 26, 460, 588);

  // Geometric node/network emblem
  ctx.strokeStyle = '#34d399';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(256, 240, 108, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(256, 240, 74, 0.3, Math.PI * 1.7);
  ctx.stroke();

  // Concentric ticks
  for (let a = 0; a < 12; a++) {
    const rad = (a * Math.PI) / 6;
    ctx.strokeStyle = a % 3 === 0 ? '#34d399' : 'rgba(148, 163, 184, 0.4)';
    ctx.beginPath();
    ctx.moveTo(256 + Math.cos(rad) * 116, 240 + Math.sin(rad) * 116);
    ctx.lineTo(256 + Math.cos(rad) * 134, 240 + Math.sin(rad) * 134);
    ctx.stroke();
  }

  ctx.fillStyle = '#e2e8f0';
  ctx.font = '700 34px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('NETCENTRIC', 256, 428);

  ctx.fillStyle = '#34d399';
  ctx.font = '600 22px monospace';
  ctx.fillText('CDCS251 // WORKSTATION', 256, 468);

  ctx.fillStyle = '#94a3b8';
  ctx.font = '400 18px monospace';
  ctx.fillText('DANIAL DANNY · DANI-DANIAL', 256, 514);
  ctx.fillText('MOBILE · AI · FORENSICS · WEB', 256, 546);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createPhoneScreenTexture(): {
  texture: THREE.CanvasTexture;
  updateClock: () => void;
} {
  const [canvas, ctx] = createCanvas(256, 512);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;

  const draw = () => {
    const now = new Date();
    const clockText = formatMalaysiaClockShort(now);
    const dateText = formatMalaysiaDateShort(now).toUpperCase();

    const grad = ctx.createLinearGradient(0, 0, 256, 512);
    grad.addColorStop(0, '#071720');
    grad.addColorStop(0.55, '#0b1220');
    grad.addColorStop(1, '#1c120b');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 512);

    // Subtle emerald glow orb
    const orb = ctx.createRadialGradient(128, 175, 10, 128, 175, 110);
    orb.addColorStop(0, 'rgba(52, 211, 153, 0.35)');
    orb.addColorStop(1, 'rgba(52, 211, 153, 0)');
    ctx.fillStyle = orb;
    ctx.fillRect(0, 0, 256, 512);

    ctx.fillStyle = '#f8fafc';
    ctx.font = '700 46px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(clockText, 128, 132);

    ctx.fillStyle = '#94a3b8';
    ctx.font = '500 14px monospace';
    ctx.fillText(`${dateText} · MYT`, 128, 162);

    ctx.fillStyle = '#34d399';
    ctx.font = '500 15px monospace';
    ctx.fillText('DANIAL.OS MOBILE', 128, 192);

    // Notification card
    ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
    ctx.beginPath();
    ctx.roundRect(22, 240, 212, 86, 16);
    ctx.fill();
    ctx.strokeStyle = 'rgba(52, 211, 153, 0.35)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#e2e8f0';
    ctx.font = '600 15px sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('GitHub · dani-danial', 38, 272);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '400 13px sans-serif';
    ctx.fillText('7 public repos online', 38, 298);

    texture.needsUpdate = true;
  };

  draw();
  return { texture, updateClock: draw };
}

export function createMonitorBadgeTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = createCanvas(512, 64);
  ctx.clearRect(0, 0, 512, 64);
  ctx.fillStyle = '#94a3b8';
  ctx.font = '600 26px monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('DANIAL // CRT-251', 256, 32);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createMonitorAmbientTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = createCanvas(640, 400);
  ctx.fillStyle = '#070b12';
  ctx.fillRect(0, 0, 640, 400);

  // Subtle aurora glows
  const g1 = ctx.createRadialGradient(140, 90, 10, 140, 90, 220);
  g1.addColorStop(0, 'rgba(16, 185, 129, 0.28)');
  g1.addColorStop(1, 'rgba(16, 185, 129, 0)');
  ctx.fillStyle = g1;
  ctx.fillRect(0, 0, 640, 400);

  const g2 = ctx.createRadialGradient(520, 320, 10, 520, 320, 220);
  g2.addColorStop(0, 'rgba(245, 158, 11, 0.22)');
  g2.addColorStop(1, 'rgba(245, 158, 11, 0)');
  ctx.fillStyle = g2;
  ctx.fillRect(0, 0, 640, 400);

  // Top bar
  ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
  ctx.fillRect(0, 0, 640, 24);
  ctx.fillStyle = '#34d399';
  ctx.font = '700 11px monospace';
  ctx.fillText('DANIAL.OS v2.6', 14, 16);

  // Stylized glowing OS window mockup in background
  ctx.fillStyle = 'rgba(11, 17, 28, 0.92)';
  ctx.strokeStyle = 'rgba(52, 211, 153, 0.45)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(105, 52, 430, 260, 10);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#e2e8f0';
  ctx.font = '700 20px monospace';
  ctx.fillText('DANIAL DANNY', 132, 102);
  ctx.fillStyle = '#34d399';
  ctx.font = '500 13px monospace';
  ctx.fillText('NETCENTRIC COMPUTING · CDCS251', 132, 128);

  // Faux code/repo bars
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = i % 2 === 0 ? 'rgba(52, 211, 153, 0.22)' : 'rgba(148, 163, 184, 0.14)';
    ctx.beginPath();
    ctx.roundRect(132, 156 + i * 26, 220 + (i % 3) * 65, 14, 4);
    ctx.fill();
  }

  // Bottom dock pill
  ctx.fillStyle = 'rgba(15, 23, 42, 0.88)';
  ctx.beginPath();
  ctx.roundRect(215, 348, 210, 34, 12);
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createStickyNoteTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = createCanvas(256, 256);
  const grad = ctx.createLinearGradient(0, 0, 256, 256);
  grad.addColorStop(0, '#fef08a');
  grad.addColorStop(1, '#facc15');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  ctx.fillStyle = 'rgba(180, 83, 9, 0.14)';
  ctx.fillRect(0, 0, 256, 34);

  ctx.fillStyle = '#0f172a';
  ctx.font = '700 26px "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Open for', 128, 90);
  ctx.fillText('Internships!', 128, 126);

  ctx.fillStyle = '#047857';
  ctx.font = '700 22px monospace';
  ctx.fillText('CGPA 3.40 ✓', 128, 174);

  ctx.fillStyle = '#475569';
  ctx.font = '600 15px monospace';
  ctx.fillText('UiTM · CDCS251', 128, 212);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
