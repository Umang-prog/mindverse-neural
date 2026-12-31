import * as THREE from "three";
import { getCortexTextures, getCerebellumFoliaNormalMap, getGlowTexture, fbmDomainWarped } from "./neural-textures.js";
import { getStudioEnvMap, createCinematicComposer } from "./studio-env.js";

/**
 * MindVerse High-Fidelity Anatomical 3D Brain Hub
 * - 112x84 sculpted cerebral hemispheres with Sylvian fissure & domain-warped gyri/sulci
 * - Studio HDRI reflections + tangent-space normal & roughness maps (zero wireframe!)
 * - Sculpted bilateral cerebellum with horizontal folia normals, pons, medulla & corpus callosum
 * - MRI DTI-style white-matter tractography with crisp micro-impulses
 * - Smooth spline camera dive directly into each brain region
 */

export const BRAIN_REGION_PINS = [
  { id: "neuroscience", num: "01", pos: [0.56, 0.36, 1.02], color: 0x38f2ff },   // Prefrontal Cortex
  { id: "psychology", num: "02", pos: [-0.46, -0.08, 0.24], color: 0xff8f5a },   // Limbic / Amygdala-Hippocampus
  { id: "subconscious", num: "03", pos: [0.06, -0.62, -0.05], color: 0x6366f1 }, // Deep Subcortex & Pons
  { id: "mann", num: "04", pos: [0.0, 0.22, 0.56], color: 0xffc857 },            // Anterior Cingulate / Antahkarana
  { id: "upanishads", num: "05", pos: [-0.66, 0.44, -0.22], color: 0xf4a261 },   // Parietal-Temporal Sanctum
  { id: "quantum", num: "06", pos: [0.72, 0.20, -0.48], color: 0xa78bfa },       // Right Parieto-Occipital
  { id: "philosophy", num: "07", pos: [-0.52, 0.34, 0.84], color: 0x67e8f9 },    // Left DLPFC
  { id: "brainwaves", num: "08", pos: [0.0, 0.24, -1.04], color: 0x34d399 },     // Occipital / Thalamocortical
  { id: "chetna", num: "09", pos: [0.0, 0.88, 0.04], color: 0xffe8a3 }           // Crown / Sahasrara Bindu
];

function createAnatomicalHemisphere(sideSign) {
  const geo = new THREE.SphereGeometry(1, 112, 84);
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);

    // Proportions of human cerebral hemisphere
    let x = v.x * 0.64;
    let y = v.y * 0.84;
    let z = v.z * 1.24;

    // Flatten medial wall facing interhemispheric longitudinal fissure
    const medial = x * sideSign;
    if (medial < 0) {
      x *= 0.11;
    }
    x += sideSign * 0.048;

    // Frontal pole gentle taper & superior arch
    if (z > 0) {
      const f = z / 1.24;
      x *= 1 - f * 0.21;
      y -= f * 0.08;
    }

    // Occipital pole slight downward curve
    if (z < -0.5) {
      const o = (-z - 0.5) / 0.74;
      y += o * 0.06;
      x *= 1 - o * 0.15;
    }

    // Temporal lobe distinct inferior-lateral prominence
    const tempDist = Math.hypot((Math.abs(x) - 0.44), (y + 0.22), (z - 0.14));
    if (tempDist < 0.58) {
      const bulge = Math.pow(Math.cos((tempDist / 0.58) * Math.PI * 0.5), 1.3);
      y -= bulge * 0.18;
      x += sideSign * bulge * 0.14;
    }

    // Sylvian fissure (lateral sulcus) deep anatomical cleft separating temporal & frontal-parietal lobes
    const sylvianLineY = -0.08 + (z - 0.25) * 0.22;
    const sylvianDist = Math.abs(y - sylvianLineY);
    if (z > -0.35 && z < 0.72 && Math.abs(x) > 0.28 && sylvianDist < 0.14) {
      const cleft = Math.cos((sylvianDist / 0.14) * Math.PI * 0.5);
      x -= sideSign * cleft * 0.075;
    }

    // Flatten ventral orbital base cleanly
    if (y < -0.44) {
      y = -0.44 + (y + 0.44) * 0.36;
    }

    // Multi-scale domain-warped cortical gyri & sulci 3D folding
    const outerMask = THREE.MathUtils.smoothstep(Math.abs(x), 0.1, 0.38);
    const fold =
      fbmDomainWarped(v.x * 3.8 + sideSign * 2.3, v.y * 3.6 + v.z * 3.4, 3) * 0.064;

    const dir = new THREE.Vector3(x, y, z).normalize();
    x += dir.x * fold * outerMask;
    y += dir.y * fold * outerMask;
    z += dir.z * fold * outerMask;

    pos.setXYZ(i, x, y, z);
  }

  geo.computeVertexNormals();
  return geo;
}

