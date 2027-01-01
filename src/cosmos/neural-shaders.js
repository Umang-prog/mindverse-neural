/**
 * Custom GLSL Shaders for MindVerse Volumetric 3D Neural Cosmos
 * Tuned for pure OLED #000000 contrast, crisp pinpoint synaptic stars,
 * restrained midnight-blue/indigo/violet nebula depth, and selective HDR bloom.
 */

export const NEURAL_PARTICLE_VERT = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uFocusIndex;

  attribute float aSize;
  attribute float aPhase;
  attribute float aRegionIdx;
  attribute float aEnergy;
  attribute vec3 aColor;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vEnergy;

  void main() {
    float focusMatch = 1.0 - step(0.5, abs(aRegionIdx - uFocusIndex));
    float driftAmp = 0.045 + 0.07 * (1.0 - aEnergy);

    vec3 pos = position;
    pos.x += sin(uTime * 0.38 + aPhase * 6.2831 + position.y * 0.25) * driftAmp;
    pos.y += cos(uTime * 0.33 + aPhase * 4.7123 + position.z * 0.25) * driftAmp;
    pos.z += sin(uTime * 0.35 + aPhase * 5.31 + position.x * 0.25) * driftAmp;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    float dist = max(1.2, -mvPosition.z);

    float pulse = 0.88 + 0.22 * sin(uTime * (1.0 + aEnergy * 1.3) + aPhase * 12.0);
    float sizeBoost = mix(1.0, 1.24, focusMatch);

    // Pinpoint optical particles: crisp star-like nuclei even at close camera zoom
    gl_PointSize = clamp(aSize * uPixelRatio * sizeBoost * pulse * (46.0 / dist), 1.0, 12.5);
    gl_Position = projectionMatrix * mvPosition;

    float dimOthers = (uFocusIndex < -0.5) ? 1.0 : mix(0.36, 1.28, focusMatch);
    vColor = aColor * (0.92 + aEnergy * 0.48 + focusMatch * 0.4);
    vEnergy = aEnergy + focusMatch * 0.3;
    vAlpha = clamp((0.26 + aEnergy * 0.64) * dimOthers * smoothstep(78.0, 12.0, dist), 0.04, 0.92);
  }
`;

export const NEURAL_PARTICLE_FRAG = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  varying float vEnergy;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float r = length(uv) * 2.0;
    if (r > 1.0) discard;

    // Sharp optical center + delicate atmospheric fringe (no milky white blobs)
    float core = exp(-r * r * 20.0);
    float halo = exp(-r * r * 4.2) * 0.44;
    float intensity = core + halo;

    float whiteSpark = smoothstep(0.68, 1.05, vEnergy) * core * 0.62;
    vec3 col = vColor + vec3(whiteSpark);
    gl_FragColor = vec4(col, intensity * vAlpha);
  }
`;

