import * as THREE from "three";

/**
 * MindVerse Cinematic GLSL Shaders & Biological Morphology Builders
 * - Translucent Fresnel Glass-Tissue Shader (deep translucent interior + glowing gyri rims)
 * - Soft Depth-of-Field Bokeh Particle Shader (warm amber + electric cyan orbs)
 * - Fractal Electric Lightning Discharge Builder
 * - Multi-level Recursive Organic Neuron Arbor Builder
 */

export function createFresnelTissueMaterial({
  rimColor = 0x56f0ff,
  coreColor = 0x05142b,
  accentColor = 0xff7b9c,
  rimPower = 2.35,
  opacity = 0.88,
  contourIntensity = 0.22,
  side = THREE.FrontSide
} = {}) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uRimColor: { value: new THREE.Color(rimColor) },
      uCoreColor: { value: new THREE.Color(coreColor) },
      uAccentColor: { value: new THREE.Color(accentColor) },
      uRimPower: { value: rimPower },
      uOpacity: { value: opacity },
      uContour: { value: contourIntensity }
    },
    transparent: true,
    depthWrite: side === THREE.FrontSide ? false : false,
    blending: THREE.NormalBlending,
    side,
    vertexShader: `
      attribute float aFold;
      varying vec3 vNormalW;
      varying vec3 vViewDir;
      varying vec3 vLocalPos;
      varying float vFold;
      void main() {
        vFold = aFold;
        vLocalPos = position;
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vNormalW = normalize(mat3(modelMatrix) * normal);
        vViewDir = normalize(cameraPosition - worldPos.xyz);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform vec3 uRimColor;
      uniform vec3 uCoreColor;
      uniform vec3 uAccentColor;
      uniform float uRimPower;
      uniform float uOpacity;
      uniform float uContour;
      varying vec3 vNormalW;
      varying vec3 vViewDir;
      varying vec3 vLocalPos;
      varying float vFold;

      void main() {
        vec3 N = normalize(vNormalW);
        if (!gl_FrontFacing) N = -N;
        vec3 V = normalize(vViewDir);
        float ndotv = clamp(abs(dot(N, V)), 0.0, 1.0);
        float fresnel = pow(1.0 - ndotv, uRimPower);

        // Gyri crest highlight & deep sulci occlusion
        float crest = smoothstep(0.15, 0.92, vFold);
        float sulcusShadow = smoothstep(0.0, 0.45, vFold);

        // Fine holographic contour lines wrapping lobes (medical visualization look)
        float lines = smoothstep(0.86, 0.98, abs(sin((vLocalPos.y * 22.0 + vLocalPos.z * 14.0 + vFold * 6.0))));

        // Subtle traveling neural wave across cortex
        float wave = 0.5 + 0.5 * sin(vLocalPos.z * 4.5 - uTime * 1.6 + vLocalPos.x * 2.5);

        vec3 base = mix(uCoreColor * 0.45, uCoreColor * 1.35, sulcusShadow);
        vec3 rim = uRimColor * (0.55 + 0.75 * crest) * fresnel;
        vec3 pulse = uAccentColor * (0.14 * wave * fresnel + 0.08 * (1.0 - sulcusShadow));
        vec3 contourCol = uRimColor * lines * uContour * (0.35 + 0.65 * crest);

        vec3 col = base + rim * 1.45 + pulse + contourCol;
        float alpha = clamp((0.18 + fresnel * 0.78 + lines * 0.14) * uOpacity * (0.45 + 0.55 * sulcusShadow), 0.08, 0.96);
        gl_FragColor = vec4(col, alpha);
      }
    `
  });
}

