import * as THREE from "three";
import { getGlowTexture, getMandalaTexture } from "./neural-textures.js";

/**
 * MindVerse Chamber3DViewport
 * Renders 9 bespoke, realistic, interactive 3D content-wise objects—one inside
 * each Knowledge Chamber—with PBR lighting, drag-to-orbit, and live controls.
 */

export class Chamber3DViewport {
  constructor(canvas) {
    this.canvas = canvas;
    this.disposed = false;
    this.paused = false;
    this.chamberId = "neuroscience";

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(44, 1, 0.1, 60);
    this.camera.position.set(0, 0.35, 3.8);

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance"
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.22;

    this.stage = new THREE.Group();
    this.scene.add(this.stage);

    this.rotY = 0.25;
    this.rotX = 0.18;
    this.velY = 0.004;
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
    this.scene.add(new THREE.AmbientLight(0x88b8ff, 0.72));
    const key = new THREE.DirectionalLight(0x88f5ff, 2.3);
    key.position.set(3, 4, 4);
    this.scene.add(key);

    const rim = new THREE.DirectionalLight(0xb794f4, 1.9);
    rim.position.set(-3.5, 1.5, -3);
    this.scene.add(rim);

    this.accentLight = new THREE.PointLight(0xffc857, 2.1, 8);
    this.accentLight.position.set(0, 0.6, 1.5);
    this.scene.add(this.accentLight);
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
      const child = this.stage.children[0];
      this.stage.remove(child);
    }
    this.rotY = 0.2;
    this.rotX = 0.18;
    this.camera.position.set(0, 0.35, 3.8);
    this.updater = null;

