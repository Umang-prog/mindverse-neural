import * as THREE from "three";

/**
 * High-Resolution Procedural Anatomical & Material Texture Generators (512x512)
 * - Cortical Gyri/Sulci Albedo + Tangent-Space Normal Map + Roughness Map
 * - Cerebellar Folia Normal Map
 * - Razor-sharp Action Potential Pinpoint Sprite
 * - Engraved Astrolabe / Sacred Geometry Normal & Alpha Map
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

export function fbmDomainWarped(x, y, octaves = 4) {
  // Domain warp creates authentic organic winding cortical gyri (not straight sine grids)
  const wx = x + smoothNoise(x * 0.9 + 1.3, y * 0.9 + 5.7) * 1.45;
  const wy = y + smoothNoise(x * 0.9 + 9.2, y * 0.9 + 2.8) * 1.45;
  let value = 0;
  let amp = 0.55;
  let freq = 1;
  for (let i = 0; i < octaves; i++) {
    const n = smoothNoise(wx * freq, wy * freq);
    // Rounded convex gyri crowns with sharp narrow sulci valleys
    const ridge = 1 - Math.abs(n * 2 - 1);
    value += Math.pow(ridge, 0.72) * amp;
    freq *= 2.02;
    amp *= 0.46;
  }
  return value;
}

let cachedPinpoint = null;
export function getGlowTexture() {
  if (cachedPinpoint) return cachedPinpoint;
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, "rgba(255, 255, 255, 1)");
  g.addColorStop(0.12, "rgba(215, 250, 255, 0.92)");
  g.addColorStop(0.32, "rgba(56, 210, 255, 0.25)");
  g.addColorStop(0.65, "rgba(20, 90, 180, 0.04)");
  g.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  cachedPinpoint = new THREE.CanvasTexture(canvas);
  cachedPinpoint.needsUpdate = true;
  return cachedPinpoint;
}

let cachedCortexMaps = null;
export function getCortexTextures() {
  if (cachedCortexMaps) return cachedCortexMaps;
  const w = 512;
  const h = 512;

  const heightField = new Float32Array(w * h);
  const colCanvas = document.createElement("canvas");
  colCanvas.width = w;
  colCanvas.height = h;
  const cCtx = colCanvas.getContext("2d");
  const cImg = cCtx.createImageData(w, h);

  const roughCanvas = document.createElement("canvas");
  roughCanvas.width = w;
  roughCanvas.height = h;
  const rCtx = roughCanvas.getContext("2d");
  const rImg = rCtx.createImageData(w, h);

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const u = (x / w) * Math.PI * 2;
      const v = (y / h) * Math.PI * 2;
      const nx = Math.cos(u) * 2.8 + Math.sin(v) * 1.1;
      const ny = Math.sin(u) * 2.8 + Math.cos(v) * 1.3;
      const hVal = fbmDomainWarped(nx + 3.7, ny + 6.4, 4);
      heightField[y * w + x] = hVal;

      const t = THREE.MathUtils.clamp((hVal - 0.15) / 0.85, 0, 1);
      // Subtle vascular micro-vein trace inside sulci
      const sulcusGlow = Math.pow(1 - t, 3.2);
      const idx = (y * w + x) * 4;

      // Realistic translucent pale-pearl & deep steel-indigo cortical tissue (not bright cartoon blue)
      cImg.data[idx] = Math.floor(14 + t * 105 + sulcusGlow * 22);
      cImg.data[idx + 1] = Math.floor(24 + t * 145 + sulcusGlow * 65);
      cImg.data[idx + 2] = Math.floor(46 + t * 168 + sulcusGlow * 92);
      cImg.data[idx + 3] = 255;

      // Glossy wet arachnoid crowns (low roughness), matte deep sulci
      const rVal = Math.floor(210 - t * 155);
      rImg.data[idx] = rVal;
      rImg.data[idx + 1] = rVal;
      rImg.data[idx + 2] = rVal;
      rImg.data[idx + 3] = 255;
    }
  }
  cCtx.putImageData(cImg, 0, 0);
  rCtx.putImageData(rImg, 0, 0);

  // Subtle branching pial micro-vessels overlay on albedo
  cCtx.strokeStyle = "rgba(42, 195, 235, 0.16)";
  cCtx.lineWidth = 1.1;
  for (let b = 0; b < 28; b++) {
    let vx = hash2D(b, 1.1) * w;
    let vy = hash2D(b, 2.3) * h;
    let angle = hash2D(b, 3.7) * Math.PI * 2;
    cCtx.beginPath();
    cCtx.moveTo(vx, vy);
    for (let s = 0; s < 14; s++) {
      angle += (hash2D(b * 10 + s, s) - 0.5) * 0.7;
      vx += Math.cos(angle) * 10;
      vy += Math.sin(angle) * 10;
      cCtx.lineTo(vx, vy);
    }
    cCtx.stroke();
  }

  // Convert heightField -> crisp tangent-space Normal Map
  const normCanvas = document.createElement("canvas");
  normCanvas.width = w;
  normCanvas.height = h;
  const nCtx = normCanvas.getContext("2d");
  const nImg = nCtx.createImageData(w, h);
  const strength = 4.6;

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const xm = (x - 1 + w) % w;
      const xp = (x + 1) % w;
      const ym = (y - 1 + h) % h;
      const yp = (y + 1) % h;
      const dx = (heightField[y * w + xp] - heightField[y * w + xm]) * strength;
      const dy = (heightField[yp * w + x] - heightField[ym * w + x]) * strength;
      const nz = 1.0;
      const len = Math.hypot(dx, dy, nz);
      const idx = (y * w + x) * 4;
      nImg.data[idx] = Math.floor(((-dx / len) * 0.5 + 0.5) * 255);
      nImg.data[idx + 1] = Math.floor(((-dy / len) * 0.5 + 0.5) * 255);
      nImg.data[idx + 2] = Math.floor(((nz / len) * 0.5 + 0.5) * 255);
      nImg.data[idx + 3] = 255;
    }
  }
  nCtx.putImageData(nImg, 0, 0);

  const normalMap = new THREE.CanvasTexture(normCanvas);
  normalMap.wrapS = THREE.RepeatWrapping;
  normalMap.wrapT = THREE.RepeatWrapping;

  const colorMap = new THREE.CanvasTexture(colCanvas);
  colorMap.wrapS = THREE.RepeatWrapping;
  colorMap.wrapT = THREE.RepeatWrapping;
  colorMap.colorSpace = THREE.SRGBColorSpace;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;

  cachedCortexMaps = { normalMap, colorMap, roughnessMap };
  return cachedCortexMaps;
}

let cachedFoliaMap = null;
export function getCerebellumFoliaNormalMap() {
  if (cachedFoliaMap) return cachedFoliaMap;
  const w = 256;
  const h = 256;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  const img = ctx.createImageData(w, h);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      // Fine parallel cerebellar folia grooves
      const wave = Math.cos((y / h) * Math.PI * 56 + Math.sin((x / w) * Math.PI * 4) * 1.4);
      const dy = wave * 0.65;
      const dx = Math.cos((x / w) * Math.PI * 4) * 0.12;
      const nz = 1.0;
      const len = Math.hypot(dx, dy, nz);
      const idx = (y * w + x) * 4;
      img.data[idx] = Math.floor(((-dx / len) * 0.5 + 0.5) * 255);
      img.data[idx + 1] = Math.floor(((-dy / len) * 0.5 + 0.5) * 255);
      img.data[idx + 2] = Math.floor(((nz / len) * 0.5 + 0.5) * 255);
      img.data[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  cachedFoliaMap = new THREE.CanvasTexture(canvas);
  cachedFoliaMap.wrapS = THREE.RepeatWrapping;
  cachedFoliaMap.wrapT = THREE.RepeatWrapping;
  return cachedFoliaMap;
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
  ctx.strokeStyle = "rgba(255, 224, 150, 0.45)";
  ctx.lineWidth = 1.25;

  for (const r of [68, 114, 160, 206, 238]) {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  }

  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(a);
    ctx.beginPath();
    ctx.moveTo(0, -116);
    ctx.quadraticCurveTo(18, -170, 0, -218);
    ctx.quadraticCurveTo(-18, -170, 0, -116);
    ctx.strokeStyle = i % 2 === 0 ? "rgba(255, 206, 112, 0.42)" : "rgba(110, 235, 255, 0.34)";
    ctx.stroke();
    ctx.restore();
  }

  cachedMandala = new THREE.CanvasTexture(canvas);
  cachedMandala.colorSpace = THREE.SRGBColorSpace;
  return cachedMandala;
}