export function createBokehField(count = 160, radiusMin = 1.6, radiusMax = 5.5) {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);

  const warm = new THREE.Color(0xff9d47);
  const cyan = new THREE.Color(0x4de2ff);
  const softRose = new THREE.Color(0xff7aa8);

  for (let i = 0; i < count; i++) {
    const r = radiusMin + Math.random() * (radiusMax - radiusMin);
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.85;
    positions[i * 3 + 2] = r * Math.cos(phi);

    const pick = i % 5 === 0 ? softRose : i % 2 === 0 ? warm : cyan;
    colors[i * 3] = pick.r;
    colors[i * 3 + 1] = pick.g;
    colors[i * 3 + 2] = pick.b;

    // Mix of tiny pinpoint motes & soft out-of-focus bokeh discs
    sizes[i] = Math.random() < 0.25 ? 18 + Math.random() * 24 : 5 + Math.random() * 9;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  geo.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));

  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) }
    },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: `
      attribute float aSize;
      attribute vec3 color;
      varying vec3 vColor;
      varying float vSize;
      uniform float uTime;
      uniform float uPixelRatio;
      void main() {
        vColor = color;
        vSize = aSize;
        vec3 p = position;
        p.y += sin(uTime * 0.4 + position.x * 1.5) * 0.08;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_PointSize = clamp(aSize * uPixelRatio * (3.2 / max(1.0, -mv.z)), 2.0, 48.0);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: `
      varying vec3 vColor;
      varying float vSize;
      void main() {
        vec2 uv = gl_PointCoord - 0.5;
        float d = length(uv) * 2.0;
        if (d > 1.0) discard;
        // Larger points render as soft camera bokeh discs; tiny ones as sharp stars
        float bokeh = vSize > 14.0
          ? smoothstep(1.0, 0.72, d) * (0.28 + 0.22 * smoothstep(0.55, 0.85, d))
          : pow(1.0 - d, 2.2) * 0.9;
        gl_FragColor = vec4(vColor, bokeh * 0.72);
      }
    `
  });

  return new THREE.Points(geo, mat);
}

/**
 * Generates organic fractal lightning segments between two 3D points
 */
export function buildLightningPoints(pStart, pEnd, segments = 18, jitter = 0.08, seed = 1) {
  const pts = [];
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const p = new THREE.Vector3().lerpVectors(pStart, pEnd, t);
    if (i > 0 && i < segments) {
      const env = Math.sin(t * Math.PI);
      const n1 = Math.sin(i * 12.9898 + seed * 78.233) * 43758.5453;
      const n2 = Math.sin(i * 39.3467 + seed * 19.131) * 24634.6345;
      const rx = (n1 - Math.floor(n1)) - 0.5;
      const ry = (n2 - Math.floor(n2)) - 0.5;
      const rz = Math.sin(i * 7.3 + seed * 5.1) * 0.5;
      p.add(new THREE.Vector3(rx, ry, rz).multiplyScalar(jitter * 2 * env));
    }
    pts.push(p);
  }
  return pts;
}

/**
 * Recursively generates organic curved branching splines for realistic dendritic trees
 */
export function buildRecursiveBranchCurves(origin, dir, length, depth, spread = 0.55, seed = 1) {
  const curves = [];
  const mid = origin.clone().addScaledVector(dir, length * 0.52);
  mid.x += Math.sin(seed * 3.1) * length * 0.14;
  mid.y += Math.cos(seed * 2.7) * length * 0.12;
  mid.z += Math.sin(seed * 5.3) * length * 0.12;

  const end = origin.clone().addScaledVector(dir, length);
  end.x += Math.cos(seed * 4.2) * length * 0.18;
  end.z += Math.sin(seed * 4.9) * length * 0.18;

  curves.push({
    curve: new THREE.CatmullRomCurve3([origin.clone(), mid, end.clone()]),
    depth
  });

  if (depth > 1) {
    for (let b = 0; b < 2; b++) {
      const s = seed * 1.73 + b * 4.19 + depth;
      const nextDir = dir.clone().add(
        new THREE.Vector3(
          Math.sin(s * 2.1) * spread,
          Math.cos(s * 1.7) * spread * 0.85,
          Math.sin(s * 3.4) * spread
        )
      ).normalize();
      curves.push(
        ...buildRecursiveBranchCurves(end, nextDir, length * 0.68, depth - 1, spread * 0.9, s)
      );
    }
  }
  return curves;
}
