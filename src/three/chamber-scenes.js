import * as THREE from "three";
import { getGlowTexture, getMandalaTexture } from "./neural-textures.js";
import { getStudioEnvMap, createCinematicComposer } from "./studio-env.js";
import {
  createFresnelTissueMaterial,
  createBokehField,
  buildLightningPoints,
  buildRecursiveBranchCurves
} from "./neural-shaders.js";

/**
 * MindVerse Cinematic Chamber3DViewport
 * Matches reference visual standard (translucent Fresnel glass-tissue,
 * multi-level recursive organic branching, fractal electric lightning,
 * depth bokeh fields, and custom GLSL shaders across all 9 chambers).
 */

function attachFoldAttr(geo, val = 0.72) {
  const count = geo.attributes.position.count;
  const arr = new Float32Array(count);
  arr.fill(val);
  geo.setAttribute("aFold", new THREE.BufferAttribute(arr, 1));
  return geo;
}

export class Chamber3DViewport {
  constructor(canvas) {
    this.canvas = canvas;
    this.disposed = false;
    this.paused = false;
    this.chamberId = "neuroscience";

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(40, 1, 0.1, 60);
    this.camera.position.set(0, 0.28, 3.85);

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance"
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.22;
    this.scene.environment = getStudioEnvMap(this.renderer);

    const w = Math.max(200, canvas.clientWidth || 390);
    const h = Math.max(180, canvas.clientHeight || 260);
    const post = createCinematicComposer(this.renderer, this.scene, this.camera, w, h, 0.44);
    this.composer = post.composer;

    this.stage = new THREE.Group();
    this.scene.add(this.stage);

    this.bokeh = createBokehField(90, 1.8, 5.2);
    this.scene.add(this.bokeh);

    this.rotY = 0.2;
    this.rotX = 0.14;
    this.velY = 0.0024;
    this.params = {
      firePulse: 0,
      myelin: 1.0,
      arousal: 0.28,
      subDive: 0.0,
      stillness: 0.55,
      koshaSpread: 0.45,
      collapseTimer: 0,
      prismAngle: 0,
      waveBand: "alpha",
      witnessRadius: 0.65
    };

    this.shaderMaterials = [];
    this._setupLights();
    this._bindTouch();
    this.resize();
    this.clock = new THREE.Clock();
    this._animate();
  }

  _setupLights() {
    this.scene.add(new THREE.HemisphereLight(0xa5d8ff, 0x091022, 0.65));
    const key = new THREE.DirectionalLight(0xe0f5ff, 2.4);
    key.position.set(3.5, 4.5, 4.0);
    this.scene.add(key);

    const rim = new THREE.DirectionalLight(0x6366f1, 1.6);
    rim.position.set(-4.0, 1.2, -3.5);
    this.scene.add(rim);

    const warm = new THREE.PointLight(0xffcb77, 1.8, 9);
    warm.position.set(1.2, 0.8, 2.0);
    this.scene.add(warm);
  }

