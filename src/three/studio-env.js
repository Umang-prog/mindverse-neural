import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";

/**
 * Procedural Studio HDRI Environment + Surgical Post-Processing Pipeline
 * Gives wet biological tissue, optical glass, titanium, and gold realistic
 * softbox reflections and tight high-threshold optical bloom (no blurry neon).
 */

let cachedEnvMap = null;

export function getStudioEnvMap(renderer) {
  if (cachedEnvMap) return cachedEnvMap;

  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x03060e);

  // Overhead cool medical-studio softbox strip
  const topPanel = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 6),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 2.8, 3.4), side: THREE.DoubleSide })
  );
  topPanel.position.set(0, 7.5, 1.5);
  topPanel.rotation.x = Math.PI / 2;
  envScene.add(topPanel);

  // Left cyan-teal rim softbox
  const leftPanel = new THREE.Mesh(
    new THREE.PlaneGeometry(8, 12),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(0.6, 2.1, 2.8), side: THREE.DoubleSide })
  );
  leftPanel.position.set(-8, 1.5, -1);
  leftPanel.rotation.y = Math.PI / 2;
  envScene.add(leftPanel);

  // Right warm-amber accent strip (creates rich warm/cool metallic & glass contrast)
  const rightPanel = new THREE.Mesh(
    new THREE.PlaneGeometry(7, 10),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 1.6, 0.85), side: THREE.DoubleSide })
  );
  rightPanel.position.set(8.5, 1.0, 2);
  rightPanel.rotation.y = -Math.PI / 2;
  envScene.add(rightPanel);

  // Subtle violet-indigo rear bounce
  const backPanel = new THREE.Mesh(
    new THREE.PlaneGeometry(14, 10),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(0.85, 0.65, 1.9), side: THREE.DoubleSide })
  );
  backPanel.position.set(0, 2, -8.5);
  envScene.add(backPanel);

  const rt = pmrem.fromScene(envScene, 0.04);
  cachedEnvMap = rt.texture;
  pmrem.dispose();
  return cachedEnvMap;
}

export function createCinematicComposer(renderer, scene, camera, width, height, bloomStrength = 0.34) {
  const composer = new EffectComposer(renderer);
  composer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  composer.setSize(width, height);

  const renderPass = new RenderPass(scene, camera);
  composer.addPass(renderPass);

  // High threshold (0.82) ensures only bright specular peaks and action-potential sparks bloom
  const bloomPass = new UnrealBloomPass(
    new THREE.Vector2(width, height),
    bloomStrength,
    0.42,
    0.82
  );
  composer.addPass(bloomPass);

  const outputPass = new OutputPass();
  composer.addPass(outputPass);

  return { composer, bloomPass };
}
