import * as THREE from "three";

/**
 * Procedural texture generators for realistic wet cortical tissue,
 * bioluminescent action-potential sprites, sacred geometry mandalas,
 * and quantum interference fields — zero external assets required offline.
 */

function hash2D(x, y) {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

function smoothNoise(x, y) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const a = hash2D(ix, iy);
  const b = hash2D(ix + 1, iy);
  const c = hash2D(ix, iy + 1);
  const d = hash2D(ix + 1, iy + 1);
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

export function fbmRidged(x, y, octaves = 4) {
  let value = 0;
  let amp = 0.5;
  let freq = 1;
  for (let i = 0; i < octaves; i++) {
    const n = smoothNoise(x * freq, y * freq);
    const ridge = 1 - Math.abs(n * 2 - 1);
    value += ridge * ridge * amp;
    freq *= 2.05;
    amp *= 0.5;
  }
  return value;
}

let cachedGlow = null;
export function getGlowTexture() {
  if (cachedGlow) return cachedGlow;
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, "rgba(255, 255, 255, 1)");
  g.addColorStop(0.22, "rgba(180, 248, 255, 0.85)");
  g.addColorStop(0.5, "rgba(56, 210, 255, 0.28)");
  g.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  cachedGlow = new THREE.CanvasTexture(canvas);
  cachedGlow.needsUpdate = true;
  return cachedGlow;
}

let cachedCortexMaps = null;
export function getCortexTextures() {
  if (cachedCortexMaps) return cachedCortexMaps;
  const w = 256;
  const h = 256;

  // Height / bump map mimicking folded cerebral gyri & sulci
  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = w;
  bumpCanvas.height = h;
  const bCtx = bumpCanvas.getContext("2d");
  const bImg = bCtx.createImageData(w, h);

  // Albedo / subtle vascular tint map
  const colCanvas = document.createElement("canvas");
  colCanvas.width = w;
  colCanvas.height = h;
  const cCtx = colCanvas.getContext("2d");
  const cImg = cCtx.createImageData(w, h);

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      // Seamless-friendly coordinates via trig wrapping
      const u = (x / w) * Math.PI * 2;
      const v = (y / h) * Math.PI * 2;
      const nx = Math.cos(u) * 2.4 + Math.sin(v) * 1.1;
      const ny = Math.sin(u) * 2.4 + Math.cos(v) * 1.4;
      const ridge = fbmRidged(nx + 4.2, ny + 7.1, 4);
      const val = Math.max(0, Math.min(255, Math.floor(ridge * 255)));

      const idx = (y * w + x) * 4;
      bImg.data[idx] = val;
      bImg.data[idx + 1] = val;
      bImg.data[idx + 2] = val;
      bImg.data[idx + 3] = 255;

      // Deep sulci darker indigo-violet, raised gyri luminous cyan-slate
      const t = ridge;
      cImg.data[idx] = Math.floor(24 + t * 54);
      cImg.data[idx + 1] = Math.floor(42 + t * 128);
      cImg.data[idx + 2] = Math.floor(90 + t * 145);
      cImg.data[idx + 3] = 255;
    }
  }
  bCtx.putImageData(bImg, 0, 0);
  cCtx.putImageData(cImg, 0, 0);

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;

  const colorMap = new THREE.CanvasTexture(colCanvas);
  colorMap.wrapS = THREE.RepeatWrapping;
  colorMap.wrapT = THREE.RepeatWrapping;
  colorMap.colorSpace = THREE.SRGBColorSpace;

  cachedCortexMaps = { bumpMap, colorMap };
  return cachedCortexMaps;
}

let cachedMandala = null;
export function getMandalaTexture() {
  if (cachedMandala) return cachedMandala;
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  const cx = size / 2;
  const cy = size / 2;

  ctx.clearRect(0, 0, size, size);
  ctx.strokeStyle = "rgba(120, 245, 255, 0.72)";
  ctx.lineWidth = 2;

  for (const r of [60, 105, 150, 195, 232]) {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  }

  // 16 lotus petals + sacred triangles
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(a);
    ctx.beginPath();
    ctx.moveTo(0, -108);
    ctx.quadraticCurveTo(26, -162, 0, -215);
    ctx.quadraticCurveTo(-26, -162, 0, -108);
    ctx.strokeStyle = i % 2 === 0 ? "rgba(255, 198, 92, 0.68)" : "rgba(56, 242, 255, 0.58)";
    ctx.stroke();
    ctx.restore();
  }

  // Bindu core glow
  const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, 70);
  g.addColorStop(0, "rgba(255, 244, 200, 0.95)");
  g.addColorStop(0.5, "rgba(255, 190, 90, 0.35)");
  g.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(cx, cy, 70, 0, Math.PI * 2);
  ctx.fill();

  cachedMandala = new THREE.CanvasTexture(canvas);
  cachedMandala.colorSpace = THREE.SRGBColorSpace;
  return cachedMandala;
}
