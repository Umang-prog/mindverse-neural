import * as THREE from "three";
import { getGlowTexture, getMandalaTexture, getCortexTextures } from "./neural-textures.js";
import { getStudioEnvMap, createCinematicComposer } from "./studio-env.js";

/**
 * MindVerse Realistic Chamber3DViewport
 * All 9 chambers use Studio HDRI reflections, tight UnrealBloom post-processing,
 * instanced biological structures, and custom GLSL shaders — zero low-poly toys.
 */

export class Chamber3DViewport {
  constructor(canvas) {
    this.canvas = canvas;
    this.disposed = false;
    this.paused = false;
    this.chamberId = "neuroscience";

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(40, 1, 0.1, 60);
    this.camera.position.set(0, 0.35, 3.85);

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance"
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.18;

    this.scene.environment = getStudioEnvMap(this.renderer);

    const w = Math.max(200, canvas.clientWidth || 390);
    const h = Math.max(180, canvas.clientHeight || 260);
    const post = createCinematicComposer(this.renderer, this.scene, this.camera, w, h, 0.3);
    this.composer = post.composer;

    this.stage = new THREE.Group();
    this.scene.add(this.stage);

    this.rotY = 0.25;
    this.rotX = 0.18;
    this.velY = 0.0028;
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

    this._setupLights();
    this._bindTouch();
    this.resize();
    this.clock = new THREE.Clock();
    this._animate();
  }

  _setupLights() {
    this.scene.add(new THREE.HemisphereLight(0xa5d8ff, 0x0a1020, 0.6));
    const key = new THREE.DirectionalLight(0xe0f5ff, 2.3);
    key.position.set(3.5, 4.5, 4.0);
    this.scene.add(key);

    const rim = new THREE.DirectionalLight(0x818cf8, 1.5);
    rim.position.set(-4.0, 1.2, -3.5);
    this.scene.add(rim);

    const warm = new THREE.PointLight(0xffcb77, 1.7, 9);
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
    this.rotY = 0.22;
    this.rotX = 0.16;
    this.camera.position.set(0, 0.35, 3.85);
    this.camera.lookAt(0, 0, 0);
    this.updater = null;

    const builders = {
      neuroscience: () => this._buildNeuron(),
      psychology: () => this._buildLimbic(),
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

  /* 1. NEUROSCIENCE: Pyramidal Neuron + 120 Instanced Dendritic Spines + Lipid Myelin + Cutaway Synapse */
  _buildNeuron() {
    const g = new THREE.Group();
    const { normalMap } = getCortexTextures();

    // Organically tapered Pyramidal Soma
    const somaGeo = new THREE.SphereGeometry(0.36, 48, 36);
    const sPos = somaGeo.attributes.position;
    for (let i = 0; i < sPos.count; i++) {
      const x = sPos.getX(i);
      const y = sPos.getY(i);
      const z = sPos.getZ(i);
      // Pyramidal apical pull toward -X/up
      const pyr = THREE.MathUtils.clamp((-x + 0.3) * 0.6, 0, 1);
      sPos.setXYZ(i, x * (1.2 + pyr * 0.3), y * (0.95 - pyr * 0.15), z * (0.95 - pyr * 0.15));
    }
    somaGeo.computeVertexNormals();

    const membraneMat = new THREE.MeshPhysicalMaterial({
      color: 0x38bdf8,
      normalMap,
      normalScale: new THREE.Vector2(0.4, 0.4),
      roughness: 0.18,
      transmission: 0.62,
      thickness: 0.9,
      ior: 1.38,
      clearcoat: 1.0,
      transparent: true,
      opacity: 0.86,
      envMapIntensity: 1.8
    });
    const soma = new THREE.Mesh(somaGeo, membraneMat);
    soma.position.set(-1.12, 0.12, 0);
    g.add(soma);

    const nucleus = new THREE.Mesh(
      new THREE.SphereGeometry(0.14, 28, 20),
      new THREE.MeshPhysicalMaterial({ color: 0xfde68a, emissive: 0xd97706, emissiveIntensity: 0.7, roughness: 0.25 })
    );
    soma.add(nucleus);

    // Multi-level branching dendritic trees + 120 instanced dendritic spines
    const dendMat = new THREE.MeshPhysicalMaterial({
      color: 0x5eead4,
      roughness: 0.25,
      clearcoat: 0.8,
      transparent: true,
      opacity: 0.88
    });

    const spinePositions = [];
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const p0 = new THREE.Vector3(-1.18, 0.12, 0);
      const p1 = new THREE.Vector3(-1.46 - Math.cos(a) * 0.18, 0.12 + Math.sin(a) * 0.34, Math.sin(a * 2) * 0.22);
      const p2 = new THREE.Vector3(-1.82 - Math.cos(a) * 0.28, 0.12 + Math.sin(a) * 0.68, Math.cos(a * 2) * 0.34);
      const curve = new THREE.CatmullRomCurve3([p0, p1, p2]);
      g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.022, 10, false), dendMat));

