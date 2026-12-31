import * as THREE from "three";
import { getCortexTextures, getGlowTexture, fbmRidged } from "./neural-textures.js";

/**
 * MindVerse 3D "Enter the Brain" Hub
 * Anatomically sculpted translucent cerebral hemispheres, cerebellum, brainstem,
 * subcortical nuclei (thalamus, hippocampus, amygdala, pineal bindu),
 * 36 white-matter axonal tracts with live firing action-potential pulses,
 * and smooth camera dive-in animation into each of the 9 knowledge chambers.
 */

export const BRAIN_REGION_PINS = [
  { id: "neuroscience", pos: [0.68, 0.42, 1.05], color: 0x38f2ff },   // Prefrontal Cortex
  { id: "psychology", pos: [-0.62, -0.05, 0.35], color: 0xff8f5a },   // Limbic / Amygdala-Hippocampus
  { id: "subconscious", pos: [0.08, -0.58, 0.05], color: 0x5c7cff },  // Deep Subcortex & Brainstem
  { id: "mann", pos: [0.0, 0.16, 0.52], color: 0xffc857 },            // Anterior Cingulate / Antahkarana Core
  { id: "upanishads", pos: [-0.72, 0.48, -0.18], color: 0xf4a261 },   // Parietal-Temporal Vedic Sanctum
  { id: "quantum", pos: [0.78, 0.18, -0.52], color: 0xa78bfa },       // Right Parieto-Occipital Microtubule Lattice
  { id: "philosophy", pos: [-0.58, 0.36, 0.88], color: 0x67e8f9 },    // Left Dorsolateral Prefrontal Prism
  { id: "brainwaves", pos: [0.0, 0.32, -1.05], color: 0x34d399 },     // Occipital / Thalamocortical Loop
  { id: "chetna", pos: [0.0, 0.92, 0.05], color: 0xfff0b3 }           // Crown / Sahasrara Bindu
];

function createHemisphereGeometry(sideSign) {
  const geo = new THREE.SphereGeometry(1, 68, 52);
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);

    // Base brain proportions: elongated front-to-back (Z), flattened medial wall
    let x = v.x * 0.68;
    let y = v.y * 0.86;
    let z = v.z * 1.24;

    // Flatten the medial wall facing the longitudinal fissure
    const medial = x * sideSign;
    if (medial < 0) {
      x *= 0.16;
    }

    // Offset hemisphere laterally from longitudinal fissure
    x += sideSign * 0.065;

    // Taper frontal pole (+Z) slightly narrower and lift base slightly
    if (z > 0) {
      const f = z / 1.24;
      x *= 1 - f * 0.18;
      y -= f * 0.06;
    }

    // Temporal lobe downward/outward bulge on lateral lower middle
    const tempDist = Math.hypot((Math.abs(x) - 0.45), (y + 0.25), (z - 0.12));
    if (tempDist < 0.62) {
      const bulge = Math.cos((tempDist / 0.62) * Math.PI * 0.5);
      y -= bulge * 0.16;
      x += sideSign * bulge * 0.13;
    }

    // Flatten inferior ventral base slightly
    if (y < -0.45) {
      y = -0.45 + (y + 0.45) * 0.42;
    }

    // Procedural cortical gyri & sulci folding (keep medial flat wall smooth)
    const outerMask = THREE.MathUtils.smoothstep(Math.abs(x), 0.12, 0.45);
    const fold =
      fbmRidged(v.x * 3.1 + sideSign * 2.0, v.y * 3.1 + v.z * 2.7, 3) * 0.072 +
      Math.sin(v.x * 11 + v.z * 9) * Math.cos(v.y * 10) * 0.016;

    const dir = new THREE.Vector3(x, y, z).normalize();
    x += dir.x * fold * outerMask;
    y += dir.y * fold * outerMask;
    z += dir.z * fold * outerMask;

    pos.setXYZ(i, x, y, z);
  }

  geo.computeVertexNormals();
  return geo;
}

function createCerebellumGeometry() {
  const geo = new THREE.SphereGeometry(0.46, 40, 28);
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    // Double-lobed cerebellum tucked behind brainstem
    let x = v.x * 1.38;
    let y = v.y * 0.68;
    let z = v.z * 0.85;
    // Center vermis indent
    y += Math.abs(x) * 0.08;
    // Horizontal folia ridges
    const folia = Math.sin(v.y * 32) * 0.018;
    pos.setXYZ(i, x, y + folia, z + folia * 0.6);
  }
  geo.computeVertexNormals();
  return geo;
}

