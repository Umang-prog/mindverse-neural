import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { CHAMBERS } from "../data/chambers.js";
import {
  COSMOS_REGIONS,
  COSMOS_REGION_MAP,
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
    return { tier: "low", particles: 3800, subdiv: 26, bloom: false, bloomScale: 0.4, maxDpr: 1.15 };
  }
  if (isTouch || mem <= 6 || cores <= 6) {
    return { tier: "medium", particles: 6400, subdiv: 34, bloom: true, bloomScale: 0.45, maxDpr: 1.4 };
  }
  return { tier: "high", particles: 8800, subdiv: 42, bloom: true, bloomScale: 0.55, maxDpr: 1.65 };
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
  scene.fog = new THREE.FogExp2(0x000000, 0.0115);

  const camera = new THREE.PerspectiveCamera(48, 1, 0.25, 160);
  camera.position.set(...DEFAULT_OVERVIEW_CAMERA.position);

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.055;
  controls.enablePan = false;
  controls.minDistance = 5.2;
  controls.maxDistance = 46;
  controls.rotateSpeed = 0.65;
  controls.zoomSpeed = 0.85;
  controls.autoRotate = true;
  controls.autoRotateSpeed = 0.28;
  controls.target.set(...DEFAULT_OVERVIEW_CAMERA.target);

  // Post-processing with half-resolution selective HDR bloom
  let composer = null;
  let bloomPass = null;
  try {
    const rt = new THREE.WebGLRenderTarget(300, 300, {
      type: THREE.HalfFloatType,
      samples: 0
    });
    composer = new EffectComposer(renderer, rt);
    const renderPass = new RenderPass(scene, camera);
    bloomPass = new UnrealBloomPass(new THREE.Vector2(300, 300), 0.42, 0.42, 0.82);
    const outputPass = new OutputPass();
    composer.addPass(renderPass);
    composer.addPass(bloomPass);
    composer.addPass(outputPass);
  } catch {
    composer = null;
    bloomActive = false;
  }

  const rng = mulberry32(20270101);
  const disposables = [];

  // Map regions with preallocated Vector3 centers
  const regionList = COSMOS_REGIONS.map((r, idx) => ({
    ...r,
    index: idx,
    vecPos: new THREE.Vector3(...r.position),
    accentColor: new THREE.Color(r.accentHex),
    nebulaColor: new THREE.Color(r.nebulaHex)
  }));
  const regionById = Object.fromEntries(regionList.map((r) => [r.id, r]));

  // Build organic neural curves from CHAMBERS connectivity + core tendrils
  const curves = [];
  const seenPairs = new Set();
  for (const ch of CHAMBERS) {
    const rA = regionById[ch.id];
    if (!rA) continue;
    for (const conn of ch.connections) {
      const key = [ch.id, conn.targetId].sort().join("|");
      if (seenPairs.has(key)) continue;
      seenPairs.add(key);
      const rB = regionById[conn.targetId];
      if (!rB) continue;

      const chordCount = rA.isCore || rB.isCore ? 2 : 1;
      for (let c = 0; c < chordCount; c++) {
        const p1 = rA.vecPos;
        const p2 = rB.vecPos;
        const dir = new THREE.Vector3().subVectors(p2, p1);
        const len = dir.length();
        const perp = new THREE.Vector3(-dir.z, dir.y * 0.4 + 1.2, dir.x).normalize();
        const arch = (0.14 + rng() * 0.16) * len * (c % 2 === 0 ? 1 : -0.8);
        const jitter1 = new THREE.Vector3(
          (rng() - 0.5) * 1.8,
          (rng() - 0.5) * 1.8,
          (rng() - 0.5) * 1.8
        );
        const mid1 = p1.clone().lerp(p2, 0.33).addScaledVector(perp, arch * 0.7).add(jitter1);
        const mid2 = p1.clone().lerp(p2, 0.67).addScaledVector(perp, -arch * 0.45);
        curves.push({
          curve: new THREE.CatmullRomCurve3([p1.clone(), mid1, mid2, p2.clone()]),
          rA,
          rB,
          speed: 0.11 + rng() * 0.11,
          phase: rng()
        });
      }
    }
  }

  // Add subtle outer cosmic dendritic wisps radiating from each region
  for (const reg of regionList) {
    const branchCount = reg.isCore ? 8 : 4;
    for (let b = 0; b < branchCount; b++) {
      const theta = rng() * Math.PI * 2;
      const phi = Math.acos(2 * rng() - 1);
      const reach = reg.isCore ? 4.8 + rng() * 4.0 : 3.2 + rng() * 3.8;
      const end = reg.vecPos.clone().add(
        new THREE.Vector3(
          Math.sin(phi) * Math.cos(theta) * reach,
          Math.cos(phi) * reach * 0.65,
          Math.sin(phi) * Math.sin(theta) * reach
        )
      );
      const mid = reg.vecPos.clone().lerp(end, 0.52).add(
        new THREE.Vector3((rng() - 0.5) * 1.9, (rng() - 0.5) * 1.6, (rng() - 0.5) * 1.9)
      );
      curves.push({
        curve: new THREE.CatmullRomCurve3([reg.vecPos.clone(), mid, end]),
        rA: reg,
        rB: reg,
        speed: 0.09 + rng() * 0.08,
        phase: rng()
      });
    }
  }

  // 1. Batched Neural Pathway Lines (1 Draw Call)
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

  // 2. Thousands of Luminous Neural Particles (1 Draw Call)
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

  const coreCount = Math.floor(N * 0.22);
  const clusterCount = Math.floor(N * 0.52);
  const tractCount = Math.floor(N * 0.16);

  for (let i = 0; i < N; i++) {
    let x = 0, y = 0, z = 0;
    let size = 1.0;
    let regIdx = -1;
    let energy = rng() * 0.65;

    if (i < coreCount) {
      // Spiral Mind Core singularity + sweeping inner galactic tendrils
      const arm = i % 3;
      const rNorm = Math.pow(rng(), 1.4);
      const rad = 0.15 + rNorm * 4.4;
      const theta = arm * ((Math.PI * 2) / 3) + rad * 0.85 + (rng() - 0.5) * 0.72;
      const spread = (1 - rNorm * 0.45) * 0.72;
      x = Math.cos(theta) * rad + (rng() - 0.5) * spread;
      y = (rng() - 0.5) * spread * 1.3;
      z = Math.sin(theta) * rad + (rng() - 0.5) * spread;
      regIdx = 0;
      energy = 0.35 + (1 - rNorm) * 0.58;
      size = 0.6 + rng() * 1.15;

      tmpColor.copy(deepBlue).lerp(violet, 0.3 + rng() * 0.65);
      if (rNorm < 0.25 || rng() > 0.9) tmpColor.lerp(iceWhite, 0.68);
    } else if (i < coreCount + clusterCount) {
      // Organic filament-woven dendritic arms around the 8 peripheral Mind Regions
      const reg = regionList[1 + (i % (regionList.length - 1))];
      regIdx = reg.index;
      const armAngle = ((i % 4) / 4) * Math.PI * 2 + reg.index * 0.8;
      const rNorm = Math.pow(rng(), 1.05);
      const rad = rNorm * reg.radius * 1.42;
      const swirl = armAngle + rad * 0.55 + (rng() - 0.5) * 0.75;
      const yOff = (rng() - 0.5) * reg.radius * 0.95;
      x = reg.vecPos.x + Math.cos(swirl) * rad + (rng() - 0.5) * 0.45;
      y = reg.vecPos.y + yOff;
      z = reg.vecPos.z + Math.sin(swirl) * rad + (rng() - 0.5) * 0.45;
      energy = 0.22 + (1 - rNorm) * 0.68;
      size = 0.55 + rng() * 1.25;

      tmpColor.copy(reg.nebulaColor).lerp(reg.accentColor, 0.25 + rng() * 0.55);
      if (energy > 0.86) tmpColor.lerp(iceWhite, 0.58);
    } else if (i < coreCount + clusterCount + tractCount) {
      // Axonal sheath dust particles hugging the 3D neural curves
      const cItem = curves[i % curves.length];
      const u = rng();
      const pt = cItem.curve.getPointAt(u);
      const scatter = 0.16 + rng() * 0.48;
      x = pt.x + (rng() - 0.5) * scatter;
      y = pt.y + (rng() - 0.5) * scatter;
      z = pt.z + (rng() - 0.5) * scatter;
      regIdx = u < 0.5 ? cItem.rA.index : cItem.rB.index;
      energy = 0.2 + rng() * 0.5;
      size = 0.45 + rng() * 0.85;
      tmpColor.copy(deepBlue).lerp(violet, rng() * 0.65);
    } else {
      // Far deep-cosmos background veil dissolving into OLED #000000
      const rad = 18 + rng() * 34;
      const theta = rng() * Math.PI * 2;
      const phi = Math.acos(2 * rng() - 1);
      x = Math.sin(phi) * Math.cos(theta) * rad;
      y = Math.cos(phi) * rad * 0.72;
      z = Math.sin(phi) * Math.sin(theta) * rad;
      regIdx = -1;
      energy = 0.08 + rng() * 0.22;
      size = 0.4 + rng() * 0.75;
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

  // 3. Multi-Layered Volumetric Nebula Clouds & Dark Dust Rifts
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

  // Deep luminous nebula sheets wrapping the Core + every neural region
  for (const reg of regionList) {
    const slices = reg.isCore ? 3 : 2;
    for (let s = 0; s < slices; s++) {
      const sz = reg.isCore ? 10.5 + s * 2.4 : 6.4 + rng() * 2.0;
      addVolumetricSlice({
        pos: [
          reg.position[0] + (rng() - 0.5) * 1.1,
          reg.position[1] + (rng() - 0.5) * 0.9,
          reg.position[2] + (rng() - 0.5) * 1.1
        ],
        scale: [sz, sz * (0.76 + rng() * 0.35)],
        rot: [
          (rng() - 0.5) * 1.25 + s * 0.65,
          (rng() - 0.5) * 1.4 + s * 0.75,
          rng() * Math.PI
        ],
        colorA: "#071130",
        colorB: reg.nebulaHex,
        opacity: reg.isCore ? 0.19 : 0.15,
        isDarkRift: false
      });
    }
  }

  // Dark dust rifts slicing across cosmic depths for authentic volumetric silhouette depth
  for (let d = 0; d < 12; d++) {
    const angle = (d / 12) * Math.PI * 2 + rng() * 0.4;
    const rad = 2.8 + rng() * 9.5;
    addVolumetricSlice({
      pos: [
        Math.cos(angle) * rad,
        (rng() - 0.5) * 7.5,
        Math.sin(angle) * rad
      ],
      scale: [8.5 + rng() * 4.5, 4.8 + rng() * 2.8],
      rot: [(rng() - 0.5) * 0.9, angle + 0.6, (rng() - 0.5) * 0.8],
      colorA: "#000000",
      colorB: "#010105",
      opacity: 0.74 + rng() * 0.16,
      isDarkRift: true
    });
  }

  // 4. Luminous Volumetric Central Mind Core (Chetna Singularity — zero solid rim)
  const coreUniforms = {
    uTime: { value: 0 },
    uSelected: { value: 0 }
  };
  const coreGeoInner = new THREE.IcosahedronGeometry(1.05, 4);
  const coreGeoOuter = new THREE.IcosahedronGeometry(2.15, 3);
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
    dist: 30
  }));

  let selectedId = initialSelectedId;
  let flying = false;
  let sleeping = false;
  let paused = false;
  let rafId = 0;
  let simTime = 0;
  let lastNow = performance.now();
  let width = 1;
  let height = 1;
  let currentDpr = 1;
  let userIdleTimer = 0;

  // Performance watchdog state
  let slowFrameStreak = 0;
  let emaDt = 16.7;

  function applyFocusUniform(id) {
    const idx = id && regionById[id] ? regionById[id].index : -1;
    particleUniforms.uFocusIndex.value = idx;
    pathUniforms.uFocusIndex.value = idx;
    coreUniforms.uSelected.value = id === "chetna" ? 1.0 : 0.0;
  }
  applyFocusUniform(selectedId);

  function resize() {
    const rect = canvas.getBoundingClientRect();
    width = Math.max(1, rect.width || window.innerWidth);
    height = Math.max(1, rect.height || window.innerHeight);
    currentDpr = Math.min(window.devicePixelRatio || 1, currentMaxDpr);

    const aspect = width / height;
    camera.fov = aspect < 0.78 ? 60 : aspect < 1.05 ? 52 : 48;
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
    _targetGoal.set(...DEFAULT_OVERVIEW_CAMERA.target);
    _camGoal.set(...DEFAULT_OVERVIEW_CAMERA.position);
    flying = true;
    renderOnce();
  }

  // User pointer drag cancels fly-to and pauses autoRotate momentarily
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

    // 3D Raycast against Neural Region Spheres (O(9), zero mesh overhead)
    const rect = canvas.getBoundingClientRect();
    _ndc.x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
    _ndc.y = -((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 + 1;
    _raycaster.setFromCamera(_ndc, camera);

    let bestReg = null;
    let bestScore = Infinity;
    for (const reg of regionList) {
      const hitRadius = reg.radius * 1.05;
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

    if (flying) {
      const ease = 1 - Math.exp(-3.8 * dt);
      camera.position.lerp(_camGoal, ease);
      controls.target.lerp(_targetGoal, ease);
      if (
        camera.position.distanceToSquared(_camGoal) < 0.015 &&
        controls.target.distanceToSquared(_targetGoal) < 0.008
      ) {
        flying = false;
      }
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