function createAnatomicalCerebellum() {
  const geo = new THREE.SphereGeometry(0.42, 80, 56);
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    let x = v.x * 1.42;
    let y = v.y * 0.62;
    let z = v.z * 0.82;
    // Central vermis notch
    const vermisIndent = Math.exp(-x * x * 18) * 0.065;
    y -= vermisIndent;
    z += vermisIndent * 0.5;
    // Fine horizontal folia physical ribs
    const folia = Math.sin(v.y * 44) * 0.011;
    pos.setXYZ(i, x, y + folia, z + folia * 0.4);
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
    this.camera = new THREE.PerspectiveCamera(38, 1, 0.1, 80);
    this.camera.position.set(0.25, 0.25, 4.3);

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance"
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;

    this.scene.environment = getStudioEnvMap(this.renderer);

    const w = Math.max(240, canvas.clientWidth || 390);
    const h = Math.max(240, canvas.clientHeight || 680);
    const post = createCinematicComposer(this.renderer, this.scene, this.camera, w, h, 0.28);
    this.composer = post.composer;

    this.rootGroup = new THREE.Group();
    this.scene.add(this.rootGroup);

    this.rotY = -0.52;
    this.rotX = 0.12;
    this.velY = 0.0018;
    this.velX = 0;
    this.targetZoom = 4.35;
    this.zoom = 4.35;
    this.autoSpin = true;
    this.activeRegionId = "neuroscience";

    this._setupLights();
    this._buildBrain();
    this._buildSubcorticalStructures();
    this._buildDTITractography();
    this._buildAmbientDust();
    this._bindInteractions();
    this.resize();

    this.clock = new THREE.Clock();
    this._animate();
  }

  _setupLights() {
    this.scene.add(new THREE.HemisphereLight(0x8ec5ff, 0x0c1324, 0.55));

    const key = new THREE.DirectionalLight(0xd8f3ff, 2.4);
    key.position.set(3.8, 4.6, 4.2);
    this.scene.add(key);

    const rimCool = new THREE.DirectionalLight(0x38bdf8, 1.5);
    rimCool.position.set(-4.2, 1.0, -3.5);
    this.scene.add(rimCool);

    const rimWarm = new THREE.DirectionalLight(0xffcb80, 1.15);
    rimWarm.position.set(4.0, -1.5, -2.5);
    this.scene.add(rimWarm);

    this.coreLight = new THREE.PointLight(0xffd27d, 1.6, 3.2);
    this.coreLight.position.set(0, 0.08, 0.05);
    this.rootGroup.add(this.coreLight);
  }

  _buildBrain() {
    const { normalMap, colorMap, roughnessMap } = getCortexTextures();

    // Realistic wet semi-translucent cortical tissue (zero wireframe!)
    const cortexMat = new THREE.MeshPhysicalMaterial({
      color: 0xa5d8ff,
      map: colorMap,
      normalMap,
      normalScale: new THREE.Vector2(1.45, 1.45),
      roughnessMap,
      roughness: 0.34,
      metalness: 0.04,
      transmission: 0.42,
      thickness: 1.05,
      ior: 1.39,
      attenuationColor: new THREE.Color(0x0b223e),
      attenuationDistance: 1.1,
      transparent: true,
      opacity: 0.84,
      clearcoat: 1.0,
      clearcoatRoughness: 0.14,
      envMapIntensity: 1.75
    });

    this.leftHemi = new THREE.Mesh(createAnatomicalHemisphere(-1), cortexMat);
    this.rightHemi = new THREE.Mesh(createAnatomicalHemisphere(1), cortexMat);
    this.rootGroup.add(this.leftHemi, this.rightHemi);

    // Sculpted anatomical Cerebellum with fine folia normal map
    const foliaNormal = getCerebellumFoliaNormalMap();
    const cereMat = new THREE.MeshPhysicalMaterial({
      color: 0x6b7fa8,
      normalMap: foliaNormal,
      normalScale: new THREE.Vector2(1.4, 1.4),
      roughness: 0.38,
      metalness: 0.04,
      transmission: 0.25,
      thickness: 0.8,
      clearcoat: 0.85,
      clearcoatRoughness: 0.2,
      transparent: true,
      opacity: 0.9,
      envMapIntensity: 1.5
    });
    this.cerebellum = new THREE.Mesh(createAnatomicalCerebellum(), cereMat);
    this.cerebellum.position.set(0, -0.56, -0.68);
    this.cerebellum.rotation.x = 0.22;
    this.rootGroup.add(this.cerebellum);

    // Anatomical Brainstem (Midbrain + Pons bulge + Tapered Medulla)
    const stemCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -0.1, -0.08),
      new THREE.Vector3(0, -0.46, -0.16),
      new THREE.Vector3(0, -0.82, -0.26),
      new THREE.Vector3(0, -1.28, -0.34)
    ]);
    const stemGeo = new THREE.TubeGeometry(stemCurve, 36, 0.125, 24, false);
    // Sculpt pons bulge & medulla taper cleanly along stem
    const sPos = stemGeo.attributes.position;
    for (let i = 0; i < sPos.count; i++) {
      const y = sPos.getY(i);
      const x = sPos.getX(i);
      const z = sPos.getZ(i);
      // Pons anterior bulge around y = -0.48
      const pons = Math.exp(-Math.pow((y + 0.48) * 4.5, 2)) * 0.055;
      // Medulla taper below y = -0.8
      const taper = y < -0.75 ? THREE.MathUtils.clamp(1 - (-0.75 - y) * 0.72, 0.56, 1) : 1;
      sPos.setXYZ(i, x * taper, y, (z + pons * (z > -0.16 ? 1.2 : 0.2)) * taper);
    }
    stemGeo.computeVertexNormals();

    const stemMat = new THREE.MeshPhysicalMaterial({
      color: 0x5c739e,
      roughness: 0.36,
      clearcoat: 0.8,
      clearcoatRoughness: 0.2,
      transparent: true,
      opacity: 0.9,
      envMapIntensity: 1.4
    });
    this.brainstem = new THREE.Mesh(stemGeo, stemMat);
    this.rootGroup.add(this.brainstem);
  }

  _buildSubcorticalStructures() {
    this.subcorticalGroup = new THREE.Group();
    this.rootGroup.add(this.subcorticalGroup);

    // Corpus Callosum arch bridging hemispheres
    const ccCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.04, 0.46),
      new THREE.Vector3(0, 0.28, 0.22),
      new THREE.Vector3(0, 0.31, -0.12),
      new THREE.Vector3(0, 0.14, -0.42)
    ]);
    const ccGeo = new THREE.TubeGeometry(ccCurve, 28, 0.075, 14, false);
    ccGeo.scale(1.6, 0.7, 1);
    const ccMat = new THREE.MeshPhysicalMaterial({
      color: 0xcbe7ff,
      roughness: 0.28,
      emissive: 0x164e63,
      emissiveIntensity: 0.45
    });
    this.subcorticalGroup.add(new THREE.Mesh(ccGeo, ccMat));

    // Bilateral Thalamus
    const thalGeo = new THREE.SphereGeometry(0.14, 24, 18);
    thalGeo.scale(0.8, 0.72, 1.28);
    const thalMat = new THREE.MeshStandardMaterial({
      color: 0x7dd3fc,
      emissive: 0x0ea5e9,
      emissiveIntensity: 0.75,
      roughness: 0.25
    });
    const tL = new THREE.Mesh(thalGeo, thalMat);
    tL.position.set(-0.13, -0.01, 0.01);
    const tR = new THREE.Mesh(thalGeo, thalMat);
    tR.position.set(0.13, -0.01, 0.01);
    this.subcorticalGroup.add(tL, tR);

    // Hippocampus C-arches
    const hippoMat = new THREE.MeshStandardMaterial({
      color: 0xfdba74,
      emissive: 0xea580c,
      emissiveIntensity: 0.65,
      roughness: 0.3
    });
    for (const s of [-1, 1]) {
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(s * 0.18, 0.06, -0.22),
        new THREE.Vector3(s * 0.34, -0.14, -0.02),
        new THREE.Vector3(s * 0.31, -0.25, 0.22),
        new THREE.Vector3(s * 0.21, -0.22, 0.36)
      ]);
      this.subcorticalGroup.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.036, 10, false), hippoMat));
    }

    // Subtle Pineal / Crown Bindu precision jewel
    this.binduCore = new THREE.Mesh(
      new THREE.SphereGeometry(0.055, 20, 20),
      new THREE.MeshBasicMaterial({ color: 0xfff5d1 })
    );
    this.binduCore.position.set(0, 0.11, -0.04);
    this.subcorticalGroup.add(this.binduCore);

    // 9 Ultra-Crisp Pinpoint Region Reticles (NO bulky spheres/bubbles!)
    this.regionMeshes = [];
    const glowTex = getGlowTexture();
    const dotGeo = new THREE.SphereGeometry(0.028, 16, 16);

    for (const pin of BRAIN_REGION_PINS) {
      const mat = new THREE.MeshBasicMaterial({ color: pin.color });
      const node = new THREE.Mesh(dotGeo, mat);
      node.position.set(...pin.pos);
      node.userData.regionId = pin.id;

      const halo = new THREE.Sprite(new THREE.SpriteMaterial({
        map: glowTex,
        color: pin.color,
        transparent: true,
        opacity: 0.72,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      }));
      halo.scale.set(0.14, 0.14, 1);
      node.add(halo);
      node.userData.halo = halo;

      this.rootGroup.add(node);
      this.regionMeshes.push(node);
    }
  }

  _buildDTITractography() {
    const tractGroup = new THREE.Group();
    this.rootGroup.add(tractGroup);

    const pulsePositions = [];
    const pulseColors = [];
    this.pulseTrackers = [];

    for (let i = 0; i < BRAIN_REGION_PINS.length; i++) {
      for (let j = i + 1; j < BRAIN_REGION_PINS.length; j++) {
        if ((i + j) % 2 !== 0 && i !== 8 && j !== 3) continue;
        const a = BRAIN_REGION_PINS[i];
        const b = BRAIN_REGION_PINS[j];
        const pA = new THREE.Vector3(...a.pos);
        const pB = new THREE.Vector3(...b.pos);
        const mid = pA.clone().add(pB).multiplyScalar(0.38);
        mid.y += 0.06;
        const curve = new THREE.CatmullRomCurve3([pA, mid, pB]);

        const pts = curve.getPoints(32);
        const geo = new THREE.BufferGeometry().setFromPoints(pts);
        const mat = new THREE.LineBasicMaterial({
          color: a.color,
          transparent: true,
          opacity: 0.18,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        });
        tractGroup.add(new THREE.Line(geo, mat));

        for (let k = 0; k < 2; k++) {
          const t = (k * 0.5 + Math.random() * 0.3) % 1;
          const pt = curve.getPoint(t);
          pulsePositions.push(pt.x, pt.y, pt.z);
          const c = new THREE.Color(a.color).lerp(new THREE.Color(b.color), 0.5);
          pulseColors.push(c.r, c.g, c.b);
          this.pulseTrackers.push({ curve, t, speed: 0.24 + Math.random() * 0.22 });
        }
      }
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.Float32BufferAttribute(pulsePositions, 3));
    pGeo.setAttribute("color", new THREE.Float32BufferAttribute(pulseColors, 3));

    const pMat = new THREE.PointsMaterial({
      size: 0.036,
      map: getGlowTexture(),
      vertexColors: true,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    this.pulsePoints = new THREE.Points(pGeo, pMat);
    this.rootGroup.add(this.pulsePoints);
  }

  _buildAmbientDust() {
    const count = 220;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 4.6 + Math.random() * 8.0;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.PointsMaterial({
      size: 0.03,
      map: getGlowTexture(),
      color: 0x93c5fd,
      transparent: true,
      opacity: 0.28,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    this.dust = new THREE.Points(geo, mat);
    this.scene.add(this.dust);
  }

  _bindInteractions() {
    const el = this.canvas;
    const pointers = new Map();
    let dragging = false;
    let movedDist = 0;
    let lastPinchDist = null;
    const raycaster = new THREE.Raycaster();

    const onDown = (e) => {
      if (this.diveState) return;
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pointers.size === 1) {
        dragging = true;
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
        this.rotX = THREE.MathUtils.clamp(this.rotX + this.velX, -0.82, 0.9);
      } else if (pointers.size === 2) {
        const pts = [...pointers.values()];
        const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        if (lastPinchDist != null) {
          this.targetZoom = THREE.MathUtils.clamp(this.targetZoom + (lastPinchDist - dist) * 0.012, 2.6, 6.0);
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
        }, 3200);
      }

      if (wasTap) {
        const rect = el.getBoundingClientRect();
        const ndc = new THREE.Vector2(
          ((e.clientX - rect.left) / rect.width) * 2 - 1,
          -((e.clientY - rect.top) / rect.height) * 2 + 1
        );
        raycaster.setFromCamera(ndc, this.camera);
        const hits = raycaster.intersectObjects(this.regionMeshes, false);
        if (hits.length > 0 && hits[0].object.userData.regionId) {
          this.onSelectRegion(hits[0].object.userData.regionId);
        }
      }
    };

    const onWheel = (e) => {
      if (this.diveState) return;
      e.preventDefault();
      this.targetZoom = THREE.MathUtils.clamp(this.targetZoom + e.deltaY * 0.0026, 2.6, 6.0);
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

  diveIntoRegion(regionId, onComplete) {
    const pin = BRAIN_REGION_PINS.find((p) => p.id === regionId) || BRAIN_REGION_PINS[0];
    this.rootGroup.updateMatrixWorld(true);
    const targetWorld = new THREE.Vector3(...pin.pos).applyMatrix4(this.rootGroup.matrixWorld);

    this.diveState = {
      startPos: this.camera.position.clone(),
      endPos: targetWorld.clone().multiplyScalar(0.54),
      lookTarget: targetWorld,
      progress: 0,
      duration: 0.62,
      onComplete
    };
  }

  resetCamera() {
    this.diveState = null;
    this.camera.position.set(0.25, 0.25, 4.35);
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
    this.baseZOffset = w < 480 ? 0.58 : 0;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
    this.composer.setSize(w, h);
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
        this.velY = THREE.MathUtils.lerp(this.velY, 0.0022, 0.04);
      } else {
        this.velY *= 0.92;
      }
      this.velX *= 0.9;
      this.rotY += this.velY;
      this.rotX = THREE.MathUtils.clamp(this.rotX + this.velX, -0.82, 0.9);

      this.rootGroup.rotation.y = this.rotY;
      this.rootGroup.rotation.x = this.rotX;
      this.rootGroup.position.y = Math.sin(t * 0.95) * 0.025;

      this.zoom = THREE.MathUtils.lerp(this.zoom, this.targetZoom + (this.baseZOffset || 0), 0.1);
      this.camera.position.set(0.16, 0.18, this.zoom);
      this.camera.lookAt(0, 0, 0);
    }

    if (this.binduCore) {
      this.binduCore.scale.setScalar(1 + Math.sin(t * 2.8) * 0.1);
      this.coreLight.intensity = 1.45 + Math.sin(t * 2.2) * 0.3;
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
      const s = (isActive ? 0.22 : 0.12) + Math.sin(t * 3.2 + i) * 0.025;
      halo.scale.set(s, s, 1);

      const worldPos = m.getWorldPosition(new THREE.Vector3());
      const facing = worldPos.clone().sub(this.camera.position).normalize().dot(camDir);
      const ndc = worldPos.clone().project(this.camera);

      projected.push({
        id: m.userData.regionId,
        num: BRAIN_REGION_PINS[i].num,
        x: (ndc.x * 0.5 + 0.5) * width,
        y: (-ndc.y * 0.5 + 0.5) * height,
        frontness: THREE.MathUtils.clamp(1.1 - (worldPos.z < -0.35 ? 0.52 : 0) + (facing > 0 ? 0.1 : -1), 0.22, 1),
        visible: ndc.z < 1 && !this.diveState
      });
    }

    this.onPinProject(projected);
    if (this.dust) this.dust.rotation.y += dt * 0.015;
    this.composer.render();
  }

  dispose() {
    this.disposed = true;
    this._cleanupEvents?.();
    this.composer?.dispose?.();
    this.renderer.dispose();
  }
}