    const builders = {
      neuroscience: () => this._buildNeuron(),
      psychology: () => this._buildLimbic(),
      subconscious: () => this._buildIceberg(),
      mann: () => this._buildAntahkarana(),
      upanishads: () => this._buildPanchaKosha(),
      quantum: () => this._buildQuantum(),
      philosophy: () => this._buildPrism(),
      brainwaves: () => this._buildBrainwaves(),
      chetna: () => this._buildChetnaBindu()
    };
    (builders[id] || builders.neuroscience)();
  }

  setParam(key, value) {
    this.params[key] = value;
  }

  triggerAction(action) {
    if (action === "fire-ap") {
      this.params.firePulse = 0.001;
    } else if (action === "collapse-wave") {
      this.params.collapseTimer = 2.6;
    } else if (action === "toggle-dive") {
      this.params.subDive = this.params.subDive > 0.5 ? 0 : 1;
    }
  }

  /* 1. NEUROSCIENCE: Multipolar Neuron + Myelin Sheaths + Synaptic Cleft */
  _buildNeuron() {
    const g = new THREE.Group();
    const glow = getGlowTexture();

    // Soma cell body (translucent glowing membrane + nucleus)
    const somaMat = new THREE.MeshPhysicalMaterial({
      color: 0x22d3ee,
      roughness: 0.18,
      transmission: 0.55,
      thickness: 0.8,
      ior: 1.4,
      transparent: true,
      opacity: 0.82,
      emissive: 0x0b3a54,
      emissiveIntensity: 0.7
    });
    const soma = new THREE.Mesh(new THREE.IcosahedronGeometry(0.42, 3), somaMat);
    soma.position.set(-1.15, 0.15, 0);
    g.add(soma);

    const nucleus = new THREE.Mesh(
      new THREE.SphereGeometry(0.17, 20, 20),
      new THREE.MeshStandardMaterial({ color: 0xfde68a, emissive: 0xf59e0b, emissiveIntensity: 1.2 })
    );
    soma.add(nucleus);

    // Branching Dendrites from Soma
    const dendriteMat = new THREE.MeshStandardMaterial({ color: 0x38f2ff, emissive: 0x0891b2, emissiveIntensity: 0.7, roughness: 0.3 });
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2;
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-1.15, 0.15, 0),
        new THREE.Vector3(-1.45 - Math.cos(a) * 0.28, 0.15 + Math.sin(a) * 0.42, Math.sin(a * 2) * 0.28),
        new THREE.Vector3(-1.75 - Math.cos(a) * 0.42, 0.15 + Math.sin(a) * 0.72, Math.cos(a * 2) * 0.42)
      ]);
      g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 16, 0.032, 8, false), dendriteMat));
    }

    // Long Axon curving toward Synaptic Cleft on right
    const axonCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.78, 0.14, 0),
      new THREE.Vector3(-0.15, 0.04, 0.16),
      new THREE.Vector3(0.55, -0.05, -0.1),
      new THREE.Vector3(1.18, 0.06, 0.02)
    ]);
    g.add(new THREE.Mesh(new THREE.TubeGeometry(axonCurve, 44, 0.042, 12, false), dendriteMat));

    // 4 Myelin Sheath segments with Nodes of Ranvier gaps
    const myelinMat = new THREE.MeshPhysicalMaterial({
      color: 0xa78bfa,
      roughness: 0.22,
      transmission: 0.42,
      transparent: true,
      opacity: 0.85,
      clearcoat: 0.9,
      emissive: 0x3b1f7a,
      emissiveIntensity: 0.5
    });
    const myelinMeshes = [];
    for (const tVal of [0.18, 0.38, 0.58, 0.78]) {
      const pt = axonCurve.getPoint(tVal);
      const tan = axonCurve.getTangent(tVal);
      const cuff = new THREE.Mesh(new THREE.CapsuleGeometry(0.095, 0.22, 8, 16), myelinMat);
      cuff.position.copy(pt);
      cuff.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tan);
      g.add(cuff);
      myelinMeshes.push(cuff);
    }

    // Synaptic Terminal + Postsynaptic Spine
    const preTerm = new THREE.Mesh(
      new THREE.SphereGeometry(0.16, 18, 18),
      new THREE.MeshStandardMaterial({ color: 0x38f2ff, emissive: 0x0ea5e9, emissiveIntensity: 0.9 })
    );
    preTerm.scale.set(1.2, 0.9, 0.9);
    preTerm.position.set(1.24, 0.06, 0.02);
    g.add(preTerm);

    const postSpine = new THREE.Mesh(
      new THREE.ConeGeometry(0.22, 0.35, 18),
      new THREE.MeshPhysicalMaterial({ color: 0x34d399, roughness: 0.25, transmission: 0.45, transparent: true, opacity: 0.85 })
    );
    postSpine.rotation.z = Math.PI * 0.5;
    postSpine.position.set(1.66, 0.06, 0.02);
    g.add(postSpine);

    // Traveling Action Potential spark
    const spark = new THREE.Sprite(new THREE.SpriteMaterial({
      map: glow,
      color: 0xfff3a8,
      transparent: true,
      blending: THREE.AdditiveBlending
    }));
    spark.scale.set(0.45, 0.45, 1);
    g.add(spark);

    // Neurotransmitter vesicles crossing cleft
    const vesicles = [];
    const vGeo = new THREE.SphereGeometry(0.03, 10, 10);
    const vMat = new THREE.MeshBasicMaterial({ color: 0xffc857 });
    for (let i = 0; i < 10; i++) {
      const m = new THREE.Mesh(vGeo, vMat);
      m.position.set(1.36 + (i % 3) * 0.08, 0.06 + (Math.random() - 0.5) * 0.18, (Math.random() - 0.5) * 0.16);
      g.add(m);
      vesicles.push({ mesh: m, phase: i * 0.65 });
    }

    this.stage.add(g);

    this.updater = (t, dt) => {
      const speed = 0.35 + this.params.myelin * 0.55;
      if (this.params.firePulse > 0) {
        this.params.firePulse += dt * speed * 1.4;
        if (this.params.firePulse > 1) this.params.firePulse = 0;
      }
      const apT = this.params.firePulse > 0 ? this.params.firePulse : (t * speed * 0.45) % 1;
      const pt = axonCurve.getPoint(apT);
      spark.position.copy(pt);
      const pulseSize = 0.36 + Math.sin(t * 14) * 0.08;
      spark.scale.set(pulseSize, pulseSize, 1);

      for (const cuff of myelinMeshes) {
        cuff.scale.setScalar(0.55 + this.params.myelin * 0.5);
      }

      for (const v of vesicles) {
        const p = (t * 0.9 + v.phase) % 1;
        v.mesh.position.x = 1.33 + p * 0.23;
        v.mesh.position.y = 0.06 + Math.sin(p * 6 + v.phase) * 0.08;
      }
    };
  }

  /* 2. PSYCHOLOGY: Hippocampus, Amygdala & Orbiting Memory Engrams */
  _buildLimbic() {
    const g = new THREE.Group();

    const hippoMat = new THREE.MeshPhysicalMaterial({
      color: 0x38bdf8,
      roughness: 0.22,
      transmission: 0.42,
      transparent: true,
      opacity: 0.88,
      emissive: 0x0c4a6e,
      emissiveIntensity: 0.7
    });

    for (const s of [-1, 1]) {
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(s * 0.35, 0.55, -0.45),
        new THREE.Vector3(s * 0.78, 0.12, -0.1),
        new THREE.Vector3(s * 0.72, -0.35, 0.42),
        new THREE.Vector3(s * 0.42, -0.38, 0.78)
      ]);
      g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 32, 0.13, 14, false), hippoMat));
    }

    // Twin Amygdala nuclei
    const amygMat = new THREE.MeshStandardMaterial({
      color: 0xff8f5a,
      emissive: 0xff5a36,
      emissiveIntensity: 1.1,
      roughness: 0.25
    });
    const amygL = new THREE.Mesh(new THREE.SphereGeometry(0.19, 20, 20), amygMat);
    amygL.position.set(-0.42, -0.36, 0.84);
    const amygR = new THREE.Mesh(new THREE.SphereGeometry(0.19, 20, 20), amygMat);
    amygR.position.set(0.42, -0.36, 0.84);
    g.add(amygL, amygR);

    // Prefrontal cognitive regulator ring
    const pfcRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.12, 0.025, 12, 64),
      new THREE.MeshBasicMaterial({ color: 0x67e8f9, transparent: true, opacity: 0.55 })
    );
    pfcRing.rotation.x = Math.PI * 0.35;
    g.add(pfcRing);

    // Orbiting Memory Engram Crystals
    const engrams = [];
    const eGeo = new THREE.OctahedronGeometry(0.085, 0);
    for (let i = 0; i < 12; i++) {
      const m = new THREE.Mesh(
        eGeo,
        new THREE.MeshStandardMaterial({
          color: i % 2 === 0 ? 0x67e8f9 : 0xffc857,
          emissive: i % 2 === 0 ? 0x06b6d4 : 0xd97706,
          emissiveIntensity: 0.9,
          roughness: 0.15
        })
      );
      g.add(m);
      engrams.push({ mesh: m, angle: (i / 12) * Math.PI * 2, radius: 0.95 + (i % 3) * 0.18, yOff: ((i % 4) - 1.5) * 0.22 });
    }

    this.stage.add(g);

    this.updater = (t) => {
      const arousal = this.params.arousal;
      const pulse = 1 + Math.sin(t * (3 + arousal * 9)) * (0.06 + arousal * 0.14);
      amygL.scale.setScalar(pulse);
      amygR.scale.setScalar(pulse);
      amygMat.emissiveIntensity = 0.7 + arousal * 1.8;

      for (const e of engrams) {
        const a = e.angle + t * (0.45 + arousal * 0.65);
        e.mesh.position.set(Math.cos(a) * e.radius, e.yOff + Math.sin(t * 2 + e.angle) * 0.08, Math.sin(a) * e.radius);
        e.mesh.rotation.y = t * 1.6;
      }
      pfcRing.rotation.z = t * 0.25;
    };
  }

  /* 3. SUBCONSCIOUS MIND: 5% Conscious Tip / 95% Deep Subconscious Iceberg & Habit Loops */
  _buildIceberg() {
    const g = new THREE.Group();

    // Luminous Ocean Surface separating Conscious (above) & Subconscious (below)
    const waterGeo = new THREE.CircleGeometry(1.7, 48);
    waterGeo.rotateX(-Math.PI / 2);
    const waterMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.24,
      side: THREE.DoubleSide
    });
    const water = new THREE.Mesh(waterGeo, waterMat);
    water.position.y = 0.35;
    g.add(water);

    const waterRing = new THREE.Mesh(
      new THREE.RingGeometry(1.66, 1.72, 64),
      new THREE.MeshBasicMaterial({ color: 0x38f2ff, side: THREE.DoubleSide, transparent: true, opacity: 0.7 })
    );
    waterRing.rotation.x = -Math.PI / 2;
    waterRing.position.y = 0.35;
    g.add(waterRing);

    // Conscious Tip (5%)
    const tip = new THREE.Mesh(
      new THREE.ConeGeometry(0.42, 0.72, 6),
      new THREE.MeshPhysicalMaterial({
        color: 0xbae6fd,
        emissive: 0x38bdf8,
        emissiveIntensity: 0.75,
        roughness: 0.12,
        transmission: 0.6,
        transparent: true,
        opacity: 0.9
      })
    );
    tip.position.y = 0.71;
    g.add(tip);

    // Massive Deep Subconscious Root (95%)
    const root = new THREE.Mesh(
      new THREE.ConeGeometry(0.88, 1.65, 7),
      new THREE.MeshPhysicalMaterial({
        color: 0x4f46e5,
        emissive: 0x1e1b4b,
        emissiveIntensity: 0.8,
        roughness: 0.28,
        transmission: 0.48,
        transparent: true,
        opacity: 0.82
      })
    );
    root.rotation.x = Math.PI;
    root.position.y = -0.48;
    g.add(root);

    // Submerged Sanskara / Habit Loops
    const loops = [];
    for (let i = 0; i < 3; i++) {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.75 + i * 0.24, 0.018, 10, 64),
        new THREE.MeshBasicMaterial({ color: i === 1 ? 0xffc857 : 0x818cf8, transparent: true, opacity: 0.65 })
      );
      ring.position.y = -0.25 - i * 0.3;
      ring.rotation.x = Math.PI / 2 + (i - 1) * 0.2;
      g.add(ring);
      loops.push(ring);
    }

    this.stage.add(g);

    this.updater = (t) => {
      const dive = this.params.subDive;
      const targetCamY = THREE.MathUtils.lerp(0.65, -0.58, dive);
      this.camera.position.y = THREE.MathUtils.lerp(this.camera.position.y, targetCamY, 0.08);
      this.camera.lookAt(0, THREE.MathUtils.lerp(0.05, -0.35, dive), 0);
      for (let i = 0; i < loops.length; i++) {
        loops[i].rotation.z = t * (0.35 + i * 0.18) * (i % 2 === 0 ? 1 : -1);
      }
      tip.position.y = 0.71 + Math.sin(t * 1.6) * 0.02;
    };
  }

  /* 4. MANN: Antahkarana Four-Fold Engine (Manas, Ahankara, Buddhi, Chitta) */
  _buildAntahkarana() {
    const g = new THREE.Group();

    const manasRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.22, 0.036, 16, 72),
      new THREE.MeshStandardMaterial({ color: 0x38f2ff, emissive: 0x0891b2, emissiveIntensity: 0.7, metalness: 0.5, roughness: 0.2 })
    );
    const ahanRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.92, 0.04, 16, 64),
      new THREE.MeshStandardMaterial({ color: 0xff8f5a, emissive: 0xc2410c, emissiveIntensity: 0.7, metalness: 0.6, roughness: 0.2 })
    );
    const buddhiPrism = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.54, 0),
      new THREE.MeshPhysicalMaterial({ color: 0xfde68a, emissive: 0xd97706, emissiveIntensity: 0.5, transmission: 0.62, roughness: 0.08, transparent: true, opacity: 0.88 })
    );
    const chittaCore = new THREE.Mesh(
      new THREE.SphereGeometry(0.24, 24, 24),
      new THREE.MeshBasicMaterial({ color: 0xffffff })
    );

    g.add(manasRing, ahanRing, buddhiPrism, chittaCore);
    this.stage.add(g);

    this.updater = (t) => {
      const turb = 1 - this.params.stillness; // 0 = still Sthira, 1 = Chanchal restless
      const spd = 0.25 + turb * 2.1;
      manasRing.rotation.x = t * spd * 0.8;
      manasRing.rotation.y = t * spd * 0.4;
      ahanRing.rotation.y = -t * spd * 0.7;
      ahanRing.rotation.z = Math.sin(t * spd) * (0.2 + turb * 0.8);
      buddhiPrism.rotation.y = t * 0.45;
      buddhiPrism.rotation.x = Math.sin(t * 0.6) * turb * 0.5;
      const s = 1 + Math.sin(t * 3) * (0.04 + turb * 0.08);
      chittaCore.scale.setScalar(s);
    };
  }

  /* 5. UPANISHADS: Pancha Kosha Five Nested Luminous Shells */
  _buildPanchaKosha() {
    const g = new THREE.Group();
    const koshaColors = [0xffc857, 0x34d399, 0x38f2ff, 0xa78bfa, 0xfff5d6];
    const shells = [];

    for (let i = 0; i < 5; i++) {
      const radius = 0.26 + i * 0.22;
      const mat = new THREE.MeshPhysicalMaterial({
        color: koshaColors[4 - i],
        roughness: 0.16,
        transmission: 0.65,
        transparent: true,
        opacity: 0.28 + (4 - i) * 0.08,
        wireframe: i === 4,
        side: THREE.DoubleSide
      });
      const mesh = new THREE.Mesh(new THREE.IcosahedronGeometry(radius, i === 0 ? 3 : 2), mat);
      g.add(mesh);
      shells.push({ mesh, baseR: radius, idx: i });
    }

    // Sacred Mandala Disc below
    const mandala = new THREE.Mesh(
      new THREE.PlaneGeometry(2.6, 2.6),
      new THREE.MeshBasicMaterial({ map: getMandalaTexture(), transparent: true, opacity: 0.65, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false })
    );
    mandala.rotation.x = -Math.PI / 2;
    mandala.position.y = -1.05;
    g.add(mandala);

    this.stage.add(g);

    this.updater = (t) => {
      const spread = this.params.koshaSpread;
      for (const s of shells) {
        const yLift = (s.idx - 2) * spread * 0.28;
        s.mesh.position.y = yLift;
        s.mesh.rotation.y = t * (0.25 + (4 - s.idx) * 0.08);
        s.mesh.rotation.x = Math.sin(t * 0.7 + s.idx) * 0.15;
      }
      mandala.rotation.z = t * 0.12;
    };
  }

  /* 6. QUANTUM: Wavefunction Interference + Microtubule Lattice + Entangled Qubits */
  _buildQuantum() {
    const g = new THREE.Group();

    // Dynamic 3D Schrödinger Wave Surface
    const waveGeo = new THREE.PlaneGeometry(2.8, 2.8, 44, 44);
    waveGeo.rotateX(-Math.PI / 2);
    const waveMat = new THREE.MeshBasicMaterial({
      color: 0xa78bfa,
      wireframe: true,
      transparent: true,
      opacity: 0.58,
      blending: THREE.AdditiveBlending
    });
    const waveMesh = new THREE.Mesh(waveGeo, waveMat);
    waveMesh.position.y = -0.55;
    g.add(waveMesh);

    // Entangled Qubit Pair
    const qMat = new THREE.MeshStandardMaterial({ color: 0x38f2ff, emissive: 0x22d3ee, emissiveIntensity: 1.4, roughness: 0.1 });
    const qA = new THREE.Mesh(new THREE.SphereGeometry(0.14, 20, 20), qMat);
    const qB = new THREE.Mesh(new THREE.SphereGeometry(0.14, 20, 20), qMat);
    g.add(qA, qB);

    // Helical Microtubule Lattice Pillars
    const helixPts = [];
    for (let i = 0; i <= 48; i++) {
      const a = i * 0.42;
      helixPts.push(new THREE.Vector3(Math.cos(a) * 0.36, (i / 48) * 1.4 - 0.35, Math.sin(a) * 0.36));
    }
    const helix = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(helixPts), 64, 0.025, 8, false),
      new THREE.MeshStandardMaterial({ color: 0xfde68a, emissive: 0xf59e0b, emissiveIntensity: 0.75 })
    );
    g.add(helix);

    this.stage.add(g);

    this.updater = (t, dt) => {
      if (this.params.collapseTimer > 0) {
        this.params.collapseTimer = Math.max(0, this.params.collapseTimer - dt);
      }
      const collapsed = this.params.collapseTimer > 0.3;
      const pos = waveGeo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const z = pos.getZ(i);
        if (collapsed) {
          // Localized particle wavepacket spike
          const r2 = x * x + z * z;
          pos.setY(i, Math.exp(-r2 * 4.5) * 0.75);
        } else {
          // Double-slit interference ripples
          const d1 = Math.hypot(x - 0.48, z);
          const d2 = Math.hypot(x + 0.48, z);
          const amp = (Math.sin(d1 * 7.5 - t * 4.2) + Math.sin(d2 * 7.5 - t * 4.2)) * 0.14;
          pos.setY(i, amp);
        }
      }
      pos.needsUpdate = true;
      waveMat.color.setHex(collapsed ? 0xffc857 : 0xa78bfa);

      const orbitR = collapsed ? 0.25 : 0.92;
      qA.position.set(Math.cos(t * 2.2) * orbitR, 0.48 + Math.sin(t * 3) * 0.12, Math.sin(t * 2.2) * orbitR);
      qB.position.set(-Math.cos(t * 2.2) * orbitR, 0.48 - Math.sin(t * 3) * 0.12, -Math.sin(t * 2.2) * orbitR);
      helix.rotation.y = t * 0.35;
    };
  }

  /* 7. PHILOSOPHY: Epistemic Prism & Möbius Consciousness Loop */
  _buildPrism() {
    const g = new THREE.Group();

    const prism = new THREE.Mesh(
      new THREE.CylinderGeometry(0.68, 0.68, 1.15, 3),
      new THREE.MeshPhysicalMaterial({
        color: 0xe0f2fe,
        roughness: 0.05,
        transmission: 0.85,
        ior: 1.52,
        thickness: 1.2,
        transparent: true,
        opacity: 0.82
      })
    );
    g.add(prism);

    // Spectral Philosophy Rays (Physicalism, Dualism, Panpsychism, Advaita)
    const rayColors = [0x38f2ff, 0xa78bfa, 0x34d399, 0xffc857];
    for (let i = 0; i < 4; i++) {
      const angle = (i - 1.5) * 0.22;
      const beam = new THREE.Mesh(
        new THREE.CylinderGeometry(0.018, 0.036, 1.5, 8),
        new THREE.MeshBasicMaterial({ color: rayColors[i], transparent: true, opacity: 0.78 })
      );
      beam.rotation.z = -Math.PI / 2 + angle;
      beam.position.set(0.95, angle * 0.9, 0);
      g.add(beam);
    }

    // Orbiting Möbius-style Torus Knot
    const knot = new THREE.Mesh(
      new THREE.TorusKnotGeometry(0.96, 0.035, 96, 12, 2, 3),
      new THREE.MeshStandardMaterial({ color: 0x67e8f9, emissive: 0x0e7490, emissiveIntensity: 0.6, metalness: 0.7, roughness: 0.2 })
    );
    g.add(knot);

    this.stage.add(g);

    this.updater = (t) => {
      prism.rotation.y = t * 0.4 + this.params.prismAngle;
      knot.rotation.x = t * 0.22;
      knot.rotation.y = -t * 0.3;
    };
  }

  /* 8. BRAINWAVES: Volumetric EEG Harmonic Sphere & 5 Wave Bands */
  _buildBrainwaves() {
    const g = new THREE.Group();
    const bandConfigs = {
      delta: { freq: 1.5, amp: 0.28, color: 0x6366f1 },
      theta: { freq: 3.2, amp: 0.22, color: 0xa78bfa },
      alpha: { freq: 5.0, amp: 0.16, color: 0x38f2ff },
      beta: { freq: 8.5, amp: 0.11, color: 0xffb454 },
      gamma: { freq: 13.0, amp: 0.08, color: 0x34d399 },
      samadhi: { freq: 0.4, amp: 0.015, color: 0xfff3c4 }
    };

    const sphereGeo = new THREE.IcosahedronGeometry(0.82, 4);
    const basePos = sphereGeo.attributes.position.array.slice();
    const sphereMat = new THREE.MeshPhysicalMaterial({
      color: 0x38f2ff,
      wireframe: true,
      emissive: 0x0891b2,
      emissiveIntensity: 0.85
    });
    const sphere = new THREE.Mesh(sphereGeo, sphereMat);
    g.add(sphere);

    const rings = [];
    for (let i = 0; i < 4; i++) {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(1.05 + i * 0.16, 0.016, 8, 64),
        new THREE.MeshBasicMaterial({ color: 0x38f2ff, transparent: true, opacity: 0.45 })
      );
      ring.rotation.x = Math.PI * 0.42;
      g.add(ring);
      rings.push(ring);
    }

    this.stage.add(g);

    this.updater = (t) => {
      const cfg = bandConfigs[this.params.waveBand] || bandConfigs.alpha;
      sphereMat.color.setHex(cfg.color);
      sphereMat.emissive.setHex(cfg.color);
      const pos = sphereGeo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const bx = basePos[i * 3];
        const by = basePos[i * 3 + 1];
        const bz = basePos[i * 3 + 2];
        const disp = 1 + Math.sin(bx * cfg.freq + t * 3.5) * Math.cos(by * cfg.freq - t * 2.5) * cfg.amp;
        pos.setXYZ(i, bx * disp, by * disp, bz * disp);
      }
      pos.needsUpdate = true;
      for (let i = 0; i < rings.length; i++) {
        rings[i].material.color.setHex(cfg.color);
        rings[i].rotation.z = t * (0.25 + i * 0.12);
        rings[i].position.y = Math.sin(t * 2 + i) * cfg.amp * 0.5;
      }
    };
  }

  /* 9. CHETNA: Sahasrara Bindu Singularity & Global Coherence Field */
  _buildChetnaBindu() {
    const g = new THREE.Group();

    const bindu = new THREE.Mesh(
      new THREE.SphereGeometry(0.18, 28, 28),
      new THREE.MeshBasicMaterial({ color: 0xfff8dc })
    );
    g.add(bindu);

    const halo = new THREE.Sprite(new THREE.SpriteMaterial({
      map: getGlowTexture(),
      color: 0xffdf80,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending
    }));
    halo.scale.set(1.3, 1.3, 1);
    bindu.add(halo);

    // 1000-Petal Sahasrara Particle Crown
    const count = 520;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const c1 = new THREE.Color(0x38f2ff);
    const c2 = new THREE.Color(0xffd166);
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 * 13;
      const r = 0.45 + (i / count) * 1.15;
      positions[i * 3] = Math.cos(a) * r;
      positions[i * 3 + 1] = Math.sin(r * 4.5) * 0.25;
      positions[i * 3 + 2] = Math.sin(a) * r;
      const c = c1.clone().lerp(c2, i / count);
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    pGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const lotusField = new THREE.Points(
      pGeo,
      new THREE.PointsMaterial({ size: 0.07, map: getGlowTexture(), vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })
    );
    g.add(lotusField);

    // Expanding Standing-Wave Rings
    const waves = [];
    for (let i = 0; i < 3; i++) {
      const w = new THREE.Mesh(
        new THREE.TorusGeometry(0.6 + i * 0.35, 0.012, 8, 64),
        new THREE.MeshBasicMaterial({ color: 0xffe599, transparent: true, opacity: 0.55 })
      );
      w.rotation.x = Math.PI / 2;
      g.add(w);
      waves.push(w);
    }

    this.stage.add(g);

    this.updater = (t) => {
      const rad = 0.55 + this.params.witnessRadius * 0.85;
      lotusField.rotation.y = t * 0.18;
      lotusField.scale.setScalar(rad);
      const pulse = 1 + Math.sin(t * 2.5) * 0.12;
      bindu.scale.setScalar(pulse);
      for (let i = 0; i < waves.length; i++) {
        const s = ((t * 0.35 + i * 0.33) % 1) * rad * 1.4;
        waves[i].scale.setScalar(0.3 + s);
        waves[i].material.opacity = Math.max(0, 0.7 - s * 0.45);
      }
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
  }

  _animate() {
    if (this.disposed) return;
    requestAnimationFrame(() => this._animate());
    if (this.paused) return;

    const dt = Math.min(0.05, this.clock.getDelta());
    const t = this.clock.elapsedTime;

    this.velY = THREE.MathUtils.lerp(this.velY, 0.0032, 0.03);
    this.rotY += this.velY;
    this.stage.rotation.y = this.rotY;
    this.stage.rotation.x = this.rotX;

    this.updater?.(t, dt);
    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    this.disposed = true;
    this._cleanupEvents?.();
    this.renderer.dispose();
  }
}