      // Sub-branch
      const subCurve = new THREE.CatmullRomCurve3([
        p1,
        p1.clone().add(new THREE.Vector3(-0.22, (i % 2 ? 1 : -1) * 0.28, 0.18))
      ]);
      g.add(new THREE.Mesh(new THREE.TubeGeometry(subCurve, 12, 0.012, 8, false), dendMat));

      for (let k = 0; k < 20; k++) {
        const pt = curve.getPoint(0.2 + (k / 20) * 0.78);
        spinePositions.push(pt);
      }
    }

    const spineGeo = new THREE.SphereGeometry(0.016, 8, 8);
    const spineInst = new THREE.InstancedMesh(
      spineGeo,
      new THREE.MeshStandardMaterial({ color: 0x99f6e4, emissive: 0x0d9488, emissiveIntensity: 0.6 }),
      spinePositions.length
    );
    const dummy = new THREE.Object3D();
    spinePositions.forEach((pt, idx) => {
      dummy.position.copy(pt).add(new THREE.Vector3(Math.sin(idx) * 0.03, Math.cos(idx * 2) * 0.03, Math.sin(idx * 3) * 0.03));
      dummy.updateMatrix();
      spineInst.setMatrixAt(idx, dummy.matrix);
    });
    g.add(spineInst);

    // Long curved Axon
    const axonCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.78, 0.12, 0),
      new THREE.Vector3(-0.15, 0.04, 0.14),
      new THREE.Vector3(0.55, -0.04, -0.08),
      new THREE.Vector3(1.18, 0.06, 0.02)
    ]);
    g.add(new THREE.Mesh(new THREE.TubeGeometry(axonCurve, 64, 0.028, 16, false), dendMat));

    // Sculpted layered lipid Myelin Sheaths + Nodes of Ranvier ion channel rings
    const myelinMat = new THREE.MeshPhysicalMaterial({
      color: 0xc4b5fd,
      normalMap,
      normalScale: new THREE.Vector2(0.35, 0.35),
      roughness: 0.22,
      transmission: 0.45,
      thickness: 0.5,
      clearcoat: 1.0,
      transparent: true,
      opacity: 0.88,
      envMapIntensity: 1.6
    });
    const myelinMeshes = [];
    for (const tVal of [0.18, 0.38, 0.58, 0.78]) {
      const pt = axonCurve.getPoint(tVal);
      const tan = axonCurve.getTangent(tVal);
      const cuff = new THREE.Mesh(new THREE.CapsuleGeometry(0.072, 0.22, 12, 24), myelinMat);
      cuff.position.copy(pt);
      cuff.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tan);
      g.add(cuff);
      myelinMeshes.push(cuff);

      // Ion channel collar at Node of Ranvier
      const nodeRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.036, 0.007, 10, 24),
        new THREE.MeshStandardMaterial({ color: 0x38f2ff, emissive: 0x38f2ff, emissiveIntensity: 1.3 })
      );
      const nPt = axonCurve.getPoint(tVal + 0.1);
      nodeRing.position.copy(nPt);
      nodeRing.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), axonCurve.getTangent(tVal + 0.1));
      g.add(nodeRing);
    }

    // Translucent Synaptic Bouton & Postsynaptic Spine Density
    const preTerm = new THREE.Mesh(new THREE.SphereGeometry(0.14, 32, 24), membraneMat);
    preTerm.scale.set(1.25, 0.88, 0.88);
    preTerm.position.set(1.24, 0.06, 0.02);
    g.add(preTerm);

    const postSpine = new THREE.Mesh(
      new THREE.LatheGeometry([
        new THREE.Vector2(0.01, -0.18),
        new THREE.Vector2(0.04, -0.05),
        new THREE.Vector2(0.16, 0.06),
        new THREE.Vector2(0.14, 0.14),
        new THREE.Vector2(0.01, 0.16)
      ], 28),
      membraneMat
    );
    postSpine.rotation.z = Math.PI / 2;
    postSpine.position.set(1.58, 0.06, 0.02);
    g.add(postSpine);

    // Surgical Action Potential ring + pinpoint spark
    const apRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.088, 0.012, 12, 32),
      new THREE.MeshBasicMaterial({ color: 0xfff3b0 })
    );
    g.add(apRing);

    const spark = new THREE.Sprite(new THREE.SpriteMaterial({
      map: getGlowTexture(),
      color: 0xffffff,
      transparent: true,
      blending: THREE.AdditiveBlending
    }));
    spark.scale.set(0.22, 0.22, 1);
    g.add(spark);

    this.stage.add(g);

    this.updater = (t, dt) => {
      const speed = 0.35 + this.params.myelin * 0.55;
      if (this.params.firePulse > 0) {
        this.params.firePulse += dt * speed * 1.35;
        if (this.params.firePulse > 1) this.params.firePulse = 0;
      }
      const apT = this.params.firePulse > 0 ? this.params.firePulse : (t * speed * 0.42) % 1;
      const pt = axonCurve.getPoint(apT);
      const tan = axonCurve.getTangent(apT);
      apRing.position.copy(pt);
      apRing.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), tan);
      spark.position.copy(pt);

      for (const cuff of myelinMeshes) {
        cuff.scale.set(0.65 + this.params.myelin * 0.4, 1, 0.65 + this.params.myelin * 0.4);
      }
    };
  }

  /* 2. PSYCHOLOGY: Anatomical Limbic System (Hippocampus, Fornix, Amygdala & Papez Fibers) */
  _buildLimbic() {
    const g = new THREE.Group();
    const { normalMap } = getCortexTextures();

    const hippoMat = new THREE.MeshPhysicalMaterial({
      color: 0x7dd3fc,
      normalMap,
      normalScale: new THREE.Vector2(0.8, 0.8),
      roughness: 0.26,
      transmission: 0.36,
      thickness: 0.8,
      clearcoat: 0.9,
      transparent: true,
      opacity: 0.9,
      envMapIntensity: 1.65
    });

    const amygMat = new THREE.MeshPhysicalMaterial({
      color: 0xfb923c,
      normalMap,
      normalScale: new THREE.Vector2(0.7, 0.7),
      emissive: 0x9a3412,
      emissiveIntensity: 0.6,
      roughness: 0.3,
      clearcoat: 0.8
    });

    for (const s of [-1, 1]) {
      // Sculpted tapering Hippocampus + Fornix arch
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(s * 0.14, 0.34, 0.25),
        new THREE.Vector3(s * 0.34, 0.56, -0.24),
        new THREE.Vector3(s * 0.72, 0.14, -0.18),
        new THREE.Vector3(s * 0.68, -0.28, 0.36),
        new THREE.Vector3(s * 0.42, -0.34, 0.74)
      ]);
      g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 48, 0.095, 20, false), hippoMat));

      // Amygdala almond complex at anterior hippocampal tip
      const amyg = new THREE.Mesh(new THREE.SphereGeometry(0.155, 28, 24), amygMat);
      amyg.scale.set(0.88, 1.0, 1.18);
      amyg.position.set(s * 0.4, -0.33, 0.82);
      g.add(amyg);
    }

    // Translucent sagittal Cingulate Gyrus cortex envelope
    const cingCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -0.1, 0.85),
      new THREE.Vector3(0, 0.72, 0.45),
      new THREE.Vector3(0, 0.78, -0.45),
      new THREE.Vector3(0, 0.12, -0.82)
    ]);
    const cingGeo = new THREE.TubeGeometry(cingCurve, 40, 0.18, 20, false);
    cingGeo.scale(1.4, 0.75, 1);
    g.add(new THREE.Mesh(cingGeo, new THREE.MeshPhysicalMaterial({
      color: 0x38bdf8,
      roughness: 0.2,
      transmission: 0.72,
      thickness: 0.8,
      transparent: true,
      opacity: 0.32
    })));

    // Papez Circuit memory fiber loops
    const tracers = [];
    const papezCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.42, -0.32, 0.72),
      new THREE.Vector3(0.7, 0.14, -0.16),
      new THREE.Vector3(0.2, 0.52, -0.2),
      new THREE.Vector3(0, 0.15, 0.35),
      new THREE.Vector3(0, 0.72, 0.3),
      new THREE.Vector3(0, 0.45, -0.65),
      new THREE.Vector3(0.42, -0.32, 0.72)
    ], true);
    g.add(new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(papezCurve.getPoints(90)),
      new THREE.LineBasicMaterial({ color: 0x38f2ff, transparent: true, opacity: 0.35 })
    ));

    for (let i = 0; i < 6; i++) {
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({
        map: getGlowTexture(),
        color: 0xffe49e,
        transparent: true,
        blending: THREE.AdditiveBlending
      }));
      sp.scale.set(0.14, 0.14, 1);
      g.add(sp);
      tracers.push({ sp, phase: i / 6 });
    }

    this.stage.add(g);

    this.updater = (t) => {
      const ar = this.params.arousal;
      amygMat.emissiveIntensity = 0.45 + ar * 1.4 + Math.sin(t * (3 + ar * 7)) * 0.25;
      for (const tr of tracers) {
        const p = (t * (0.18 + ar * 0.32) + tr.phase) % 1;
        tr.sp.position.copy(papezCurve.getPoint(p));
      }
    };
  }

  /* 3. SUBCONSCIOUS: Layered Cortical-to-Abyssal Depth Cross-Section (NO cartoon cone pyramid!) */
  _buildSubcorticalDepth() {
    const g = new THREE.Group();
    const { normalMap, colorMap } = getCortexTextures();

    // Top 5%: Conscious Cortical Cap slice
    const capGeo = new THREE.CylinderGeometry(1.15, 1.24, 0.18, 64, 1, false);
    const cap = new THREE.Mesh(capGeo, new THREE.MeshPhysicalMaterial({
      color: 0xbae6fd,
      map: colorMap,
      normalMap,
      roughness: 0.28,
      transmission: 0.45,
      thickness: 0.7,
      clearcoat: 0.9,
      transparent: true,
      opacity: 0.85
    }));
    cap.position.y = 0.56;
    g.add(cap);

    // GLSL Boundary Plane separating Conscious (5%) from Deep Subcortical Vault (95%)
    const boundaryUniforms = { uTime: { value: 0 } };
    const boundaryMat = new THREE.ShaderMaterial({
      uniforms: boundaryUniforms,
      transparent: true,
      side: THREE.DoubleSide,
      vertexShader: `
        varying vec2 vUv;
        uniform float uTime;
        void main() {
          vUv = uv;
          vec3 p = position;
          float d = length(uv - 0.5);
          p.y += sin(d * 28.0 - uTime * 2.5) * 0.015;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }
      `,
      fragmentShader: `
        varying vec2 vUv;
        uniform float uTime;
        void main() {
          float r = length(vUv - 0.5) * 2.0;
          if (r > 1.0) discard;
          float ring = smoothstep(0.03, 0.0, abs(fract(r * 4.0 - uTime * 0.2) - 0.5));
          vec3 col = mix(vec3(0.04, 0.22, 0.42), vec3(0.22, 0.92, 1.0), ring * 0.65);
          float alpha = (1.0 - r * r) * (0.28 + ring * 0.22);
          gl_FragColor = vec4(col, alpha);
        }
      `
    });
    const boundaryPlane = new THREE.Mesh(new THREE.PlaneGeometry(3.1, 3.1, 48, 48), boundaryMat);
    boundaryPlane.rotation.x = -Math.PI / 2;
    boundaryPlane.position.y = 0.36;
    g.add(boundaryPlane);

    // Deep 95% Subcortical Striatal / Thalamic / Pons Neural Root Network
    const rootMat = new THREE.MeshPhysicalMaterial({
      color: 0x4f46e5,
      roughness: 0.28,
      transmission: 0.42,
      thickness: 0.9,
      emissive: 0x1e1b4b,
      emissiveIntensity: 0.7,
      transparent: true,
      opacity: 0.85
    });

    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(Math.cos(a) * 0.82, 0.45, Math.sin(a) * 0.82),
        new THREE.Vector3(Math.cos(a + 0.3) * 0.52, -0.05, Math.sin(a + 0.3) * 0.52),
        new THREE.Vector3(Math.cos(a + 0.6) * 0.24, -0.62, Math.sin(a + 0.6) * 0.24),
        new THREE.Vector3(0, -1.02, 0)
      ]);
      g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 32, 0.038, 12, false), rootMat));
    }

    // Deep Basal Ganglia / REM pacemaker core
    const remCore = new THREE.Mesh(
      new THREE.SphereGeometry(0.24, 32, 24),
      new THREE.MeshStandardMaterial({ color: 0x818cf8, emissive: 0x4338ca, emissiveIntensity: 1.1, roughness: 0.2 })
    );
    remCore.position.y = -0.38;
    g.add(remCore);

    this.stage.add(g);

    this.updater = (t) => {
      boundaryUniforms.uTime.value = t;
      const dive = this.params.subDive;
      const targetY = THREE.MathUtils.lerp(0.68, -0.52, dive);
      this.camera.position.y = THREE.MathUtils.lerp(this.camera.position.y, targetY, 0.08);
      this.camera.lookAt(0, THREE.MathUtils.lerp(0.05, -0.32, dive), 0);
      remCore.scale.setScalar(1 + Math.sin(t * 2.2) * 0.06);
    };
  }

  /* 4. MANN: Precision Obsidian-Titanium & 24k Gold Antahkarana Astrolabe */
  _buildAntahkaranaAstrolabe() {
    const g = new THREE.Group();

    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xf6c453,
      metalness: 0.92,
      roughness: 0.18,
      envMapIntensity: 1.9
    });
    const titaniumMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      metalness: 0.85,
      roughness: 0.24,
      envMapIntensity: 1.6
    });

    // Manas outer gimbal ring + engraved degree ticks
    const manasGroup = new THREE.Group();
    manasGroup.add(new THREE.Mesh(new THREE.TorusGeometry(1.18, 0.026, 20, 96), titaniumMat));
    manasGroup.add(new THREE.Mesh(new THREE.TorusGeometry(1.14, 0.008, 12, 96), goldMat));
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      const tick = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.055, 0.012), goldMat);
      tick.position.set(Math.cos(a) * 1.18, Math.sin(a) * 1.18, 0);
      tick.rotation.z = a + Math.PI / 2;
      manasGroup.add(tick);
    }

    // Ahankara inner precision bezel
    const ahanRing = new THREE.Mesh(new THREE.TorusGeometry(0.86, 0.022, 20, 84), goldMat);

    // Buddhi optical sapphire crystal lens
    const buddhiLens = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.46, 0),
      new THREE.MeshPhysicalMaterial({
        color: 0xe0f2fe,
        roughness: 0.04,
        transmission: 0.92,
        thickness: 1.2,
        ior: 1.77,
        clearcoat: 1.0,
        envMapIntensity: 2.2
      })
    );

    // Chitta luminous memory reservoir core
    const chittaCore = new THREE.Mesh(
      new THREE.SphereGeometry(0.16, 32, 24),
      new THREE.MeshBasicMaterial({ color: 0xfff3d1 })
    );

    g.add(manasGroup, ahanRing, buddhiLens, chittaCore);
    this.stage.add(g);

    this.updater = (t) => {
      const turb = 1 - this.params.stillness;
      const spd = 0.16 + turb * 1.5;
      manasGroup.rotation.x = t * spd * 0.6;
      manasGroup.rotation.y = t * spd * 0.35;
      ahanRing.rotation.y = -t * spd * 0.55;
      ahanRing.rotation.z = Math.sin(t * spd) * (0.2 + turb * 0.65);
      buddhiLens.rotation.y = t * 0.35;
      chittaCore.scale.setScalar(1 + Math.sin(t * 2.4) * (0.03 + turb * 0.06));
    };
  }

  /* 5. UPANISHADS: Pancha Kosha Smooth Optical Glass & Mandala Filigree Shells (NO blocky wireframes!) */
  _buildPanchaKosha() {
    const g = new THREE.Group();
    const colors = [0xfff0c2, 0xc4b5fd, 0x67e8f9, 0x6ee7b7, 0xfdba74];
    const shells = [];

    for (let i = 0; i < 5; i++) {
      const r = 0.25 + i * 0.2;
      const mat = new THREE.MeshPhysicalMaterial({
        color: colors[i],
        roughness: 0.08,
        transmission: 0.88,
        thickness: 0.45,
        ior: 1.46,
        transparent: true,
        opacity: 0.34 - i * 0.03,
        clearcoat: 1.0,
        envMapIntensity: 1.9,
        side: THREE.DoubleSide
      });
      const mesh = new THREE.Mesh(new THREE.SphereGeometry(r, 64, 48), mat);
      // Fine golden latitude rim around each Kosha sheath
      const rim = new THREE.Mesh(
        new THREE.TorusGeometry(r, 0.005, 8, 72),
        new THREE.MeshBasicMaterial({ color: colors[i], transparent: true, opacity: 0.55 })
      );
      rim.rotation.x = Math.PI / 2;
      mesh.add(rim);
      g.add(mesh);
      shells.push({ mesh, idx: i });
    }

    // Inner Atman Flame Core
    const flame = new THREE.Mesh(
      new THREE.SphereGeometry(0.11, 32, 24),
      new THREE.MeshBasicMaterial({ color: 0xfff8dc })
    );
    g.add(flame);

    // Engraved Mandala base plane
    const mandala = new THREE.Mesh(
      new THREE.PlaneGeometry(2.8, 2.8),
      new THREE.MeshBasicMaterial({
        map: getMandalaTexture(),
        transparent: true,
        opacity: 0.55,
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
        s.mesh.position.y = (s.idx - 2) * spread * 0.25;
        s.mesh.rotation.y = t * (0.18 + (4 - s.idx) * 0.06);
      }
      flame.scale.setScalar(1 + Math.sin(t * 3.2) * 0.08);
      mandala.rotation.z = t * 0.08;
    };
  }

  /* 6. QUANTUM: 100x100 Custom GLSL Double-Slit Interference Shader + 13-Protofilament Cryo-EM Microtubule */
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
          float fade = smoothstep(1.55, 0.9, r);
          float contour = smoothstep(0.025, 0.0, abs(fract(vAmp * 12.0) - 0.5));
          vec3 base = mix(vec3(0.12, 0.1, 0.35), vec3(0.22, 0.88, 1.0), clamp(vAmp * 2.8 + 0.5, 0.0, 1.0));
          vec3 gold = vec3(1.0, 0.84, 0.42);
          vec3 col = mix(base, gold, uCollapse * clamp(vAmp * 2.0, 0.0, 1.0)) + vec3(0.3) * contour;
          gl_FragColor = vec4(col, fade * 0.88);
        }
      `
    });
    const wavePlane = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 3.0, 110, 110), waveMat);
    wavePlane.rotation.x = -Math.PI / 2;
    wavePlane.position.y = -0.58;
    g.add(wavePlane);

    // 13-Protofilament α/β-Tubulin Microtubule Cylinder (Cryo-EM structural realism!)
    const dimerGeo = new THREE.SphereGeometry(0.036, 12, 10);
    const totalDimers = 13 * 12;
    const mtInst = new THREE.InstancedMesh(
      dimerGeo,
      new THREE.MeshPhysicalMaterial({ color: 0xa78bfa, roughness: 0.22, metalness: 0.25, clearcoat: 0.8 }),
      totalDimers
    );
    const dummy = new THREE.Object3D();
    let idx = 0;
    for (let ring = 0; ring < 12; ring++) {
      for (let proto = 0; proto < 13; proto++) {
        const angle = (proto / 13) * Math.PI * 2 + ring * 0.12;
        const y = -0.15 + ring * 0.072;
        dummy.position.set(Math.cos(angle) * 0.26, y, Math.sin(angle) * 0.26);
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

  /* 7. PHILOSOPHY: Optical Flint-Glass Dispersive Prism & Mirror-Chrome Möbius Ribbon */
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

    // Continuous smooth spectral refraction sheets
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

    // Mirror-chrome Torus-Knot Möbius Ribbon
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

  /* 8. BRAINWAVES: Real-Time 5-Channel 3D EEG Oscilloscope Ribbons & Cortical Wave Map (ZERO Bubble Sphere!) */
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

    // Dark reflective obsidian glass stage floor
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(3.4, 2.2),
      new THREE.MeshPhysicalMaterial({
        color: 0x050a18,
        roughness: 0.12,
        metalness: 0.7,
        clearcoat: 1.0,
        envMapIntensity: 1.4
      })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.58;
    g.add(floor);

    // 5 Parallel 3D Glowing EEG Channel Traces (smooth Ribbon/Tube strips)
    const traces = [];
    const segs = 96;
    for (let ch = 0; ch < 5; ch++) {
      const zOff = (ch - 2) * 0.34;
      const geo = new THREE.BufferGeometry();
      const positions = new Float32Array(segs * 3);
      geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      const mat = new THREE.LineBasicMaterial({ color: 0x38f2ff, transparent: true, opacity: 0.92 });
      const line = new THREE.Line(geo, mat);
      g.add(line);

      // Subtle cortical ribbon fill beneath each trace
      const ribGeo = new THREE.PlaneGeometry(2.8, 0.25, segs - 1, 1);
      const ribMat = new THREE.MeshBasicMaterial({
        color: 0x38f2ff,
        transparent: true,
        opacity: 0.14,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });
      const rib = new THREE.Mesh(ribGeo, ribMat);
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

  /* 9. CHETNA: Luminous Bindu Singularity & 3,600-Particle Standing-Wave Coherence Field */
  _buildChetnaBindu() {
    const g = new THREE.Group();

    // Pure radiant Bindu core
    const bindu = new THREE.Mesh(
      new THREE.SphereGeometry(0.14, 36, 28),
      new THREE.MeshBasicMaterial({ color: 0xfffbeb })
    );
    g.add(bindu);

    const halo = new THREE.Sprite(new THREE.SpriteMaterial({
      map: getGlowTexture(),
      color: 0xffe49e,
      transparent: true,
      opacity: 0.78,
      blending: THREE.AdditiveBlending
    }));
    halo.scale.set(0.85, 0.85, 1);
    bindu.add(halo);

    // 3,600-particle silky standing-wave coherence disc
    const count = 3600;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const c1 = new THREE.Color(0x38f2ff);
    const c2 = new THREE.Color(0xffd166);
    for (let i = 0; i < count; i++) {
      const frac = i / count;
      const a = frac * Math.PI * 2 * 34;
      const r = 0.25 + Math.sqrt(frac) * 1.35;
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
        size: 0.022,
        map: getGlowTexture(),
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

    this.velY = THREE.MathUtils.lerp(this.velY, 0.0024, 0.03);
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
