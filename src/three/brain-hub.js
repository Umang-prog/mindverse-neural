import * as THREE from "three";
import { getGlowTexture, fbmDomainWarped } from "./neural-textures.js";
import { getStudioEnvMap, createCinematicComposer } from "./studio-env.js";
import { createFresnelTissueMaterial, createBokehField, buildLightningPoints } from "./neural-shaders.js";

/**
 * MindVerse Cinematic Holographic-Anatomical 3D Brain Hub
 * Matches reference visual standard:
 * - Deep plump 140x104 sculpted cortical gyri & dark sulci with GLSL Fresnel ice-cyan rim glass
 * - Transparent interior revealing pink/gold/cyan starburst synaptic hubs & fine filaments
 * - Dynamic fractal lightning arcs firing across connected neural pathways
 * - Outward-extending organic neural tendrils + warm amber/cyan DOF bokeh field
 */

export const BRAIN_REGION_PINS = [
  { id: "neuroscience", num: "01", pos: [0.54, 0.34, 0.98], color: 0x38f2ff },   // Prefrontal Cortex
  { id: "psychology", num: "02", pos: [-0.46, -0.06, 0.24], color: 0xff8f5a },   // Limbic / Amygdala-Hippocampus
  { id: "subconscious", num: "03", pos: [0.06, -0.60, -0.04], color: 0x818cf8 }, // Deep Subcortex & Pons
  { id: "mann", num: "04", pos: [0.0, 0.22, 0.54], color: 0xffc857 },            // Anterior Cingulate / Antahkarana
  { id: "upanishads", num: "05", pos: [-0.66, 0.42, -0.22], color: 0xf4a261 },   // Parietal-Temporal Sanctum
  { id: "quantum", num: "06", pos: [0.70, 0.20, -0.46], color: 0xc084fc },       // Right Parieto-Occipital
  { id: "philosophy", num: "07", pos: [-0.50, 0.32, 0.82], color: 0x67e8f9 },    // Left DLPFC
  { id: "brainwaves", num: "08", pos: [0.0, 0.24, -1.02], color: 0x34d399 },     // Occipital / Thalamocortical
  { id: "chetna", num: "09", pos: [0.0, 0.86, 0.04], color: 0xffe8a3 }           // Crown / Sahasrara Bindu
];

function createHolographicHemisphere(sideSign) {
  const geo = new THREE.SphereGeometry(1, 136, 100);
  const pos = geo.attributes.position;
  const folds = new Float32Array(pos.count);
  const v = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);

    let x = v.x * 0.64;
    let y = v.y * 0.83;
    let z = v.z * 1.24;

    const medial = x * sideSign;
    if (medial < 0) {
      x *= 0.1;
    }
    x += sideSign * 0.045;

    if (z > 0) {
      const f = z / 1.24;
      x *= 1 - f * 0.21;
      y -= f * 0.08;
    }
    if (z < -0.5) {
      const o = (-z - 0.5) / 0.74;
      y += o * 0.06;
      x *= 1 - o * 0.14;
    }

    // Temporal lobe protrusion
    const tempDist = Math.hypot((Math.abs(x) - 0.44), (y + 0.22), (z - 0.14));
    if (tempDist < 0.58) {
      const bulge = Math.pow(Math.cos((tempDist / 0.58) * Math.PI * 0.5), 1.3);
      y -= bulge * 0.18;
      x += sideSign * bulge * 0.14;
    }

    // Sylvian fissure (lateral sulcus) deep anatomical separation
    const sylvianY = -0.08 + (z - 0.25) * 0.22;
    const sylvianDist = Math.abs(y - sylvianY);
    let sylvianCleft = 0;
    if (z > -0.35 && z < 0.72 && Math.abs(x) > 0.26 && sylvianDist < 0.14) {
      sylvianCleft = Math.cos((sylvianDist / 0.14) * Math.PI * 0.5);
      x -= sideSign * sylvianCleft * 0.095;
    }

    if (y < -0.44) {
      y = -0.44 + (y + 0.44) * 0.36;
    }

    // Deep plump tubular gyri + narrow V-shaped sulci (high-contrast convolutions)
    const outerMask = THREE.MathUtils.smoothstep(Math.abs(x), 0.09, 0.36);
    const raw = fbmDomainWarped(v.x * 4.2 + sideSign * 2.1, v.y * 4.0 + v.z * 3.8, 3);
    // Broad rounded gyri crests, sharp sulci indentations
    const plump = Math.pow(THREE.MathUtils.clamp((raw - 0.12) / 0.88, 0, 1), 0.48);
    const foldVal = THREE.MathUtils.clamp(plump * (1 - sylvianCleft * 0.85), 0, 1);
    folds[i] = outerMask > 0.1 ? foldVal : 0.7;

    const disp = foldVal * 0.125 * outerMask;
    const dir = new THREE.Vector3(x, y, z).normalize();
    x += dir.x * disp;
    y += dir.y * disp;
    z += dir.z * disp;

    pos.setXYZ(i, x, y, z);
  }

  geo.setAttribute("aFold", new THREE.BufferAttribute(folds, 1));
  geo.computeVertexNormals();
  return geo;
}