export class BrainHub3D {
  constructor(canvas, options = {}) {
    this.canvas = canvas;
    this.onPinProject = options.onPinProject || (() => {});
    this.onSelectRegion = options.onSelectRegion || (() => {});
    this.disposed = false;
    this.paused = false;
    this.diveState = null;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(42, 1, 0.1, 80);
    this.camera.position.set(0.3, 0.35, 4.35);

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance"
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.18;

    this.rootGroup = new THREE.Group();
    this.scene.add(this.rootGroup);

    // Orbit state
    this.rotY = -0.35;
    this.rotX = 0.14;
    this.velY = 0.0022;
    this.velX = 0;
    this.targetZoom = 4.35;
    this.zoom = 4.35;
    this.autoSpin = true;
    this.activeRegionId = null;

    this._setupLights();
    this._buildBrain();
    this._buildSubcorticalCore();
    this._buildAxonTracts();
    this._buildStarfield();
    this._bindInteractions();
    this.resize();

    this.clock = new THREE.Clock();
    this._animate();
  }

  _setupLights() {
    const ambient = new THREE.AmbientLight(0x88b4ff, 0.65);
    this.scene.add(ambient);

    const key = new THREE.DirectionalLight(0x7af5ff, 2.2);
    key.position.set(3.5, 4.2, 4.0);
    this.scene.add(key);

    const rim = new THREE.DirectionalLight(0xa78bfa, 2.0);
    rim.position.set(-4.0, 1.5, -3.5);
    this.scene.add(rim);

    const warmCore = new THREE.PointLight(0xffcc66, 2.4, 4.5);
    warmCore.position.set(0, 0.15, 0.1);
    this.rootGroup.add(warmCore);
    this.coreLight = warmCore;
  }