  _bindTouch() {
    const el = this.canvas;
    let down = false;
    let lx = 0;
    let ly = 0;
    const onDown = (e) => {
      down = true;
      lx = e.clientX;
      ly = e.clientY;
      el.setPointerCapture?.(e.pointerId);
    };
    const onMove = (e) => {
      if (!down) return;
      const dx = e.clientX - lx;
      const dy = e.clientY - ly;
      lx = e.clientX;
      ly = e.clientY;
      this.velY = dx * 0.009;
      this.rotY += this.velY;
      this.rotX = THREE.MathUtils.clamp(this.rotX + dy * 0.007, -0.95, 0.95);
    };
    const onUp = () => { down = false; };
    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);
    this._cleanupEvents = () => {
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
    };
  }

  setChamber(id) {
    this.chamberId = id;
    while (this.stage.children.length > 0) {
      this.stage.remove(this.stage.children[0]);
    }
    this.shaderMaterials = [];
    this.rotY = 0.2;
    this.rotX = 0.14;
    this.camera.position.set(0, 0.28, 3.85);
    this.camera.lookAt(0, 0, 0);
    this.updater = null;

    const builders = {
      neuroscience: () => this._buildHeroNeuron(),
      psychology: () => this._buildLimbicHologram(),
      subconscious: () => this._buildSubcorticalDepth(),
      mann: () => this._buildAntahkaranaAstrolabe(),
      upanishads: () => this._buildPanchaKosha(),
      quantum: () => this._buildQuantum(),
      philosophy: () => this._buildOpticalPrism(),
      brainwaves: () => this._buildEEGObs(),
      chetna: () => this._buildChetnaBindu()
    };
    (builders[id] || builders.neuroscience)();
  }

  setParam(key, value) {
    this.params[key] = value;
  }

  triggerAction(action) {
    if (action === "fire-ap") this.params.firePulse = 0.001;
    else if (action === "collapse-wave") this.params.collapseTimer = 2.6;
    else if (action === "toggle-dive") this.params.subDive = this.params.subDive > 0.5 ? 0 : 1;
  }

  /* 1. NEUROSCIENCE: Translucent Glass Soma + 4-Level Recursive Dendritic Tree + Myelin + Fractal Lightning */
  _buildHeroNeuron() {
    const g = new THREE.Group();
    g.position.y = -0.12;
    const glow = getGlowTexture();

    const glassTissueMat = createFresnelTissueMaterial({
      rimColor: 0x7ef5ff,
      coreColor: 0x071a33,
      accentColor: 0xffb454,
      rimPower: 2.2,
      opacity: 0.9,
      contourIntensity: 0.0
    });
    this.shaderMaterials.push(glassTissueMat);

    // Organic stellate Soma gently tapered toward dendritic roots (not a big plain sphere!)
    const dendriteConfigs = [
      new THREE.Vector3(-0.75, 0.72, 0.15),
      new THREE.Vector3(0.75, 0.72, -0.15),
      new THREE.Vector3(-0.92, 0.2, -0.25),
      new THREE.Vector3(0.92, 0.2, 0.25),
      new THREE.Vector3(0.0, 0.86, 0.42)
    ];

    const somaGeo = new THREE.SphereGeometry(0.165, 44, 34);
    const sPos = somaGeo.attributes.position;
    const sVec = new THREE.Vector3();
    for (let i = 0; i < sPos.count; i++) {
      sVec.fromBufferAttribute(sPos, i);
      const dir = sVec.clone().normalize();
      let pull = 0;
      for (const d of dendriteConfigs) {
        const align = Math.max(0, dir.dot(d.clone().normalize()));
        pull += Math.pow(align, 6) * 0.075;
      }
      // Slight taper down toward axon hillock
      const hillock = Math.pow(Math.max(0, -dir.y), 5) * 0.08;
      sVec.multiplyScalar(1 + pull + hillock);
      sPos.setXYZ(i, sVec.x, sVec.y, sVec.z);
    }
    somaGeo.computeVertexNormals();
    attachFoldAttr(somaGeo, 0.82);

    const soma = new THREE.Mesh(somaGeo, glassTissueMat);
    soma.position.set(0, 0.42, 0);
    g.add(soma);

    // Translucent soft inner nucleus + subtle glow sprite (no flat opaque circle!)
    const nucleusMat = createFresnelTissueMaterial({
      rimColor: 0xbae6fd,
      coreColor: 0x164e63,
      accentColor: 0xfff0c2,
      rimPower: 1.6,
      opacity: 0.75,
      contourIntensity: 0.0
    });
    this.shaderMaterials.push(nucleusMat);
    const nucleus = new THREE.Mesh(attachFoldAttr(new THREE.SphereGeometry(0.068, 24, 18), 0.9), nucleusMat);
    soma.add(nucleus);
    const nucGlow = new THREE.Sprite(new THREE.SpriteMaterial({
      map: glow,
      color: 0xe0f7ff,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending
    }));
    nucGlow.scale.set(0.18, 0.18, 1);
    soma.add(nucGlow);

    // 5 Primary 3-level Recursive Dendritic Trees radiating smoothly
    for (let i = 0; i < dendriteConfigs.length; i++) {
      const dir = dendriteConfigs[i].clone().normalize();
      const origin = new THREE.Vector3(0, 0.42, 0).addScaledVector(dir, 0.15);
      const branches = buildRecursiveBranchCurves(origin, dir, 0.28, 3, 0.62, i * 3.1 + 1.4);
      for (const b of branches) {
        const radius = b.depth === 3 ? 0.015 : b.depth === 2 ? 0.0095 : 0.005;
        const tube = attachFoldAttr(new THREE.TubeGeometry(b.curve, 14, radius, 7, false), 0.82);
        g.add(new THREE.Mesh(tube, glassTissueMat));
      }
    }

    // Curved Descending Axon toward Terminal Boutons
    const axonCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.25, 0),
      new THREE.Vector3(0.025, -0.08, 0.05),
      new THREE.Vector3(-0.02, -0.45, -0.03),
      new THREE.Vector3(0, -0.76, 0)
    ]);
    g.add(new THREE.Mesh(attachFoldAttr(new THREE.TubeGeometry(axonCurve, 44, 0.017, 12, false), 0.86), glassTissueMat));

    // 4 Translucent Smooth Glass Myelin Sheath Segments (no contour stripes)
    const myelinMat = createFresnelTissueMaterial({
      rimColor: 0x99f6ff,
      coreColor: 0x0b2545,
      accentColor: 0xffe082,
      rimPower: 1.9,
      opacity: 0.9,
      contourIntensity: 0.0
    });
    this.shaderMaterials.push(myelinMat);

    const myelinMeshes = [];
    for (const tVal of [0.16, 0.38, 0.60, 0.82]) {
      const pt = axonCurve.getPoint(tVal);
      const tan = axonCurve.getTangent(tVal);
      const cuff = new THREE.Mesh(
        attachFoldAttr(new THREE.CapsuleGeometry(0.044, 0.145, 12, 20), 0.88),
        myelinMat
      );
      cuff.position.copy(pt);
      cuff.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tan);
      g.add(cuff);
      myelinMeshes.push(cuff);
    }

    // Recursive Terminal Arborization with Synaptic Bulbs at bottom
    const termRoot = new THREE.Vector3(0, -0.76, 0);
    const termDirs = [
      new THREE.Vector3(-0.55, -0.75, 0.2),
      new THREE.Vector3(0.55, -0.75, -0.2),
      new THREE.Vector3(0.0, -0.85, 0.45),
      new THREE.Vector3(0.0, -0.85, -0.45)
    ];
    for (let i = 0; i < termDirs.length; i++) {
      const branches = buildRecursiveBranchCurves(termRoot, termDirs[i].normalize(), 0.21, 2, 0.55, i * 2.7 + 5);
      for (const b of branches) {
        const radius = b.depth === 2 ? 0.011 : 0.006;
        g.add(new THREE.Mesh(attachFoldAttr(new THREE.TubeGeometry(b.curve, 12, radius, 7, false), 0.82), glassTissueMat));
        if (b.depth === 1) {
          const endPt = b.curve.getPoint(1);
          const bulb = new THREE.Mesh(attachFoldAttr(new THREE.SphereGeometry(0.02, 12, 10), 0.9), glassTissueMat);
          bulb.position.copy(endPt);
          g.add(bulb);
        }
      }
    }

    // Warm Golden Synaptic Ignition Flare + Fractal Lightning Bolt
    const ignition = new THREE.Sprite(new THREE.SpriteMaterial({
      map: glow,
      color: 0xffd166,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending
    }));
    ignition.position.set(0, -0.74, 0);
    ignition.scale.set(0.32, 0.32, 1);
    g.add(ignition);

    const boltGeo = new THREE.BufferGeometry();
    boltGeo.setFromPoints(buildLightningPoints(new THREE.Vector3(0, 0.38, 0), new THREE.Vector3(0, -0.76, 0), 22, 0.055, 1));
    const boltLine = new THREE.Line(
      boltGeo,
      new THREE.LineBasicMaterial({ color: 0xb8f8ff, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending })
    );
    g.add(boltLine);

    // 2 Subtle Out-of-Focus Background Starburst Neurons (soft radial glow + fine filaments, no dark circle ring)
    for (const [bx, by, bz] of [[-1.35, 0.2, -1.5], [1.45, -0.35, -1.6]]) {
      const bgGlow = new THREE.Sprite(new THREE.SpriteMaterial({
        map: glow,
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.28,
        blending: THREE.AdditiveBlending
      }));
      bgGlow.position.set(bx, by, bz);
      bgGlow.scale.set(0.65, 0.65, 1);
      g.add(bgGlow);
    }

    this.stage.add(g);

    let boltTimer = 0;
    this.updater = (t, dt) => {
      const speed = 0.4 + this.params.myelin * 0.6;
      if (this.params.firePulse > 0) {
        this.params.firePulse += dt * speed * 1.4;
        if (this.params.firePulse > 1) this.params.firePulse = 0;
      }
      const apT = this.params.firePulse > 0 ? this.params.firePulse : (t * speed * 0.38) % 1;
      const pt = axonCurve.getPoint(apT);
      ignition.position.copy(pt);
      const s = (this.params.firePulse > 0 ? 0.46 : 0.28) + Math.sin(t * 10) * 0.04;
      ignition.scale.set(s, s, 1);

      boltTimer += dt;
      if (boltTimer > 0.09) {
        boltTimer = 0;
        const pTop = axonCurve.getPoint(Math.max(0, apT - 0.16));
        const pBot = axonCurve.getPoint(Math.min(1, apT + 0.16));
        boltGeo.setFromPoints(buildLightningPoints(pTop, pBot, 16, this.params.firePulse > 0 ? 0.09 : 0.045, t * 21));
      }

      for (const cuff of myelinMeshes) {
        cuff.scale.set(0.7 + this.params.myelin * 0.35, 1, 0.7 + this.params.myelin * 0.35);
      }
    };
  }

  /* 2. PSYCHOLOGY: Translucent Fresnel Glass Limbic Circuit & Papez Lightning */
  _buildLimbicHologram() {
    const g = new THREE.Group();
    const glow = getGlowTexture();

    const limbicMat = createFresnelTissueMaterial({
      rimColor: 0x67e8f9,
      coreColor: 0x05142b,
      accentColor: 0xff8f5a,
      rimPower: 2.1,
      opacity: 0.9,
      contourIntensity: 0.28
    });
    const amygMat = createFresnelTissueMaterial({
      rimColor: 0xff9f5a,
      coreColor: 0x2a0c05,
      accentColor: 0xffd166,
      rimPower: 1.85,
      opacity: 0.95,
      contourIntensity: 0.2
    });
    this.shaderMaterials.push(limbicMat, amygMat);

    for (const s of [-1, 1]) {
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(s * 0.14, 0.34, 0.25),
        new THREE.Vector3(s * 0.34, 0.56, -0.24),
        new THREE.Vector3(s * 0.72, 0.14, -0.18),
        new THREE.Vector3(s * 0.68, -0.28, 0.36),
        new THREE.Vector3(s * 0.42, -0.34, 0.74)
      ]);
      g.add(new THREE.Mesh(attachFoldAttr(new THREE.TubeGeometry(curve, 52, 0.095, 22, false), 0.78), limbicMat));

      const amyg = new THREE.Mesh(attachFoldAttr(new THREE.SphereGeometry(0.155, 28, 24), 0.85), amygMat);
      amyg.scale.set(0.88, 1.0, 1.18);
      amyg.position.set(s * 0.4, -0.33, 0.82);
      g.add(amyg);

      const coreSpark = new THREE.Sprite(new THREE.SpriteMaterial({
        map: glow,
        color: 0xff8f5a,
        transparent: true,
        opacity: 0.9,
        blending: THREE.AdditiveBlending
      }));
      coreSpark.scale.set(0.28, 0.28, 1);
      amyg.add(coreSpark);
    }

    // Fine Papez neural circuit fiber
    const papez = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.42, -0.32, 0.72),
      new THREE.Vector3(0.7, 0.14, -0.16),
      new THREE.Vector3(0.2, 0.52, -0.2),
      new THREE.Vector3(0, 0.15, 0.35),
      new THREE.Vector3(0, 0.68, 0.28),
      new THREE.Vector3(0, 0.42, -0.62),
      new THREE.Vector3(0.42, -0.32, 0.72)
    ], true);
    g.add(new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(papez.getPoints(100)),
      new THREE.LineBasicMaterial({ color: 0x56f0ff, transparent: true, opacity: 0.48, blending: THREE.AdditiveBlending })
    ));

    const boltGeo = new THREE.BufferGeometry();
    boltGeo.setFromPoints(buildLightningPoints(new THREE.Vector3(-0.4, -0.33, 0.82), new THREE.Vector3(0.4, -0.33, 0.82), 18, 0.05, 1));
    g.add(new THREE.Line(boltGeo, new THREE.LineBasicMaterial({ color: 0xffc857, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending })));

    this.stage.add(g);

    let bTimer = 0;
    this.updater = (t, dt) => {
      const ar = this.params.arousal;
      bTimer += dt;
      if (bTimer > 0.12) {
        bTimer = 0;
        const p1 = papez.getPoint((t * (0.2 + ar * 0.4)) % 1);
        const p2 = papez.getPoint((t * (0.2 + ar * 0.4) + 0.18) % 1);
        boltGeo.setFromPoints(buildLightningPoints(p1, p2, 16, 0.04 + ar * 0.06, t * 19));
      }
    };
  }

  /* 3. SUBCONSCIOUS: Fresnel Cortical Crown + Deep Recursive Neural Root Labyrinth (image_4 style) */
  _buildSubcorticalDepth() {
    const g = new THREE.Group();
    const glow = getGlowTexture();

    const crownMat = createFresnelTissueMaterial({
      rimColor: 0x7ef5ff,
      coreColor: 0x05142b,
      accentColor: 0x818cf8,
      rimPower: 2.1,
      opacity: 0.9,
      contourIntensity: 0.35
    });
    this.shaderMaterials.push(crownMat);

    // Top 5%: Conscious Cortical Crown Dome
    const domeGeo = attachFoldAttr(new THREE.SphereGeometry(0.95, 64, 32, 0, Math.PI * 2, 0, Math.PI * 0.38), 0.82);
    const dome = new THREE.Mesh(domeGeo, crownMat);
    dome.position.y = 0.06;
    g.add(dome);

    // Horizontal ripple consciousness boundary
    const boundaryUniforms = { uTime: { value: 0 } };
    const boundaryMat = new THREE.ShaderMaterial({
      uniforms: boundaryUniforms,
      transparent: true,
      side: THREE.DoubleSide,
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
      fragmentShader: `
        varying vec2 vUv; uniform float uTime;
        void main() {
          float r = length(vUv - 0.5) * 2.0;
          if (r > 1.0) discard;
          float ring = smoothstep(0.025, 0.0, abs(fract(r * 4.5 - uTime * 0.22) - 0.5));
          vec3 col = mix(vec3(0.04, 0.18, 0.4), vec3(0.35, 0.92, 1.0), ring * 0.75);
          gl_FragColor = vec4(col, (1.0 - r * r) * (0.22 + ring * 0.35));
        }
      `
    });
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 2.8), boundaryMat);
    plane.rotation.x = -Math.PI / 2;
    plane.position.y = 0.42;
    g.add(plane);

    // Deep 95% Recursive Subconscious Root Filaments descending downward
    const rootMat = createFresnelTissueMaterial({
      rimColor: 0x818cf8,
      coreColor: 0x090826,
      accentColor: 0xffb454,
      rimPower: 2.0,
      opacity: 0.88,
      contourIntensity: 0.12
    });
    this.shaderMaterials.push(rootMat);

    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const origin = new THREE.Vector3(Math.cos(a) * 0.36, 0.38, Math.sin(a) * 0.36);
      const dir = new THREE.Vector3(Math.cos(a) * 0.22, -0.92, Math.sin(a) * 0.22).normalize();
      const branches = buildRecursiveBranchCurves(origin, dir, 0.55, 3, 0.42, i * 2.3 + 4);
      for (const b of branches) {
        const rad = b.depth === 3 ? 0.022 : b.depth === 2 ? 0.013 : 0.007;
        g.add(new THREE.Mesh(attachFoldAttr(new THREE.TubeGeometry(b.curve, 16, rad, 8, false), 0.75), rootMat));
      }
    }

    const core = new THREE.Sprite(new THREE.SpriteMaterial({
      map: glow,
      color: 0xffb454,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending
    }));
    core.position.set(0, -0.35, 0);
    core.scale.set(0.45, 0.45, 1);
    g.add(core);

    this.stage.add(g);

    this.updater = (t) => {
      boundaryUniforms.uTime.value = t;
      const dive = this.params.subDive;
      const targetY = THREE.MathUtils.lerp(0.65, -0.52, dive);
      this.camera.position.y = THREE.MathUtils.lerp(this.camera.position.y, targetY, 0.08);
      this.camera.lookAt(0, THREE.MathUtils.lerp(0.05, -0.3, dive), 0);
    };
  }

  /* 4. MANN: Obsidian-Titanium & 24k Gold Astrolabe + Optical Buddhi Crystal */
  _buildAntahkaranaAstrolabe() {
    const g = new THREE.Group();
    const glow = getGlowTexture();

    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xf6c453,
      metalness: 0.94,
      roughness: 0.16,
      envMapIntensity: 2.0
    });
    const titaniumMat = new THREE.MeshStandardMaterial({
      color: 0x162033,
      metalness: 0.88,
      roughness: 0.22,
      envMapIntensity: 1.7
    });

    const manasGroup = new THREE.Group();
    manasGroup.add(new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.024, 20, 96), titaniumMat));
    manasGroup.add(new THREE.Mesh(new THREE.TorusGeometry(1.11, 0.008, 12, 96), goldMat));
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      const tick = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.055, 0.012), goldMat);
      tick.position.set(Math.cos(a) * 1.15, Math.sin(a) * 1.15, 0);
      tick.rotation.z = a + Math.PI / 2;
      manasGroup.add(tick);
    }

    const ahanRing = new THREE.Mesh(new THREE.TorusGeometry(0.84, 0.02, 20, 84), goldMat);
    const buddhiLens = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.45, 0),
      new THREE.MeshPhysicalMaterial({
        color: 0xe0f2fe,
        roughness: 0.03,
        transmission: 0.94,
        thickness: 1.2,
        ior: 1.77,
        clearcoat: 1.0,
        envMapIntensity: 2.3
      })
    );

    const chittaStar = new THREE.Sprite(new THREE.SpriteMaterial({
      map: glow,
      color: 0xffdf80,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending
    }));
    chittaStar.scale.set(0.45, 0.45, 1);

    g.add(manasGroup, ahanRing, buddhiLens, chittaStar);
    this.stage.add(g);

    this.updater = (t) => {
      const turb = 1 - this.params.stillness;
      const spd = 0.16 + turb * 1.5;
      manasGroup.rotation.x = t * spd * 0.6;
      manasGroup.rotation.y = t * spd * 0.35;
      ahanRing.rotation.y = -t * spd * 0.55;
      ahanRing.rotation.z = Math.sin(t * spd) * (0.2 + turb * 0.65);
      buddhiLens.rotation.y = t * 0.35;
    };
  }

  /* 5. UPANISHADS: Pancha Kosha Fresnel Translucent Shells + Mandala */
  _buildPanchaKosha() {
    const g = new THREE.Group();
    const glow = getGlowTexture();
    const colors = [0xfff0c2, 0xc4b5fd, 0x67e8f9, 0x6ee7b7, 0xfdba74];
    const shells = [];

    for (let i = 0; i < 5; i++) {
      const r = 0.25 + i * 0.2;
      const mat = createFresnelTissueMaterial({
        rimColor: colors[i],
        coreColor: 0x040d1e,
        accentColor: 0xffd166,
        rimPower: 2.3,
        opacity: 0.55 - i * 0.05,
        contourIntensity: 0.22
      });
      this.shaderMaterials.push(mat);
      const mesh = new THREE.Mesh(attachFoldAttr(new THREE.SphereGeometry(r, 64, 48), 0.8), mat);
      g.add(mesh);
      shells.push({ mesh, idx: i });
    }

    const atmanStar = new THREE.Sprite(new THREE.SpriteMaterial({
      map: glow,
      color: 0xfff5cc,
      transparent: true,
      opacity: 0.96,
      blending: THREE.AdditiveBlending
    }));
    atmanStar.scale.set(0.42, 0.42, 1);
    g.add(atmanStar);

    const mandala = new THREE.Mesh(
      new THREE.PlaneGeometry(2.8, 2.8),
      new THREE.MeshBasicMaterial({
        map: getMandalaTexture(),
        transparent: true,
        opacity: 0.62,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    mandala.rotation.x = -Math.PI / 2;
    mandala.position.y = -1.05;
    g.add(mandala);

    this.stage.add(g);

    this.updater = (t) => {
      const spread = this.params.koshaSpread;
      for (const s of shells) {
        s.mesh.position.y = (s.idx - 2) * spread * 0.24;
        s.mesh.rotation.y = t * (0.18 + (4 - s.idx) * 0.06);
      }
      mandala.rotation.z = t * 0.08;
    };
  }

  /* 6. QUANTUM: GLSL Wavefunction Interference + Fresnel Cryo-EM Microtubule */
  _buildQuantum() {
    const g = new THREE.Group();

    const waveUniforms = {
      uTime: { value: 0 },
      uCollapse: { value: 0 }
    };

    const waveMat = new THREE.ShaderMaterial({
      uniforms: waveUniforms,
      transparent: true,
      side: THREE.DoubleSide,
      vertexShader: `
        uniform float uTime;
        uniform float uCollapse;
        varying float vAmp;
        varying vec2 vPos;
        void main() {
          vec3 p = position;
          vPos = p.xz;
          float d1 = length(p.xz - vec2(-0.36, -0.55));
          float d2 = length(p.xz - vec2(0.36, -0.55));
          float wave = (sin(d1 * 14.0 - uTime * 4.5) / (1.0 + d1 * 1.4)
                      + sin(d2 * 14.0 - uTime * 4.5) / (1.0 + d2 * 1.4)) * 0.16;
          float spike = exp(-dot(p.xz, p.xz) * 7.5) * 0.65;
          p.y += mix(wave, spike, uCollapse);
          vAmp = p.y;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }
      `,
      fragmentShader: `
        varying float vAmp;
        varying vec2 vPos;
        uniform float uCollapse;
        void main() {
          float r = length(vPos);
          float fade = smoothstep(1.55, 0.88, r);
          float contour = smoothstep(0.024, 0.0, abs(fract(vAmp * 12.0) - 0.5));
          vec3 base = mix(vec3(0.06, 0.08, 0.24), vec3(0.24, 0.88, 1.0), clamp(vAmp * 2.8 + 0.5, 0.0, 1.0));
          vec3 gold = vec3(1.0, 0.84, 0.42);
          vec3 col = mix(base, gold, uCollapse * clamp(vAmp * 2.0, 0.0, 1.0)) + vec3(0.28) * contour;
          gl_FragColor = vec4(col, fade * 0.9);
        }
      `
    });
    const wavePlane = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 3.0, 110, 110), waveMat);
    wavePlane.rotation.x = -Math.PI / 2;
    wavePlane.position.y = -0.64;
    g.add(wavePlane);

    // 13-Protofilament α/β-Tubulin Microtubule positioned cleanly below top HUD
    const dimerGeo = new THREE.SphereGeometry(0.032, 12, 10);
    const totalDimers = 13 * 10;
    const mtInst = new THREE.InstancedMesh(
      dimerGeo,
      new THREE.MeshPhysicalMaterial({
        color: 0xa78bfa,
        roughness: 0.18,
        metalness: 0.2,
        clearcoat: 1.0,
        envMapIntensity: 1.8
      }),
      totalDimers
    );
    const dummy = new THREE.Object3D();
    let idx = 0;
    for (let ring = 0; ring < 10; ring++) {
      for (let proto = 0; proto < 13; proto++) {
        const angle = (proto / 13) * Math.PI * 2 + ring * 0.12;
        const y = -0.3 + ring * 0.068;
        dummy.position.set(Math.cos(angle) * 0.24, y, Math.sin(angle) * 0.24);
        dummy.updateMatrix();
        mtInst.setMatrixAt(idx++, dummy.matrix);
      }
    }
    g.add(mtInst);

    this.stage.add(g);

    this.updater = (t, dt) => {
      waveUniforms.uTime.value = t;
      if (this.params.collapseTimer > 0) {
        this.params.collapseTimer = Math.max(0, this.params.collapseTimer - dt);
      }
      const targetC = this.params.collapseTimer > 0.2 ? 1.0 : 0.0;
      waveUniforms.uCollapse.value = THREE.MathUtils.lerp(waveUniforms.uCollapse.value, targetC, 0.12);
      mtInst.rotation.y = t * 0.22;
    };
  }

  /* 7. PHILOSOPHY: Optical Flint-Glass Prism + Chrome Möbius Loop */
  _buildOpticalPrism() {
    const g = new THREE.Group();

    const prism = new THREE.Mesh(
      new THREE.CylinderGeometry(0.62, 0.62, 1.05, 3),
      new THREE.MeshPhysicalMaterial({
        color: 0xf0f9ff,
        roughness: 0.02,
        transmission: 0.96,
        thickness: 1.4,
        ior: 1.58,
        clearcoat: 1.0,
        envMapIntensity: 2.3
      })
    );
    g.add(prism);

    const spectrum = [0x38f2ff, 0x818cf8, 0x34d399, 0xffc857];
    for (let i = 0; i < 4; i++) {
      const a = (i - 1.5) * 0.14;
      const sheet = new THREE.Mesh(
        new THREE.PlaneGeometry(1.35, 0.09),
        new THREE.MeshBasicMaterial({
          color: spectrum[i],
          transparent: true,
          opacity: 0.48,
          side: THREE.DoubleSide,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        })
      );
      sheet.position.set(0.92, a * 1.15, 0);
      sheet.rotation.z = a;
      g.add(sheet);
    }

    const mobius = new THREE.Mesh(
      new THREE.TorusKnotGeometry(1.02, 0.028, 140, 20, 2, 3),
      new THREE.MeshStandardMaterial({
        color: 0xe2e8f0,
        metalness: 0.96,
        roughness: 0.08,
        envMapIntensity: 2.1
      })
    );
    g.add(mobius);

    this.stage.add(g);

    this.updater = (t) => {
      prism.rotation.y = t * 0.25 + this.params.prismAngle;
      mobius.rotation.x = t * 0.14;
      mobius.rotation.y = -t * 0.2;
    };
  }

  /* 8. BRAINWAVES: 5-Channel 3D EEG Oscilloscope Ribbons over Reflective Obsidian Floor */
  _buildEEGObs() {
    const g = new THREE.Group();
    const bandConfigs = {
      delta: { freq: 1.5, amp: 0.24, speed: 1.6, color: 0x6366f1 },
      theta: { freq: 3.0, amp: 0.2, speed: 2.6, color: 0xa78bfa },
      alpha: { freq: 5.0, amp: 0.16, speed: 3.8, color: 0x38f2ff },
      beta: { freq: 9.0, amp: 0.11, speed: 6.2, color: 0xffb454 },
      gamma: { freq: 15.0, amp: 0.08, speed: 9.0, color: 0x34d399 },
      samadhi: { freq: 0.4, amp: 0.012, speed: 0.7, color: 0xfff3c4 }
    };

    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(3.4, 2.2),
      new THREE.MeshPhysicalMaterial({
        color: 0x050a18,
        roughness: 0.1,
        metalness: 0.75,
        clearcoat: 1.0,
        envMapIntensity: 1.5
      })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.58;
    g.add(floor);

    const traces = [];
    const segs = 96;
    for (let ch = 0; ch < 5; ch++) {
      const zOff = (ch - 2) * 0.34;
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(segs * 3), 3));
      const line = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: 0x38f2ff, transparent: true, opacity: 0.94 }));
      g.add(line);

      const ribGeo = new THREE.PlaneGeometry(2.8, 0.25, segs - 1, 1);
      const rib = new THREE.Mesh(
        ribGeo,
        new THREE.MeshBasicMaterial({
          color: 0x38f2ff,
          transparent: true,
          opacity: 0.16,
          side: THREE.DoubleSide,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        })
      );
      rib.position.z = zOff;
      g.add(rib);

      traces.push({ line, rib, zOff, phase: ch * 0.85 });
    }

    this.stage.add(g);

    this.updater = (t) => {
      const cfg = bandConfigs[this.params.waveBand] || bandConfigs.alpha;
      for (const tr of traces) {
        tr.line.material.color.setHex(cfg.color);
        tr.rib.material.color.setHex(cfg.color);
        const lPos = tr.line.geometry.attributes.position;
        const rPos = tr.rib.geometry.attributes.position;
        for (let i = 0; i < segs; i++) {
          const u = i / (segs - 1);
          const x = (u - 0.5) * 2.8;
          const env = Math.sin(u * Math.PI);
          const y =
            (Math.sin(x * cfg.freq - t * cfg.speed + tr.phase) * 0.65 +
              Math.sin(x * cfg.freq * 1.9 + t * cfg.speed * 0.6) * 0.35) *
            cfg.amp *
            env;
          lPos.setXYZ(i, x, y, tr.zOff);
          rPos.setXYZ(i, x, y, 0);
          rPos.setXYZ(i + segs, x, -0.52, 0);
        }
        lPos.needsUpdate = true;
        rPos.needsUpdate = true;
      }
    };
  }

  /* 9. CHETNA: Luminous Bindu Singularity + 3,600-Particle Standing-Wave Coherence Field */
  _buildChetnaBindu() {
    const g = new THREE.Group();
    const glow = getGlowTexture();

    const bindu = new THREE.Mesh(
      new THREE.SphereGeometry(0.11, 32, 24),
      new THREE.MeshBasicMaterial({ color: 0xfffbeb })
    );
    g.add(bindu);

    const halo = new THREE.Sprite(new THREE.SpriteMaterial({
      map: glow,
      color: 0xffe49e,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending
    }));
    halo.scale.set(0.95, 0.95, 1);
    bindu.add(halo);

    const count = 3600;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const c1 = new THREE.Color(0x38f2ff);
    const c2 = new THREE.Color(0xffd166);
    for (let i = 0; i < count; i++) {
      const frac = i / count;
      const a = frac * Math.PI * 2 * 34;
      const r = 0.22 + Math.sqrt(frac) * 1.35;
      positions[i * 3] = Math.cos(a) * r;
      positions[i * 3 + 1] = Math.cos(r * 10) * 0.08 * (1 - frac * 0.5);
      positions[i * 3 + 2] = Math.sin(a) * r;
      const c = c2.clone().lerp(c1, frac);
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    pGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const field = new THREE.Points(
      pGeo,
      new THREE.PointsMaterial({
        size: 0.02,
        map: glow,
        vertexColors: true,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    g.add(field);

    this.stage.add(g);

    this.updater = (t) => {
      const rad = 0.65 + this.params.witnessRadius * 0.65;
      field.rotation.y = t * 0.1;
      field.scale.setScalar(rad);
      bindu.scale.setScalar(1 + Math.sin(t * 2.2) * 0.06);
    };
  }

  setPaused(paused) {
    this.paused = paused;
    if (!paused) this.clock.getDelta();
  }

  resize() {
    const parent = this.canvas.parentElement;
    if (!parent) return;
    const w = Math.max(180, parent.clientWidth);
    const h = Math.max(160, parent.clientHeight);
    this.camera.aspect = w / h;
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

    this.velY = THREE.MathUtils.lerp(this.velY, 0.0022, 0.03);
    this.rotY += this.velY;
    this.stage.rotation.y = this.rotY;
    this.stage.rotation.x = this.rotX;

    this.updater?.(t, dt);
    this.composer.render();
  }

  dispose() {
    this.disposed = true;
    this._cleanupEvents?.();
    this.composer?.dispose?.();
    this.renderer.dispose();
  }
}