function createHolographicCerebellum() {
  const geo = new THREE.SphereGeometry(0.41, 84, 60);
  const pos = geo.attributes.position;
  const folds = new Float32Array(pos.count);
  const v = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    let x = v.x * 1.42;
    let y = v.y * 0.62;
    let z = v.z * 0.82;
    const vermis = Math.exp(-x * x * 16) * 0.06;
    y -= vermis;
    z += vermis * 0.4;

    const folia = 0.5 + 0.5 * Math.sin(v.y * 54);
    folds[i] = folia;
    pos.setXYZ(i, x, y + (folia - 0.5) * 0.022, z + (folia - 0.5) * 0.01);
  }
  geo.setAttribute("aFold", new THREE.BufferAttribute(folds, 1));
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
    this.camera.position.set(0.24, 0.2, 4.3);

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance"
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.24;
    this.scene.environment = getStudioEnvMap(this.renderer);

    const w = Math.max(240, canvas.clientWidth || 390);
    const h = Math.max(240, canvas.clientHeight || 680);
    const post = createCinematicComposer(this.renderer, this.scene, this.camera, w, h, 0.48);
    this.composer = post.composer;

    this.rootGroup = new THREE.Group();
    this.scene.add(this.rootGroup);

    this.rotY = -0.55;
    this.rotX = 0.1;
    this.velY = 0.0018;
    this.velX = 0;
    this.targetZoom = 4.35;
    this.zoom = 4.35;
    this.autoSpin = true;
    this.activeRegionId = "neuroscience";

    this.shaderMaterials = [];
    this._buildCortex();
    this._buildInternalStarburstNetwork();
    this._buildOutwardTendrils();
    this._buildBokehAtmosphere();
    this._bindInteractions();
    this.resize();

    this.clock = new THREE.Clock();
    this._animate();
  }

  _buildCortex() {
    const leftGeo = createHolographicHemisphere(-1);
    const rightGeo = createHolographicHemisphere(1);

    // Inner back-face pass gives deep translucent multi-layer glass depth
    const backMat = createFresnelTissueMaterial({
      rimColor: 0x1d8ef5,
      coreColor: 0x020918,
      accentColor: 0xe85d9e,
      rimPower: 3.1,
      opacity: 0.42,
      contourIntensity: 0.16,
      side: THREE.BackSide
    });
    // Crisp luminous outer Fresnel gyri glass shell
    const frontMat = createFresnelTissueMaterial({
      rimColor: 0x6ef4ff,
      coreColor: 0x04122b,
      accentColor: 0xff7aa8,
      rimPower: 2.15,
      opacity: 0.92,
      contourIntensity: 0.34,
      side: THREE.FrontSide
    });
    this.shaderMaterials.push(backMat, frontMat);

    this.rootGroup.add(new THREE.Mesh(leftGeo, backMat), new THREE.Mesh(rightGeo, backMat));
    this.rootGroup.add(new THREE.Mesh(leftGeo, frontMat), new THREE.Mesh(rightGeo, frontMat));

    // Cerebellum (translucent Fresnel glass with crisp folia lines)
    const cereGeo = createHolographicCerebellum();
    const cereMat = createFresnelTissueMaterial({
      rimColor: 0x68d8ff,
      coreColor: 0x061028,
      accentColor: 0xa78bfa,
      rimPower: 2.2,
      opacity: 0.9,
      contourIntensity: 0.45,
      side: THREE.FrontSide
    });
    this.shaderMaterials.push(cereMat);

    const cerebellum = new THREE.Mesh(cereGeo, cereMat);
    cerebellum.position.set(0, -0.55, -0.68);
    cerebellum.rotation.x = 0.22;
    this.rootGroup.add(cerebellum);

    // Brainstem (Pons + Tapered Medulla with Fresnel rim)
    const stemCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -0.1, -0.08),
      new THREE.Vector3(0, -0.46, -0.16),
      new THREE.Vector3(0, -0.82, -0.26),
      new THREE.Vector3(0, -1.32, -0.34)
    ]);
    const stemGeo = new THREE.TubeGeometry(stemCurve, 40, 0.12, 24, false);
    const sPos = stemGeo.attributes.position;
    const sFold = new Float32Array(sPos.count);
    for (let i = 0; i < sPos.count; i++) {
      const y = sPos.getY(i);
      const x = sPos.getX(i);
      const z = sPos.getZ(i);
      const pons = Math.exp(-Math.pow((y + 0.48) * 4.5, 2)) * 0.052;
      const taper = y < -0.75 ? THREE.MathUtils.clamp(1 - (-0.75 - y) * 0.72, 0.54, 1) : 1;
      sPos.setXYZ(i, x * taper, y, (z + pons * (z > -0.16 ? 1.2 : 0.2)) * taper);
      sFold[i] = 0.65 + 0.25 * Math.sin(y * 36);
    }
    stemGeo.setAttribute("aFold", new THREE.BufferAttribute(sFold, 1));
    stemGeo.computeVertexNormals();

    const stemMat = createFresnelTissueMaterial({
      rimColor: 0x56d8ff,
      coreColor: 0x051128,
      accentColor: 0xf4a261,
      rimPower: 2.1,
      opacity: 0.88,
      contourIntensity: 0.25
    });
    this.shaderMaterials.push(stemMat);
    this.rootGroup.add(new THREE.Mesh(stemGeo, stemMat));
  }

  _buildInternalStarburstNetwork() {
    const glowTex = getGlowTexture();

    // 32 Internal Synaptic Starburst Hubs (warm gold, rose-coral, electric cyan like image_6)
    const hubs = [];
    const palette = [0xffb454, 0xff6b9d, 0x56f0ff, 0xffe49e];
    for (let i = 0; i < 32; i++) {
      const u = Math.sin(i * 12.9898) * 43758.5453;
      const v = Math.sin(i * 78.233) * 19341.123;
      const r1 = u - Math.floor(u);
      const r2 = v - Math.floor(v);
      const theta = r1 * Math.PI * 2;
      const phi = Math.acos(2 * r2 - 1);
      const rad = 0.25 + ((i * 7) % 11) * 0.048;
      const pos = new THREE.Vector3(
        Math.sin(phi) * Math.cos(theta) * rad * 0.85,
        Math.sin(phi) * Math.sin(theta) * rad * 0.85 + 0.06,
        Math.cos(phi) * rad * 1.25
      );
      const col = palette[i % palette.length];

      const sp = new THREE.Sprite(new THREE.SpriteMaterial({
        map: glowTex,
        color: col,
        transparent: true,
        opacity: 0.92,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      }));
      const baseScale = 0.14 + (i % 4) * 0.05;
      sp.position.copy(pos);
      sp.scale.set(baseScale, baseScale, 1);
      this.rootGroup.add(sp);
      hubs.push({ pos, sp, baseScale, col, phase: i * 0.7 });
    }
    this.internalHubs = hubs;

    // Fine multi-color glowing synaptic filaments connecting internal hubs
    for (let i = 0; i < hubs.length; i++) {
      for (let j = i + 1; j < hubs.length; j++) {
        const d = hubs[i].pos.distanceTo(hubs[j].pos);
        if (d < 0.56) {
          const mid = hubs[i].pos.clone().add(hubs[j].pos).multiplyScalar(0.5);
          mid.y += 0.04;
          const curve = new THREE.CatmullRomCurve3([hubs[i].pos, mid, hubs[j].pos]);
          const line = new THREE.Line(
            new THREE.BufferGeometry().setFromPoints(curve.getPoints(16)),
            new THREE.LineBasicMaterial({
              color: hubs[i].col,
              transparent: true,
              opacity: 0.38,
              blending: THREE.AdditiveBlending,
              depthWrite: false
            })
          );
          this.rootGroup.add(line);
        }
      }
    }

    // 9 Region Pinpoints + Fractal Lightning Discharge Arcs
    this.regionMeshes = [];
    const dotGeo = new THREE.SphereGeometry(0.022, 12, 12);
    for (const pin of BRAIN_REGION_PINS) {
      const node = new THREE.Mesh(dotGeo, new THREE.MeshBasicMaterial({ color: pin.color }));
      node.position.set(...pin.pos);
      node.userData.regionId = pin.id;

      const halo = new THREE.Sprite(new THREE.SpriteMaterial({
        map: glowTex,
        color: pin.color,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      }));
      halo.scale.set(0.15, 0.15, 1);
      node.add(halo);
      node.userData.halo = halo;
      this.rootGroup.add(node);
      this.regionMeshes.push(node);
    }

    // Dynamic fractal electric lightning bolt firing across brain regions (image.png look!)
    this.lightningGeo = new THREE.BufferGeometry();
    const initPts = buildLightningPoints(
      new THREE.Vector3(...BRAIN_REGION_PINS[0].pos),
      new THREE.Vector3(...BRAIN_REGION_PINS[3].pos),
      20,
      0.065,
      1
    );
    this.lightningGeo.setFromPoints(initPts);
    this.lightningLine = new THREE.Line(
      this.lightningGeo,
      new THREE.LineBasicMaterial({
        color: 0xb8f8ff,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    this.rootGroup.add(this.lightningLine);
    this.lightningTimer = 0;
  }

  _buildOutwardTendrils() {
    // Organic neural filaments extending from brain & brainstem into space (image_2 & image_4)
    const glowTex = getGlowTexture();
    const origins = [
      [0.5, 0.45, 0.7], [-0.55, 0.35, 0.5], [0.6, -0.1, -0.3],
      [-0.45, 0.55, -0.4], [0.1, 0.78, 0.1], [0.05, -1.2, -0.3],
      [-0.12, -1.15, -0.25], [0.35, -0.5, 0.4], [-0.6, -0.25, -0.5]
    ];
    for (let i = 0; i < origins.length; i++) {
      const p0 = new THREE.Vector3(...origins[i]);
      const dir = p0.clone().normalize();
      if (p0.y < -0.9) dir.set((i % 2 ? 0.35 : -0.35), -0.9, 0.15).normalize();
      const p1 = p0.clone().addScaledVector(dir, 0.65);
      p1.x += Math.sin(i * 2.4) * 0.22;
      const p2 = p1.clone().addScaledVector(dir, 1.15);
      p2.y += Math.cos(i * 1.9) * 0.35;

      const curve = new THREE.CatmullRomCurve3([p0, p1, p2]);
      const tube = new THREE.Mesh(
        new THREE.TubeGeometry(curve, 24, 0.0085, 6, false),
        new THREE.MeshBasicMaterial({
          color: i % 3 === 0 ? 0xffb454 : 0x56d8ff,
          transparent: true,
          opacity: 0.42,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        })
      );
      this.rootGroup.add(tube);

      const tipGlow = new THREE.Sprite(new THREE.SpriteMaterial({
        map: glowTex,
        color: i % 3 === 0 ? 0xffb454 : 0x6ef4ff,
        transparent: true,
        opacity: 0.65,
        blending: THREE.AdditiveBlending
      }));
      tipGlow.position.copy(p1);
      tipGlow.scale.set(0.11, 0.11, 1);
      this.rootGroup.add(tipGlow);
    }
  }

  _buildBokehAtmosphere() {
    this.bokeh = createBokehField(170, 1.75, 5.8);
    this.scene.add(this.bokeh);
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
    this.camera.position.set(0.24, 0.2, 4.35);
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

    for (const mat of this.shaderMaterials) {
      mat.uniforms.uTime.value = t;
    }
    if (this.bokeh) {
      this.bokeh.material.uniforms.uTime.value = t;
      this.bokeh.rotation.y += dt * 0.014;
    }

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
      this.rootGroup.position.y = Math.sin(t * 0.9) * 0.024;

      this.zoom = THREE.MathUtils.lerp(this.zoom, this.targetZoom + (this.baseZOffset || 0), 0.1);
      this.camera.position.set(0.16, 0.18, this.zoom);
      this.camera.lookAt(0, 0, 0);
    }

    // Pulse internal synaptic starbursts
    if (this.internalHubs) {
      for (const h of this.internalHubs) {
        const s = h.baseScale * (0.85 + 0.35 * Math.sin(t * 2.4 + h.phase));
        h.sp.scale.set(s, s, 1);
      }
    }

    // Re-jitter fractal electric lightning bolt periodically
    this.lightningTimer += dt;
    if (this.lightningTimer > 0.11) {
      this.lightningTimer = 0;
      const idxA = Math.floor(t * 0.6) % BRAIN_REGION_PINS.length;
      const idxB = (idxA + 3) % BRAIN_REGION_PINS.length;
      const pts = buildLightningPoints(
        new THREE.Vector3(...BRAIN_REGION_PINS[idxA].pos),
        new THREE.Vector3(...BRAIN_REGION_PINS[idxB].pos),
        20,
        0.07,
        t * 17
      );
      this.lightningGeo.setFromPoints(pts);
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
      const s = (isActive ? 0.22 : 0.13) + Math.sin(t * 3.2 + i) * 0.025;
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
    this.composer.render();
  }

  dispose() {
    this.disposed = true;
    this._cleanupEvents?.();
    this.composer?.dispose?.();
    this.renderer.dispose();
  }
}