  _buildBrain() {
    const { bumpMap, colorMap } = getCortexTextures();

    const cortexMat = new THREE.MeshPhysicalMaterial({
      color: 0x38bdf8,
      map: colorMap,
      bumpMap,
      bumpScale: 0.032,
      roughness: 0.24,
      metalness: 0.08,
      transmission: 0.56,
      thickness: 0.9,
      ior: 1.38,
      transparent: true,
      opacity: 0.72,
      clearcoat: 0.85,
      clearcoatRoughness: 0.18,
      emissive: new THREE.Color(0x091d36),
      emissiveIntensity: 0.55
    });

    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x38f2ff,
      wireframe: true,
      transparent: true,
      opacity: 0.085,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    const leftGeo = createHemisphereGeometry(-1);
    const rightGeo = createHemisphereGeometry(1);

    this.leftHemi = new THREE.Mesh(leftGeo, cortexMat);
    this.rightHemi = new THREE.Mesh(rightGeo, cortexMat);
    this.rootGroup.add(this.leftHemi, this.rightHemi);

    // Subtle holographic synaptic mesh shell
    this.rootGroup.add(new THREE.Mesh(leftGeo, wireMat));
    this.rootGroup.add(new THREE.Mesh(rightGeo, wireMat));

    // Cerebellum
    const cereGeo = createCerebellumGeometry();
    const cereMat = new THREE.MeshPhysicalMaterial({
      color: 0x6366f1,
      bumpMap,
      bumpScale: 0.02,
      roughness: 0.3,
      transparent: true,
      opacity: 0.76,
      transmission: 0.4,
      emissive: new THREE.Color(0x1b1240),
      emissiveIntensity: 0.5
    });
    this.cerebellum = new THREE.Mesh(cereGeo, cereMat);
    this.cerebellum.position.set(0, -0.58, -0.72);
    this.cerebellum.rotation.x = 0.22;
    this.rootGroup.add(this.cerebellum);

    // Brainstem (Pons + Medulla descending curve)
    const stemCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -0.15, -0.1),
      new THREE.Vector3(0, -0.58, -0.22),
      new THREE.Vector3(0, -1.05, -0.34),
      new THREE.Vector3(0, -1.38, -0.38)
    ]);
    const stemGeo = new THREE.TubeGeometry(stemCurve, 24, 0.145, 16, false);
    const stemMat = new THREE.MeshPhysicalMaterial({
      color: 0x4f6ef7,
      roughness: 0.28,
      transparent: true,
      opacity: 0.78,
      emissive: new THREE.Color(0x11204a),
      emissiveIntensity: 0.45
    });
    this.brainstem = new THREE.Mesh(stemGeo, stemMat);
    this.rootGroup.add(this.brainstem);
  }

  _buildSubcorticalCore() {
    this.subcorticalGroup = new THREE.Group();
    this.rootGroup.add(this.subcorticalGroup);

    // Glowing Thalamus pair
    const thalGeo = new THREE.SphereGeometry(0.16, 20, 16);
    thalGeo.scale(0.85, 0.75, 1.25);
    const thalMat = new THREE.MeshStandardMaterial({
      color: 0x67e8f9,
      emissive: 0x22d3ee,
      emissiveIntensity: 1.4,
      roughness: 0.2
    });
    const tL = new THREE.Mesh(thalGeo, thalMat);
    tL.position.set(-0.14, -0.02, 0.02);
    const tR = new THREE.Mesh(thalGeo, thalMat);
    tR.position.set(0.14, -0.02, 0.02);
    this.subcorticalGroup.add(tL, tR);

    // Twin Hippocampus C-curves
    const hippoMat = new THREE.MeshStandardMaterial({
      color: 0xffb454,
      emissive: 0xff8f3f,
      emissiveIntensity: 1.35,
      roughness: 0.25
    });
    for (const s of [-1, 1]) {
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(s * 0.2, 0.05, -0.25),
        new THREE.Vector3(s * 0.36, -0.14, -0.05),
        new THREE.Vector3(s * 0.34, -0.26, 0.22),
        new THREE.Vector3(s * 0.24, -0.24, 0.38)
      ]);
      const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.045, 10, false), hippoMat);
      this.subcorticalGroup.add(mesh);
    }

    // Radiant Bindu / Pineal Core
    const binduGeo = new THREE.OctahedronGeometry(0.11, 2);
    const binduMat = new THREE.MeshBasicMaterial({
      color: 0xfff3c4,
      transparent: true,
      opacity: 0.95
    });
    this.binduCore = new THREE.Mesh(binduGeo, binduMat);
    this.binduCore.position.set(0, 0.14, 0.02);
    this.subcorticalGroup.add(this.binduCore);

    // Region Node Beacons (raycastable + glowing halos)
    this.regionMeshes = [];
    const glowTex = getGlowTexture();
    const nodeGeo = new THREE.SphereGeometry(0.055, 16, 16);

    for (const pin of BRAIN_REGION_PINS) {
      const mat = new THREE.MeshBasicMaterial({ color: pin.color });
      const node = new THREE.Mesh(nodeGeo, mat);
      node.position.set(...pin.pos);
      node.userData.regionId = pin.id;

      const spriteMat = new THREE.SpriteMaterial({
        map: glowTex,
        color: pin.color,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });
      const halo = new THREE.Sprite(spriteMat);
      halo.scale.set(0.32, 0.32, 1);
      node.add(halo);
      node.userData.halo = halo;

      this.rootGroup.add(node);
      this.regionMeshes.push(node);
    }
  }

  _buildAxonTracts() {
    this.tracts = [];
    const tractGroup = new THREE.Group();
    this.rootGroup.add(tractGroup);

    const pairs = [];
    for (let i = 0; i < BRAIN_REGION_PINS.length; i++) {
      for (let j = i + 1; j < BRAIN_REGION_PINS.length; j++) {
        if ((i + j) % 2 === 0 || i === 8 || j === 3) {
          pairs.push([BRAIN_REGION_PINS[i], BRAIN_REGION_PINS[j]]);
        }
      }
    }

    const pulsePositions = [];
    const pulseColors = [];
    this.pulseTrackers = [];

    for (const [a, b] of pairs) {
      const pA = new THREE.Vector3(...a.pos);
      const pB = new THREE.Vector3(...b.pos);
      const mid = pA.clone().add(pB).multiplyScalar(0.42);
      mid.y += 0.08;
      const curve = new THREE.CatmullRomCurve3([pA, mid, pB]);

      const pts = curve.getPoints(28);
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const mat = new THREE.LineBasicMaterial({
        color: a.color,
        transparent: true,
        opacity: 0.22,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });
      tractGroup.add(new THREE.Line(geo, mat));

      // 3 action-potential photon pulses per axonal tract
      for (let k = 0; k < 3; k++) {
        const t = k / 3 + Math.random() * 0.2;
        const pos = curve.getPoint(t % 1);
        pulsePositions.push(pos.x, pos.y, pos.z);
        const c = new THREE.Color(a.color).lerp(new THREE.Color(b.color), 0.5);
        pulseColors.push(c.r, c.g, c.b);
        this.pulseTrackers.push({
          curve,
          t: t % 1,
          speed: 0.22 + Math.random() * 0.25
        });
      }
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.Float32BufferAttribute(pulsePositions, 3));
    pGeo.setAttribute("color", new THREE.Float32BufferAttribute(pulseColors, 3));

    const pMat = new THREE.PointsMaterial({
      size: 0.095,
      map: getGlowTexture(),
      vertexColors: true,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    this.pulsePoints = new THREE.Points(pGeo, pMat);
    this.rootGroup.add(this.pulsePoints);
  }

  _buildStarfield() {
    const count = 320;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 4.2 + Math.random() * 9.0;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.PointsMaterial({
      size: 0.075,
      map: getGlowTexture(),
      color: 0x7dd3fc,
      transparent: true,
      opacity: 0.42,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    this.stars = new THREE.Points(geo, mat);
    this.scene.add(this.stars);
  }

  _bindInteractions() {
    const el = this.canvas;
    let pointers = new Map();
    let dragging = false;
    let startX = 0;
    let startY = 0;
    let movedDist = 0;
    let lastPinchDist = null;
    const raycaster = new THREE.Raycaster();

    const onDown = (e) => {
      if (this.diveState) return;
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pointers.size === 1) {
        dragging = true;
        startX = e.clientX;
        startY = e.clientY;
        movedDist = 0;
        this.autoSpin = false;
      } else if (pointers.size === 2) {
        const pts = [...pointers.values()];
        lastPinchDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      }
      el.setPointerCapture?.(e.pointerId);
    };

    const onMove = (e) => {
      if (!pointers.has(e.pointerId) || this.diveState) return;
      const prev = pointers.get(e.pointerId);
      const dx = e.clientX - prev.x;
      const dy = e.clientY - prev.y;
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (pointers.size === 1 && dragging) {
        movedDist += Math.hypot(dx, dy);
        this.velY = dx * 0.0065;
        this.velX = dy * 0.0055;
        this.rotY += this.velY;
        this.rotX = THREE.MathUtils.clamp(this.rotX + this.velX, -0.85, 0.95);
      } else if (pointers.size === 2) {
        const pts = [...pointers.values()];
        const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        if (lastPinchDist != null) {
          const delta = (lastPinchDist - dist) * 0.012;
          this.targetZoom = THREE.MathUtils.clamp(this.targetZoom + delta, 2.55, 6.2);
        }
        lastPinchDist = dist;
      }
    };

    const onUp = (e) => {
      const wasTap = pointers.size === 1 && movedDist < 8 && !this.diveState;
      pointers.delete(e.pointerId);
      if (pointers.size < 2) lastPinchDist = null;
      if (pointers.size === 0) {
        dragging = false;
        setTimeout(() => {
          if (!dragging && !this.diveState) this.autoSpin = true;
        }, 2800);
      }

      if (wasTap) {
        const rect = el.getBoundingClientRect();
        const ndc = new THREE.Vector2(
          ((e.clientX - rect.left) / rect.width) * 2 - 1,
          -((e.clientY - rect.top) / rect.height) * 2 + 1
        );
        raycaster.setFromCamera(ndc, this.camera);
        const hits = raycaster.intersectObjects(this.regionMeshes, false);
        if (hits.length > 0) {
          const regionId = hits[0].object.userData.regionId;
          if (regionId) this.onSelectRegion(regionId);
        }
      }
    };

    const onWheel = (e) => {
      if (this.diveState) return;
      e.preventDefault();
      this.targetZoom = THREE.MathUtils.clamp(this.targetZoom + e.deltaY * 0.0028, 2.55, 6.2);
    };

    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);
    el.addEventListener("wheel", onWheel, { passive: false });

    this._cleanupEvents = () => {
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
      el.removeEventListener("wheel", onWheel);
    };
  }

  /**
   * Smoothly dives the camera into the specified brain region before opening its chamber!
   */
  diveIntoRegion(regionId, onComplete) {
    const pin = BRAIN_REGION_PINS.find((p) => p.id === regionId) || BRAIN_REGION_PINS[0];
    const targetLocal = new THREE.Vector3(...pin.pos);
    this.rootGroup.updateMatrixWorld(true);
    const targetWorld = targetLocal.clone().applyMatrix4(this.rootGroup.matrixWorld);

    this.diveState = {
      startPos: this.camera.position.clone(),
      endPos: targetWorld.clone().multiplyScalar(0.58),
      lookTarget: targetWorld,
      progress: 0,
      duration: 0.68,
      onComplete
    };
  }

  resetCamera() {
    this.diveState = null;
    this.camera.position.set(0.3, 0.35, 4.35);
    this.camera.lookAt(0, 0, 0);
    this.targetZoom = 4.35;
    this.zoom = 4.35;
    this.autoSpin = true;
  }

  setPaused(paused) {
    this.paused = paused;
    if (!paused) this.clock.getDelta();
  }

  setActiveRegion(regionId) {
    this.activeRegionId = regionId;
  }

  resize() {
    const parent = this.canvas.parentElement;
    if (!parent) return;
    const w = Math.max(200, parent.clientWidth);
    const h = Math.max(200, parent.clientHeight);
    this.camera.aspect = w / h;
    // Slightly zoom out on narrow portrait phones so full brain + pins stay well-framed
    const aspectBoost = w < 480 ? 0.65 : 0;
    this.baseZOffset = aspectBoost;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
  }

  _animate() {
    if (this.disposed) return;
    requestAnimationFrame(() => this._animate());
    if (this.paused) return;

    const dt = Math.min(0.05, this.clock.getDelta());
    const t = this.clock.elapsedTime;

    if (this.diveState) {
      this.diveState.progress += dt / this.diveState.duration;
      const p = Math.min(1, this.diveState.progress);
      // Cubic ease-in-out
      const ease = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      this.camera.position.lerpVectors(this.diveState.startPos, this.diveState.endPos, ease);
      this.camera.lookAt(this.diveState.lookTarget);
      if (p >= 1) {
        const cb = this.diveState.onComplete;
        this.diveState = null;
        cb?.();
      }
    } else {
      if (this.autoSpin) {
        this.velY = THREE.MathUtils.lerp(this.velY, 0.0028, 0.04);
      } else {
        this.velY *= 0.92;
      }
      this.velX *= 0.9;
      this.rotY += this.velY;
      this.rotX = THREE.MathUtils.clamp(this.rotX + this.velX, -0.85, 0.95);

      this.rootGroup.rotation.y = this.rotY;
      this.rootGroup.rotation.x = this.rotX;
      this.rootGroup.position.y = Math.sin(t * 1.1) * 0.04;

      this.zoom = THREE.MathUtils.lerp(this.zoom, this.targetZoom + (this.baseZOffset || 0), 0.1);
      this.camera.position.set(0.18, 0.22, this.zoom);
      this.camera.lookAt(0, 0, 0);
    }

    // Pulse Bindu & action potentials
    if (this.binduCore) {
      const s = 1 + Math.sin(t * 3.2) * 0.14;
      this.binduCore.scale.setScalar(s);
      this.binduCore.rotation.y += dt * 0.9;
      this.coreLight.intensity = 2.0 + Math.sin(t * 2.6) * 0.55;
    }

    if (this.pulsePoints && this.pulseTrackers) {
      const posAttr = this.pulsePoints.geometry.attributes.position;
      for (let i = 0; i < this.pulseTrackers.length; i++) {
        const tr = this.pulseTrackers[i];
        tr.t = (tr.t + dt * tr.speed) % 1;
        const pt = tr.curve.getPoint(tr.t);
        posAttr.setXYZ(i, pt.x, pt.y, pt.z);
      }
      posAttr.needsUpdate = true;
    }

    // Highlight region halos & project 2D HUD pin positions
    const projected = [];
    const width = this.canvas.clientWidth;
    const height = this.canvas.clientHeight;
    const camDir = new THREE.Vector3();
    this.camera.getWorldDirection(camDir);

    this.rootGroup.updateMatrixWorld(true);
    for (let i = 0; i < this.regionMeshes.length; i++) {
      const m = this.regionMeshes[i];
      const isActive = m.userData.regionId === this.activeRegionId;
      const halo = m.userData.halo;
      const pulse = 0.28 + Math.sin(t * 3.5 + i) * 0.06 + (isActive ? 0.16 : 0);
      halo.scale.set(pulse, pulse, 1);

      const worldPos = m.getWorldPosition(new THREE.Vector3());
      const vNorm = worldPos.clone().normalize();
      // Depth visibility relative to camera view
      const facing = worldPos.clone().sub(this.camera.position).normalize().dot(camDir);
      const ndc = worldPos.clone().project(this.camera);

      projected.push({
        id: m.userData.regionId,
        x: (ndc.x * 0.5 + 0.5) * width,
        y: (-ndc.y * 0.5 + 0.5) * height,
        depth: ndc.z,
        // Front-facing vs rear attenuation
        frontness: THREE.MathUtils.clamp(1.15 - (worldPos.z < -0.35 ? 0.55 : 0) + (facing > 0 ? 0.1 : -1), 0.25, 1),
        visible: ndc.z < 1 && !this.diveState
      });
    }

    this.onPinProject(projected);

    if (this.stars) {
      this.stars.rotation.y += dt * 0.025;
    }

    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    this.disposed = true;
    this._cleanupEvents?.();
    this.renderer.dispose();
  }
}
