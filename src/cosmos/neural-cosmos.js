import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { CHAMBERS } from "../data/chambers.js";
import {
  COSMOS_REGIONS,
  DEFAULT_OVERVIEW_CAMERA
} from "./cosmos-regions.js";
import {
  MIND_CORE_FRAG,
  MIND_CORE_VERT,
  NEBULA_FRAG,
  NEBULA_VERT,
  NEURAL_PARTICLE_FRAG,
  NEURAL_PARTICLE_VERT,
  PATHWAY_FRAG,
  PATHWAY_VERT
} from "./neural-shaders.js";

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function detectQualityProfile() {
  const mem = navigator.deviceMemory || 6;
  const cores = navigator.hardwareConcurrency || 4;
  const isTouch = window.matchMedia?.("(pointer: coarse)")?.matches ?? false;
  const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;

  if (reduced || mem <= 2 || cores <= 2) {
    return { tier: "low", particles: 4400, subdiv: 28, bloom: false, bloomScale: 0.4, maxDpr: 1.15 };
  }
  if (isTouch || mem <= 6 || cores <= 6) {
    return { tier: "medium", particles: 7200, subdiv: 36, bloom: true, bloomScale: 0.45, maxDpr: 1.45 };
  }
  return { tier: "high", particles: 9600, subdiv: 44, bloom: true, bloomScale: 0.55, maxDpr: 1.65 };
}

/**
 * Computes cortical gyri/sulci ridge intensity in [-1.5, +1.5]
 */
function gyriFold(nx, ny, nz) {
  const a = Math.sin(nx * 8.2 + Math.sin(nz * 5.6) * 1.4) * Math.cos(nz * 7.1 + Math.sin(ny * 5.8) * 1.25);
  const b = 0.45 * Math.sin(ny * 9.5 - nz * 4.8 + nx * 3.1);
  return a + b;
}

/**
 * Maps a unit direction into sculpted 3D Cerebrum Hemisphere coordinates
 * (+Z = Frontal, -Z = Occipital, +Y = Parietal, ±X = Hemispheres)
 */
function evalCortexSurface(nx, ny, nz, shell) {
  const side = nx >= 0 ? 1 : -1;
  const absX = Math.abs(nx);

  // Taper width slightly toward frontal pole & deepen orbital underside
  const frontalTaper = 1.0 - 0.17 * Math.max(0, nz);
  const occipitalTaper = 1.0 - 0.12 * Math.max(0, -nz);
  let x = nx * 5.8 * frontalTaper * occipitalTaper;
  let y = ny * 5.0;
  let z = nz * 8.2;

  // Higher parietal crown & gently tucked occipital underside
  y += 0.95 * Math.exp(-Math.pow((nz + 0.12) * 1.5, 2)) * Math.max(0, ny);
  if (ny < 0 && nz < -0.18) {
    // Carve posterior under-arch to make room for Cerebellum
    y *= 0.62;
  }
  if (ny < 0 && nz > 0.22) {
    // Flat/curved orbital frontal floor
    y *= 0.52;
  }

  // Distinct Temporal Lobe lateral downward-forward protrusion
  const tempBand = Math.exp(-Math.pow((nz - 0.12) * 2.5, 2)) * Math.exp(-Math.pow((ny + 0.34) * 3.0, 2));
  x += side * 1.15 * tempBand * (0.4 + 0.6 * absX);
  y -= 1.05 * tempBand;
  z += 0.55 * tempBand;

  // Longitudinal Fissure cleft separating Left & Right hemispheres
  const topMask = Math.max(0, ny + 0.35);
  const fissureGap = 0.24 + 0.42 * topMask * (1.0 - Math.min(1, absX * 2.2));
  x += side * fissureGap;

  // Apply radial cortical shell & gyri crest displacement
  const fold = gyriFold(nx, ny, nz);
  const ridgeScale = shell * (0.94 + fold * 0.055);
  return [x * ridgeScale, y * ridgeScale + 0.5, z * ridgeScale, fold];
}