export const PATHWAY_VERT = /* glsl */ `
  uniform float uTime;
  uniform float uFocusIndex;

  attribute float aProgress;
  attribute float aSpeed;
  attribute float aPhase;
  attribute float aRegionA;
  attribute float aRegionB;
  attribute vec3 aColor;

  varying float vProgress;
  varying float vSpeed;
  varying float vPhase;
  varying float vActive;
  varying vec3 vColor;

  void main() {
    float matchA = 1.0 - step(0.5, abs(aRegionA - uFocusIndex));
    float matchB = 1.0 - step(0.5, abs(aRegionB - uFocusIndex));
    float isFocused = (uFocusIndex < -0.5) ? 0.5 : max(matchA, matchB);

    vec3 pos = position;
    float wave = sin(uTime * 0.52 + aProgress * 9.0 + aPhase * 6.2831) * 0.038;
    pos.y += wave;
    pos.x += cos(uTime * 0.42 + aProgress * 7.0 + aPhase * 4.0) * 0.025;

    vProgress = aProgress;
    vSpeed = aSpeed;
    vPhase = aPhase;
    vActive = isFocused;
    vColor = aColor;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

export const PATHWAY_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uFocusIndex;

  varying float vProgress;
  varying float vSpeed;
  varying float vPhase;
  varying float vActive;
  varying vec3 vColor;

  void main() {
    float t1 = fract(vProgress - uTime * vSpeed + vPhase);
    float pulse1 = exp(-pow(min(t1, 1.0 - t1) * 12.5, 2.0));

    float t2 = fract(vProgress + uTime * (vSpeed * 0.72) + vPhase * 1.7);
    float pulse2 = exp(-pow(min(t2, 1.0 - t2) * 14.5, 2.0)) * 0.6;

    float endFade = smoothstep(0.0, 0.09, vProgress) * smoothstep(1.0, 0.91, vProgress);
    float focusDim = (uFocusIndex < -0.5) ? 1.0 : mix(0.24, 1.45, vActive);

    float baseTrack = 0.13 * endFade * focusDim;
    float energy = (pulse1 + pulse2) * endFade * mix(0.58, 1.48, vActive);

    vec3 highlight = mix(vColor, vec3(0.88, 0.93, 1.0), clamp(energy * 0.65, 0.0, 1.0));
    vec3 col = vColor * baseTrack + highlight * energy;
    float alpha = clamp(baseTrack + energy * 0.85, 0.0, 0.95);

    if (alpha < 0.006) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;

export const NEBULA_VERT = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vWorldPos;
  varying vec3 vViewNormal;

  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    vViewNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

export const NEBULA_FRAG = /* glsl */ `
  uniform float uTime;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform float uSeed;
  uniform float uOpacity;
  uniform float uIsDarkRift;

  varying vec2 vUv;
  varying vec3 vWorldPos;
  varying vec3 vViewNormal;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.52;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.05;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 centered = vUv * 2.0 - 1.0;
    float r = length(centered);
    if (r >= 1.0) discard;

    float radialMask = pow(smoothstep(1.0, 0.16, r), 1.8);
    vec3 viewDir = normalize(cameraPosition - vWorldPos);
    float facing = pow(abs(dot(normalize(vViewNormal), viewDir)), 0.8);

    vec2 q = centered * 2.4 + vec2(uSeed * 1.7, uSeed * -2.3);
    float warp = fbm(q + vec2(uTime * 0.014, -uTime * 0.011));
    float density = fbm(q * 1.55 + vec2(warp * 1.7, -warp * 1.3));

    float cloud = smoothstep(0.34, 0.86, density + radialMask * 0.28 - 0.18);
    float alpha = cloud * radialMask * facing * uOpacity;

    if (alpha < 0.004) discard;

    if (uIsDarkRift > 0.5) {
      // Deep OLED dust rift carving high-contrast absorption silhouettes
      gl_FragColor = vec4(0.0, 0.0, 0.008, clamp(alpha * 1.45, 0.0, 0.94));
    } else {
      vec3 col = mix(uColorA, uColorB, smoothstep(0.28, 0.85, warp));
      gl_FragColor = vec4(col * (0.72 + cloud * 0.35), alpha);
    }
  }
`;

export const MIND_CORE_VERT = /* glsl */ `
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;

  void main() {
    vLocalPos = position;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vNormal = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - wp.xyz);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

export const MIND_CORE_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uSelected;
  varying vec3 vNormal;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;

  float hash3(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float noise3(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash3(i + vec3(0,0,0)), hash3(i + vec3(1,0,0)), f.x),
          mix(hash3(i + vec3(0,1,0)), hash3(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(hash3(i + vec3(0,0,1)), hash3(i + vec3(1,0,1)), f.x),
          mix(hash3(i + vec3(0,1,1)), hash3(i + vec3(1,1,1)), f.x), f.y),
      f.z
    );
  }

  void main() {
    float ndv = clamp(dot(normalize(vNormal), normalize(vViewDir)), 0.0, 1.0);
    float volumeFalloff = pow(ndv, 3.0);

    vec3 p = vLocalPos * 1.7 + vec3(uTime * 0.12, -uTime * 0.09, uTime * 0.08);
    float n1 = noise3(p);
    float n2 = noise3(p * 2.2 - vec3(uTime * 0.15));
    float plasma = clamp(n1 * 0.62 + n2 * 0.38, 0.0, 1.0);

    vec3 deepBlue   = vec3(0.06, 0.12, 0.48);
    vec3 deepViolet = vec3(0.42, 0.24, 0.85);
    vec3 whiteCore  = vec3(0.95, 0.97, 1.0);

    vec3 col = mix(deepBlue, deepViolet, plasma);
    col = mix(col, whiteCore, pow(ndv, 6.0) * (0.6 + plasma * 0.4));

    float boost = mix(1.0, 1.28, uSelected);
    float alpha = clamp(volumeFalloff * (0.24 + plasma * 0.46) * boost, 0.0, 0.88);
    gl_FragColor = vec4(col * (0.78 + plasma * 0.38) * boost, alpha);
  }
`;