export function createNeuralCosmos({
  canvas,
  initialSelectedId = null,
  onSelectRegion,
  onOpenRegion,
  onProjectRegions
}) {
  if (!canvas) return null;

  const quality = detectQualityProfile();
  let currentMaxDpr = quality.maxDpr;
  let bloomActive = quality.bloom;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: false,
      powerPreference: "high-performance",
      alpha: false,
      stencil: false,
      depth: true
    });
  } catch {
    return null;
  }

  renderer.setClearColor(0x000000, 1);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x000000);
  scene.fog = new THREE.FogExp2(0x000000, 0.011);

  const camera = new THREE.PerspectiveCamera(48, 1, 0.25, 160);
  const reducedMotionStart = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
  if (reducedMotionStart) {
    camera.position.set(...DEFAULT_OVERVIEW_CAMERA.position);
  } else {
    camera.position.set(...DEFAULT_OVERVIEW_CAMERA.introPosition);
  }

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.048;
  controls.enablePan = false;
  controls.minDistance = 5.4;
  controls.maxDistance = 42;
  controls.rotateSpeed = 0.62;
  controls.zoomSpeed = 0.82;
  controls.autoRotate = true;
  controls.autoRotateSpeed = 0.22;
  controls.target.set(...DEFAULT_OVERVIEW_CAMERA.target);

  // Selective HDR Bloom tuned to preserve OLED #000000 void
  let composer = null;
  let bloomPass = null;
  try {
    const rt = new THREE.WebGLRenderTarget(300, 300, {
      type: THREE.HalfFloatType,
      samples: 0
    });
    composer = new EffectComposer(renderer, rt);
    const renderPass = new RenderPass(scene, camera);
    bloomPass = new UnrealBloomPass(new THREE.Vector2(300, 300), 0.4, 0.42, 0.82);
    const outputPass = new OutputPass();
    composer.addPass(renderPass);
    composer.addPass(bloomPass);
    composer.addPass(outputPass);
  } catch {
    composer = null;
    bloomActive = false;
  }

  const rng = mulberry32(20270303);
  const disposables = [];

  const regionList = COSMOS_REGIONS.map((r, idx) => ({
    ...r,
    index: idx,
    vecPos: new THREE.Vector3(...r.position),
    accentColor: new THREE.Color(r.accentHex),
    nebulaColor: new THREE.Color(r.nebulaHex)
  }));
  const regionById = Object.fromEntries(regionList.map((r) => [r.id, r]));

  function nearestRegionIndex(x, y, z) {
    let bestIdx = 0;
    let bestDist = Infinity;
    for (let i = 0; i < regionList.length; i++) {
      const rp = regionList[i].vecPos;
      const dx = x - rp.x;
      const dy = y - rp.y;
      const dz = z - rp.z;
      const d = dx * dx + dy * dy + dz * dz;
      if (d < bestDist) {
        bestDist = d;
        bestIdx = i;
      }
    }
    return bestIdx;
  }

  // 1. Sculpt Anatomical White-Matter Tracts + Cortical Rim Contour Curves
  const curves = [];
  const seenPairs = new Set();
  const coreCenter = regionById.chetna.vecPos;

  for (const ch of CHAMBERS) {
    const rA = regionById[ch.id];
    if (!rA) continue;
    for (const conn of ch.connections) {
      const key = [ch.id, conn.targetId].sort().join("|");
      if (seenPairs.has(key)) continue;
      seenPairs.add(key);
      const rB = regionById[conn.targetId];
      if (!rB) continue;

      const p1 = rA.vecPos;
      const p2 = rB.vecPos;
      const chordCount = rA.isCore || rB.isCore ? 2 : 1;
      for (let c = 0; c < chordCount; c++) {
        // Arch tracts gently upward over the thalamic center like corpus callosum / arcuate fasciculus
        const mid1 = p1.clone().lerp(p2, 0.34);
        const mid2 = p1.clone().lerp(p2, 0.67);
        const lift = 1.1 + rng() * 1.3;
        mid1.y += lift * (c % 2 === 0 ? 1 : 0.45);
        mid2.y += lift * 0.7;
        mid1.x += (rng() - 0.5) * 1.1;
        mid2.x += (rng() - 0.5) * 1.1;
        curves.push({
          curve: new THREE.CatmullRomCurve3([p1.clone(), mid1, mid2, p2.clone()]),
          rA,
          rB,
          speed: 0.1 + rng() * 0.09,
          phase: rng()
        });
      }
    }
  }

  // Left & Right Sagittal Cortical Contour Arcs (tracing Frontal -> Parietal -> Occipital -> Temporal)
  for (const side of [-1, 1]) {
    const crestPts = [];
    for (let s = 0; s <= 7; s++) {
      const angle = (s / 7) * Math.PI * 1.15 - 0.12;
      const nz = Math.cos(angle);
      const ny = Math.sin(angle);
      const nx = side * (0.28 + 0.18 * Math.sin(angle));
      const len = Math.hypot(nx, ny, nz);
      const [bx, by, bz] = evalCortexSurface(nx / len, ny / len, nz / len, 0.99);
      crestPts.push(new THREE.Vector3(bx, by, bz));
    }
    curves.push({
      curve: new THREE.CatmullRomCurve3(crestPts),
      rA: side < 0 ? regionById.philosophy : regionById.psychology,
      rB: regionById.neuroscience,
      speed: 0.08,
      phase: side < 0 ? 0.15 : 0.62
    });

    // Lateral Temporal-Frontal Arcuate Fasciculus loops
    const latPts = [
      new THREE.Vector3(side * 1.4, 0.2, 6.8),
      new THREE.Vector3(side * 4.4, 1.9, 3.6),
      new THREE.Vector3(side * 5.6, -0.5, 0.2),
      new THREE.Vector3(side * 4.5, -1.6, -4.4),
      new THREE.Vector3(side * 1.2, -0.2, -7.5)
    ];
    curves.push({
      curve: new THREE.CatmullRomCurve3(latPts),
      rA: side < 0 ? regionById.mann : regionById.psychology,
      rB: regionById.quantum,
      speed: 0.09,
      phase: rng()
    });
  }

  // Commissural Corpus Callosum bridge arcs connecting Left <-> Right over Mind Core
  for (let k = 0; k < 5; k++) {
    const zOff = -3.0 + k * 1.5;
    curves.push({
      curve: new THREE.CatmullRomCurve3([
        new THREE.Vector3(-4.2, 0.9, zOff),
        new THREE.Vector3(-1.6, 2.35, zOff * 0.8),
        new THREE.Vector3(0, 2.65, zOff * 0.7),
        new THREE.Vector3(1.6, 2.35, zOff * 0.8),
        new THREE.Vector3(4.2, 0.9, zOff)
      ]),
      rA: regionById.mann,
      rB: regionById.psychology,
      speed: 0.11 + rng() * 0.05,
      phase: rng()
    });
  }

  // Build Batched Neural Pathway LineSegments (1 Draw Call)
  const segsPerCurve = quality.subdiv;
  const totalSegments = curves.length * segsPerCurve;
  const pathPositions = new Float32Array(totalSegments * 2 * 3);
  const pathProgress = new Float32Array(totalSegments * 2);
  const pathSpeed = new Float32Array(totalSegments * 2);
  const pathPhase = new Float32Array(totalSegments * 2);
  const pathRegionA = new Float32Array(totalSegments * 2);
  const pathRegionB = new Float32Array(totalSegments * 2);
  const pathColors = new Float32Array(totalSegments * 2 * 3);

  const tmpColor = new THREE.Color();
  let pVert = 0;
  for (const item of curves) {
    const pts = item.curve.getPoints(segsPerCurve);
    for (let s = 0; s < segsPerCurve; s++) {
      const a = pts[s];
      const b = pts[s + 1];
      const t0 = s / segsPerCurve;
      const t1 = (s + 1) / segsPerCurve;

      for (let endIdx = 0; endIdx < 2; endIdx++) {
        const pt = endIdx === 0 ? a : b;
        const tVal = endIdx === 0 ? t0 : t1;
        pathPositions[pVert * 3] = pt.x;
        pathPositions[pVert * 3 + 1] = pt.y;
        pathPositions[pVert * 3 + 2] = pt.z;
        pathProgress[pVert] = tVal;
        pathSpeed[pVert] = item.speed;
        pathPhase[pVert] = item.phase;
        pathRegionA[pVert] = item.rA.index;
        pathRegionB[pVert] = item.rB.index;

        tmpColor.copy(item.rA.accentColor).lerp(item.rB.accentColor, tVal);
        pathColors[pVert * 3] = tmpColor.r;
        pathColors[pVert * 3 + 1] = tmpColor.g;
        pathColors[pVert * 3 + 2] = tmpColor.b;
        pVert++;
      }
    }
  }

  const pathGeo = new THREE.BufferGeometry();
  pathGeo.setAttribute("position", new THREE.BufferAttribute(pathPositions, 3));
  pathGeo.setAttribute("aProgress", new THREE.BufferAttribute(pathProgress, 1));
  pathGeo.setAttribute("aSpeed", new THREE.BufferAttribute(pathSpeed, 1));
  pathGeo.setAttribute("aPhase", new THREE.BufferAttribute(pathPhase, 1));
  pathGeo.setAttribute("aRegionA", new THREE.BufferAttribute(pathRegionA, 1));
  pathGeo.setAttribute("aRegionB", new THREE.BufferAttribute(pathRegionB, 1));
  pathGeo.setAttribute("aColor", new THREE.BufferAttribute(pathColors, 3));

  const pathUniforms = {
    uTime: { value: 0 },
    uFocusIndex: { value: -1 }
  };
  const pathMat = new THREE.ShaderMaterial({
    uniforms: pathUniforms,
    vertexShader: PATHWAY_VERT,
    fragmentShader: PATHWAY_FRAG,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });
  const pathwayMesh = new THREE.LineSegments(pathGeo, pathMat);
  pathwayMesh.frustumCulled = false;
  scene.add(pathwayMesh);
  disposables.push(pathGeo, pathMat);

  // 2. Sculpt Volumetric Cosmic Brain Particle Cloud (1 Draw Call)
  const N = quality.particles;
  const ptPos = new Float32Array(N * 3);
  const ptSize = new Float32Array(N);
  const ptPhase = new Float32Array(N);
  const ptRegionIdx = new Float32Array(N);
  const ptEnergy = new Float32Array(N);
  const ptCol = new Float32Array(N * 3);

  const deepBlue = new THREE.Color("#1e3a8a");
  const indigo = new THREE.Color("#4f46e5");
  const violet = new THREE.Color("#8b5cf6");
  const iceWhite = new THREE.Color("#eef2ff");

  const cortexEnd = Math.floor(N * 0.62);
  const cerebellumEnd = cortexEnd + Math.floor(N * 0.12);
  const stemEnd = cerebellumEnd + Math.floor(N * 0.06);
  const coreEnd = stemEnd + Math.floor(N * 0.12);

  for (let i = 0; i < N; i++) {
    let x = 0, y = 0, z = 0;
    let size = 1.0;
    let regIdx = -1;
    let energy = 0.4;

    if (i < cortexEnd) {
      // Sculpted Dual-Hemisphere Cerebrum with Gyri Ridges & Sulci Valleys
      const side = rng() < 0.5 ? -1 : 1;
      const u = rng();
      const theta = u * Math.PI; // -X..+X bias via spherical sampling
      const phi = Math.acos(2 * rng() - 1);
      let nx = Math.abs(Math.sin(phi) * Math.cos(theta)) * side;
      if (Math.abs(nx) < 0.05) nx = side * (0.05 + rng() * 0.12);
      const ny = Math.cos(phi);
      const nz = Math.sin(phi) * Math.sin(theta);

      // Bias heavily toward outer cortical ribbon (0.84..1.01) + subtle interior white-matter (0.38..0.84)
      const isCorticalRibbon = rng() < 0.78;
      const shell = isCorticalRibbon ? 0.85 + rng() * 0.16 : 0.36 + rng() * 0.48;
      const [bx, by, bz, fold] = evalCortexSurface(nx, ny, nz, shell);
      x = bx + (rng() - 0.5) * 0.2;
      y = by + (rng() - 0.5) * 0.2;
      z = bz + (rng() - 0.5) * 0.2;

      regIdx = nearestRegionIndex(x, y, z);
      const reg = regionList[regIdx];
      // Gyri ridges glow brighter; sulci creases remain dimmer obsidian depth
      const crestBoost = THREE.MathUtils.clamp((fold + 0.65) / 1.65, 0.16, 1.0);
      energy = isCorticalRibbon ? 0.34 + crestBoost * 0.64 : 0.22 + rng() * 0.35;
      size = isCorticalRibbon ? 0.68 + crestBoost * 1.15 : 0.48 + rng() * 0.78;

      tmpColor.copy(reg.nebulaColor).lerp(reg.accentColor, 0.3 + crestBoost * 0.56);
      if (crestBoost > 0.78 && rng() > 0.58) tmpColor.lerp(iceWhite, 0.64);
    } else if (i < cerebellumEnd) {
      // Foliated Left & Right Cerebellum tucked beneath Occipital Lobe
      const side = rng() < 0.5 ? -1 : 1;
      const rad = Math.pow(rng(), 0.72);
      const th = rng() * Math.PI * 2;
      const ph = Math.acos(2 * rng() - 1);
      const cx0 = side * 2.25;
      const cy0 = -2.45;
      const cz0 = -5.1;
      x = cx0 + Math.sin(ph) * Math.cos(th) * rad * 2.2;
      y = cy0 + Math.cos(ph) * rad * 1.55;
      z = cz0 + Math.sin(ph) * Math.sin(th) * rad * 1.9;
      // Horizontal cerebellar folia bands
      const folia = 0.5 + 0.5 * Math.sin(y * 14.0);
      regIdx = side > 0 ? regionById.brainwaves.index : regionById.quantum.index;
      energy = 0.22 + folia * 0.62;
      size = 0.55 + folia * 0.85;
      tmpColor.copy(deepBlue).lerp(regionList[regIdx].accentColor, 0.3 + folia * 0.5);
    } else if (i < stemEnd) {
      // Brainstem (Midbrain -> Pons -> Medulla) curving cleanly downward
      const tStem = rng();
      const angle = rng() * Math.PI * 2;
      const ponsBulge = Math.exp(-Math.pow((tStem - 0.32) * 4.5, 2)) * 0.45;
      const rad = (1.32 - tStem * 0.58 + ponsBulge) * (0.45 + rng() * 0.55);
      y = -1.3 - tStem * 5.6;
      z = -1.2 - tStem * 1.35 + ponsBulge * 0.6;
      x = Math.cos(angle) * rad * 0.92;
      z += Math.sin(angle) * rad * 0.85;
      regIdx = regionById.subconscious.index;
      energy = 0.28 + (1 - tStem * 0.4) * 0.55;
      size = 0.55 + rng() * 0.9;
      tmpColor.copy(indigo).lerp(violet, 0.35 + (1 - tStem) * 0.45);
    } else if (i < coreEnd) {
      // Luminous Thalamic/Pineal Consciousness Core + Inner Corpus Callosum Radiance
      const arm = i % 3;
      const rNorm = Math.pow(rng(), 1.35);
      const rad = 0.12 + rNorm * 2.8;
      const theta = arm * ((Math.PI * 2) / 3) + rad * 1.15 + (rng() - 0.5) * 0.7;
      x = Math.cos(theta) * rad + (rng() - 0.5) * 0.55;
      y = coreCenter.y + (rng() - 0.5) * 1.35;
      z = coreCenter.z + Math.sin(theta) * rad * 1.15 + (rng() - 0.5) * 0.55;
      regIdx = 0; // Chetna core
      energy = 0.42 + (1 - rNorm) * 0.55;
      size = 0.65 + rng() * 1.15;
      tmpColor.copy(indigo).lerp(violet, rng() * 0.7);
      if (rNorm < 0.32 || rng() > 0.86) tmpColor.lerp(iceWhite, 0.72);
    } else {
      // Sparse deep-space ambient stars framing the cosmic brain silhouette in #000000 void
      const rad = 16 + rng() * 34;
      const theta = rng() * Math.PI * 2;
      const phi = Math.acos(2 * rng() - 1);
      x = Math.sin(phi) * Math.cos(theta) * rad;
      y = Math.cos(phi) * rad * 0.75;
      z = Math.sin(phi) * Math.sin(theta) * rad;
      regIdx = -1;
      energy = 0.08 + rng() * 0.2;
      size = 0.38 + rng() * 0.72;
      tmpColor.copy(deepBlue).lerp(indigo, rng() * 0.45);
    }

    ptPos[i * 3] = x;
    ptPos[i * 3 + 1] = y;
    ptPos[i * 3 + 2] = z;
    ptSize[i] = size;
    ptPhase[i] = rng();
    ptRegionIdx[i] = regIdx;
    ptEnergy[i] = energy;
    ptCol[i * 3] = tmpColor.r;
    ptCol[i * 3 + 1] = tmpColor.g;
    ptCol[i * 3 + 2] = tmpColor.b;
  }

  const ptGeo = new THREE.BufferGeometry();
  ptGeo.setAttribute("position", new THREE.BufferAttribute(ptPos, 3));
  ptGeo.setAttribute("aSize", new THREE.BufferAttribute(ptSize, 1));
  ptGeo.setAttribute("aPhase", new THREE.BufferAttribute(ptPhase, 1));
  ptGeo.setAttribute("aRegionIdx", new THREE.BufferAttribute(ptRegionIdx, 1));
  ptGeo.setAttribute("aEnergy", new THREE.BufferAttribute(ptEnergy, 1));
  ptGeo.setAttribute("aColor", new THREE.BufferAttribute(ptCol, 3));

  const particleUniforms = {
    uTime: { value: 0 },
    uPixelRatio: { value: 1 },
    uFocusIndex: { value: -1 }
  };
  const ptMat = new THREE.ShaderMaterial({
    uniforms: particleUniforms,
    vertexShader: NEURAL_PARTICLE_VERT,
    fragmentShader: NEURAL_PARTICLE_FRAG,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });
  const particleCloud = new THREE.Points(ptGeo, ptMat);
  particleCloud.frustumCulled = false;
  scene.add(particleCloud);
  disposables.push(ptGeo, ptMat);

  // 3. Anatomically Aligned Volumetric Nebula Clouds & Sulcus Dark Dust Rifts
  const nebulaPlaneGeo = new THREE.PlaneGeometry(1, 1);
  disposables.push(nebulaPlaneGeo);
  const nebulaUniformsList = [];

  function addVolumetricSlice({
    pos,
    scale,
    rot,
    colorA,
    colorB,
    opacity,
    isDarkRift = false
  }) {
    const uniforms = {
      uTime: { value: 0 },
      uColorA: { value: new THREE.Color(colorA) },
      uColorB: { value: new THREE.Color(colorB) },
      uSeed: { value: rng() * 50 },
      uOpacity: { value: opacity },
      uIsDarkRift: { value: isDarkRift ? 1.0 : 0.0 }
    };
    nebulaUniformsList.push(uniforms);
    const mat = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: NEBULA_VERT,
      fragmentShader: NEBULA_FRAG,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: isDarkRift ? THREE.NormalBlending : THREE.AdditiveBlending
    });
    const slice = new THREE.Mesh(nebulaPlaneGeo, mat);
    slice.position.set(pos[0], pos[1], pos[2]);
    slice.scale.set(scale[0], scale[1], 1);
    slice.rotation.set(rot[0], rot[1], rot[2]);
    slice.renderOrder = isDarkRift ? 2 : 1;
    scene.add(slice);
    disposables.push(mat);
  }

  // Luminous midnight-blue & indigo-violet nebula clouds filling the dual cerebral hemispheres & stem
  for (const reg of regionList) {
    const slices = reg.isCore ? 3 : 2;
    for (let s = 0; s < slices; s++) {
      const sz = reg.isCore ? 7.6 + s * 1.8 : 5.4 + rng() * 1.6;
      addVolumetricSlice({
        pos: [
          reg.position[0] * 0.88 + (rng() - 0.5) * 0.9,
          reg.position[1] * 0.88 + (rng() - 0.5) * 0.8,
          reg.position[2] * 0.88 + (rng() - 0.5) * 0.9
        ],
        scale: [sz, sz * (0.78 + rng() * 0.3)],
        rot: [
          (rng() - 0.5) * 1.15 + s * 0.65,
          (rng() - 0.5) * 1.25 + s * 0.75,
          rng() * Math.PI
        ],
        colorA: "#071130",
        colorB: reg.nebulaHex,
        opacity: reg.isCore ? 0.17 : 0.13,
        isDarkRift: false
      });
    }
  }

  // Dark dust rifts aligned along the Longitudinal Fissure, Sylvian fissures & sub-cortical grooves
  const riftSpecs = [
    // Midline Longitudinal Fissure dark cleft slices
    { pos: [0, 3.2, 2.5], scale: [9.5, 4.4], rot: [0.1, Math.PI / 2, 0.1] },
    { pos: [0, 3.0, -3.0], scale: [9.5, 4.2], rot: [-0.1, Math.PI / 2, -0.1] },
    // Left & Right Sylvian Temporal Fissure dark lanes
    { pos: [-4.9, 0.4, 1.4], scale: [7.2, 3.6], rot: [0.3, 0.4, -0.35] },
    { pos: [4.9, 0.4, 1.4], scale: [7.2, 3.6], rot: [0.3, -0.4, 0.35] },
    // Sub-occipital & orbital cavities
    { pos: [0, -1.6, -5.0], scale: [7.5, 3.4], rot: [0.9, 0.1, 0] },
    { pos: [0, -1.8, 4.8], scale: [7.0, 3.2], rot: [1.1, 0.0, 0] }
  ];
  for (const rSpec of riftSpecs) {
    addVolumetricSlice({
      pos: rSpec.pos,
      scale: rSpec.scale,
      rot: rSpec.rot,
      colorA: "#000000",
      colorB: "#010104",
      opacity: 0.78,
      isDarkRift: true
    });
  }

  // 4. Luminous Volumetric Central Mind Core (Thalamic Chetna Singularity at [0, 0.4, 0.2])
  const coreUniforms = {
    uTime: { value: 0 },
    uSelected: { value: 0 }
  };
  const coreGeoInner = new THREE.IcosahedronGeometry(0.95, 4);
  const coreGeoOuter = new THREE.IcosahedronGeometry(1.95, 3);
  const coreMat = new THREE.ShaderMaterial({
    uniforms: coreUniforms,
    vertexShader: MIND_CORE_VERT,
    fragmentShader: MIND_CORE_FRAG,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });
  const coreInnerMesh = new THREE.Mesh(coreGeoInner, coreMat);
  const coreOuterMesh = new THREE.Mesh(coreGeoOuter, coreMat);
  coreInnerMesh.position.copy(coreCenter);
  coreOuterMesh.position.copy(coreCenter);
  coreInnerMesh.renderOrder = 3;
  coreOuterMesh.renderOrder = 3;
  scene.add(coreInnerMesh, coreOuterMesh);
  disposables.push(coreGeoInner, coreGeoOuter, coreMat);

  // Preallocated scratch vectors for zero GC inside render loop
  const _proj = new THREE.Vector3();
  const _camGoal = new THREE.Vector3(...DEFAULT_OVERVIEW_CAMERA.position);
  const _targetGoal = new THREE.Vector3(...DEFAULT_OVERVIEW_CAMERA.target);
  const _raycaster = new THREE.Raycaster();
  const _ndc = new THREE.Vector2();
  const projectedOutput = regionList.map((r) => ({
    id: r.id,
    x: 0,
    y: 0,
    visible: false,
    dist: 24
  }));

  let selectedId = initialSelectedId;
  let flying = !reducedMotionStart; // Cinematic opening camera swoop-in!
  let baseOverviewFov = 48;
  let targetFov = 48;
  let sleeping = false;
  let paused = false;
  let rafId = 0;
  let simTime = 0;
  let lastNow = performance.now();
  let width = 1;
  let height = 1;
  let currentDpr = 1;
  let userIdleTimer = 0;

  let slowFrameStreak = 0;
  let emaDt = 16.7;

  function applyFocusUniform(id) {
    const idx = id && regionById[id] ? regionById[id].index : -1;
    particleUniforms.uFocusIndex.value = idx;
    pathUniforms.uFocusIndex.value = idx;
    coreUniforms.uSelected.value = id === "chetna" ? 1.0 : 0.0;
  }
  applyFocusUniform(selectedId);

  function computeBaseFov(aspect) {
    return aspect < 0.78 ? 58 : aspect < 1.05 ? 51 : 46;
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    width = Math.max(1, rect.width || window.innerWidth);
    height = Math.max(1, rect.height || window.innerHeight);
    currentDpr = Math.min(window.devicePixelRatio || 1, currentMaxDpr);

    const aspect = width / height;
    baseOverviewFov = computeBaseFov(aspect);
    targetFov = selectedId ? baseOverviewFov - 6 : baseOverviewFov;
    camera.fov = targetFov;
    camera.aspect = aspect;
    camera.updateProjectionMatrix();

    renderer.setPixelRatio(currentDpr);
    renderer.setSize(width, height, false);
    particleUniforms.uPixelRatio.value = currentDpr;

    if (composer && bloomPass) {
      composer.setPixelRatio(currentDpr);
      composer.setSize(width, height);
      bloomPass.resolution.set(
        Math.max(64, Math.floor(width * quality.bloomScale)),
        Math.max(64, Math.floor(height * quality.bloomScale))
      );
    }
  }

  function focusRegion(regionId, { flyTo = true, notify = false } = {}) {
    const reg = regionById[regionId];
    if (!reg) return;
    selectedId = reg.id;
    applyFocusUniform(selectedId);
    targetFov = baseOverviewFov - 6;

    if (flyTo) {
      _targetGoal.copy(reg.vecPos);
      _camGoal.set(
        reg.vecPos.x + reg.cameraOffset[0],
        reg.vecPos.y + reg.cameraOffset[1],
        reg.vecPos.z + reg.cameraOffset[2]
      );
      flying = true;
    }
    if (notify) onSelectRegion?.(reg);
    renderOnce();
  }

  function resetOverview() {
    selectedId = null;
    applyFocusUniform(null);
    targetFov = baseOverviewFov;
    _targetGoal.set(...DEFAULT_OVERVIEW_CAMERA.target);
    _camGoal.set(...DEFAULT_OVERVIEW_CAMERA.position);
    flying = true;
    renderOnce();
  }

  let pointerDownX = 0;
  let pointerDownY = 0;
  let pointerDownTime = 0;

  function onPointerDown(e) {
    pointerDownX = e.clientX;
    pointerDownY = e.clientY;
    pointerDownTime = performance.now();
    flying = false;
    controls.autoRotate = false;
    clearTimeout(userIdleTimer);
  }

  function onPointerUp(e) {
    userIdleTimer = window.setTimeout(() => {
      if (!paused && !sleeping) controls.autoRotate = true;
    }, 3200);

    const moved = Math.hypot(e.clientX - pointerDownX, e.clientY - pointerDownY);
    const elapsed = performance.now() - pointerDownTime;
    if (moved > 10 || elapsed > 360) return;

    const rect = canvas.getBoundingClientRect();
    _ndc.x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
    _ndc.y = -((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 + 1;
    _raycaster.setFromCamera(_ndc, camera);

    let bestReg = null;
    let bestScore = Infinity;
    for (const reg of regionList) {
      const hitRadius = reg.radius * 1.1;
      const distSq = _raycaster.ray.distanceSqToPoint(reg.vecPos);
      if (distSq <= hitRadius * hitRadius) {
        const camDist = camera.position.distanceToSquared(reg.vecPos);
        if (camDist < bestScore) {
          bestScore = camDist;
          bestReg = reg;
        }
      }
    }

    if (bestReg) {
      if (selectedId === bestReg.id) {
        onOpenRegion?.(bestReg);
      } else {
        focusRegion(bestReg.id, { flyTo: true, notify: true });
      }
    }
  }

  canvas.addEventListener("pointerdown", onPointerDown, { passive: true });
  canvas.addEventListener("pointerup", onPointerUp, { passive: true });
  controls.addEventListener("change", () => {
    if (paused && !sleeping) renderFrame(false);
  });

  function updateProjections() {
    if (!onProjectRegions) return;
    for (let i = 0; i < regionList.length; i++) {
      const reg = regionList[i];
      _proj.copy(reg.vecPos).project(camera);
      const out = projectedOutput[i];
      out.dist = camera.position.distanceTo(reg.vecPos);
      const inFront = _proj.z > -1 && _proj.z < 1;
      const px = (_proj.x * 0.5 + 0.5) * width;
      const py = (-_proj.y * 0.5 + 0.5) * height;
      out.x = px;
      out.y = py;
      out.visible = inFront && px > -40 && px < width + 40 && py > 44 && py < height - 48;
    }
    onProjectRegions(projectedOutput);
  }

  function renderFrame(advanceSim = true) {
    if (advanceSim && !paused) {
      particleUniforms.uTime.value = simTime;
      pathUniforms.uTime.value = simTime;
      coreUniforms.uTime.value = simTime;
      for (let i = 0; i < nebulaUniformsList.length; i++) {
        nebulaUniformsList[i].uTime.value = simTime;
      }
    }

    controls.autoRotate = !paused && !flying;
    controls.update();

    if (bloomActive && composer) {
      composer.render();
    } else {
      renderer.render(scene, camera);
    }
    updateProjections();
  }

  function renderOnce() {
    if (!sleeping) renderFrame(false);
  }

  function tick(now) {
    if (sleeping) {
      rafId = 0;
      return;
    }
    rafId = requestAnimationFrame(tick);

    const dtMs = Math.min(80, now - lastNow);
    lastNow = now;
    const dt = dtMs / 1000;

    if (!paused) {
      simTime += dt;
    }

    // Smooth cinematic telephoto lens FOV transition
    if (Math.abs(camera.fov - targetFov) > 0.04) {
      camera.fov += (targetFov - camera.fov) * (1 - Math.exp(-3.4 * dt));
      camera.updateProjectionMatrix();
    }

    if (flying) {
      const ease = 1 - Math.exp(-3.2 * dt);
      camera.position.lerp(_camGoal, ease);
      controls.target.lerp(_targetGoal, ease);
      if (
        camera.position.distanceToSquared(_camGoal) < 0.015 &&
        controls.target.distanceToSquared(_targetGoal) < 0.008
      ) {
        flying = false;
      }
    } else if (!paused && controls.autoRotate) {
      // Gentle atmospheric floating breath on camera vertical axis
      camera.position.y += Math.sin(simTime * 0.45) * 0.0032;
    }

    renderFrame(!paused);

    // Adaptive Android GPU Load Guard
    emaDt = emaDt * 0.92 + dtMs * 0.08;
    if (emaDt > 38) {
      slowFrameStreak++;
      if (slowFrameStreak > 35) {
        slowFrameStreak = 0;
        if (currentMaxDpr > 1.05) {
          currentMaxDpr = Math.max(1.0, currentMaxDpr - 0.25);
          resize();
        } else if (bloomActive) {
          bloomActive = false;
        }
      }
    } else {
      slowFrameStreak = 0;
    }
  }

  function startLoop() {
    if (sleeping || rafId) return;
    lastNow = performance.now();
    rafId = requestAnimationFrame(tick);
  }

  function stopLoop() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  }

  function setSleeping(nextSleep) {
    sleeping = Boolean(nextSleep);
    if (sleeping) {
      stopLoop();
    } else {
      resize();
      startLoop();
    }
  }

  function setPaused(nextPaused) {
    paused = Boolean(nextPaused);
    controls.autoRotate = !paused && !flying;
    renderOnce();
  }

  function onVisibilityChange() {
    if (document.visibilityState === "hidden") stopLoop();
    else if (!sleeping) startLoop();
  }

  window.addEventListener("resize", resize);
  document.addEventListener("visibilitychange", onVisibilityChange);

  resize();
  startLoop();

  return {
    focusRegion,
    resetOverview,
    setPaused,
    setSleeping,
    resize,
    dispose() {
      stopLoop();
      clearTimeout(userIdleTimer);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointerup", onPointerUp);
      controls.dispose();
      composer?.dispose?.();
      for (const d of disposables) d.dispose?.();
      renderer.dispose();
    }
  };
}
