/**
 * MindVerse Cinematic FX Engine
 * - Sagittal Brain Codex live synaptic impulse arcs & active-hotspot sonar waves
 * - Subtle Obsidian atmospheric micro-motes (auto-pauses in Paper mode or reduced-motion)
 * - IntersectionObserver cascade reveal for Depth Descent & Chamber plates
 */

const TRACT_LINKS = [
  ["neuroscience", "mann"],
  ["mann", "psychology"],
  ["psychology", "subconscious"],
  ["philosophy", "neuroscience"],
  ["philosophy", "chetna"],
  ["mann", "upanishads"],
  ["upanishads", "chetna"],
  ["upanishads", "quantum"],
  ["quantum", "brainwaves"],
  ["subconscious", "brainwaves"]
];

export function createCinematicController({
  sagittalCanvas,
  ambientCanvas,
  hotspots,
  getSelectedId,
  isPaused
}) {
  let rafId = 0;
  let disposed = false;

  const hotspotMap = Object.fromEntries(
    hotspots.map((h) => [
      h.id,
      { x: parseFloat(h.x) / 100, y: parseFloat(h.y) / 100 }
    ])
  );

  // Build smooth quadratic arcs between brain regions
  const tracts = TRACT_LINKS.map(([a, b], idx) => {
    const pA = hotspotMap[a];
    const pB = hotspotMap[b];
    if (!pA || !pB) return null;
    const midX = (pA.x + pB.x) * 0.5 + (idx % 2 === 0 ? 0.03 : -0.03);
    const midY = (pA.y + pB.y) * 0.5 - 0.04;
    return {
      a,
      b,
      pA,
      pB,
      midX,
      midY,
      phase: (idx * 0.23) % 1,
      speed: 0.22 + (idx % 3) * 0.08,
      color: idx % 2 === 0 ? "#38f2ff" : "#f4c465"
    };
  }).filter(Boolean);

  // Ambient drifting motes
  const motes = Array.from({ length: 28 }, (_, i) => ({
    x: Math.random(),
    y: Math.random(),
    vx: (Math.random() - 0.5) * 0.00018,
    vy: -0.00012 - Math.random() * 0.0002,
    r: 1.1 + (i % 3) * 0.75,
    alpha: 0.14 + Math.random() * 0.25,
    gold: i % 3 === 0
  }));

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (sagittalCanvas && sagittalCanvas.parentElement) {
      const w = sagittalCanvas.parentElement.clientWidth || 340;
      const h = sagittalCanvas.parentElement.clientHeight || 255;
      sagittalCanvas.width = Math.floor(w * dpr);
      sagittalCanvas.height = Math.floor(h * dpr);
    }
    if (ambientCanvas && ambientCanvas.parentElement) {
      const w = ambientCanvas.parentElement.clientWidth || 390;
      const h = ambientCanvas.parentElement.clientHeight || 800;
      ambientCanvas.width = Math.floor(w * dpr);
      ambientCanvas.height = Math.floor(h * dpr);
    }
  }

  function quadPoint(pA, midX, midY, pB, t) {
    const inv = 1 - t;
    return {
      x: inv * inv * pA.x + 2 * inv * t * midX + t * t * pB.x,
      y: inv * inv * pA.y + 2 * inv * t * midY + t * t * pB.y
    };
  }

  let lastTime = performance.now();
  function frame(now) {
    if (disposed) return;
    rafId = requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    if (isPaused()) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    // 1. Sagittal Brain live synaptic impulse arcs
    if (sagittalCanvas && sagittalCanvas.offsetParent !== null) {
      const ctx = sagittalCanvas.getContext("2d");
      const w = sagittalCanvas.width;
      const h = sagittalCanvas.height;
      ctx.clearRect(0, 0, w, h);

      const selectedId = getSelectedId();
      const selPt = hotspotMap[selectedId];

      // Subtle glowing neural paths & traveling action-potential sparks
      for (const tr of tracts) {
        tr.phase = (tr.phase + dt * tr.speed) % 1;
        const isConnected = tr.a === selectedId || tr.b === selectedId;

        ctx.beginPath();
        ctx.moveTo(tr.pA.x * w, tr.pA.y * h);
        ctx.quadraticCurveTo(tr.midX * w, tr.midY * h, tr.pB.x * w, tr.pB.y * h);
        ctx.strokeStyle = isConnected ? "rgba(56, 242, 255, 0.34)" : "rgba(244, 196, 101, 0.11)";
        ctx.lineWidth = (isConnected ? 1.5 : 0.85) * dpr;
        ctx.stroke();

        // Traveling pulse spark along curve
        const pt = quadPoint(tr.pA, tr.midX, tr.midY, tr.pB, tr.phase);
        const rad = (isConnected ? 10 : 6) * dpr;
        const g = ctx.createRadialGradient(pt.x * w, pt.y * h, 0, pt.x * w, pt.y * h, rad);
        g.addColorStop(0, "rgba(255, 255, 255, 0.95)");
        g.addColorStop(0.35, isConnected ? "rgba(56, 242, 255, 0.72)" : "rgba(244, 196, 101, 0.45)");
        g.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(pt.x * w, pt.y * h, rad, 0, Math.PI * 2);
        ctx.fill();
      }

      // Soft sonar pulse ring around currently selected anatomical hotspot
      if (selPt) {
        const pulse = (now * 0.00085) % 1;
        const r = (12 + pulse * 26) * dpr;
        ctx.strokeStyle = `rgba(56, 242, 255, ${(1 - pulse) * 0.65})`;
        ctx.lineWidth = 1.4 * dpr;
        ctx.beginPath();
        ctx.arc(selPt.x * w, selPt.y * h, r, 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    // 2. Ambient obsidian neural dust
    if (ambientCanvas && document.documentElement.dataset.theme !== "paper") {
      const ctx = ambientCanvas.getContext("2d");
      const w = ambientCanvas.width;
      const h = ambientCanvas.height;
      ctx.clearRect(0, 0, w, h);

      for (const m of motes) {
        m.x += m.vx;
        m.y += m.vy;
        if (m.y < -0.02) m.y = 1.02;
        if (m.x < -0.02) m.x = 1.02;
        if (m.x > 1.02) m.x = -0.02;

        ctx.fillStyle = m.gold
          ? `rgba(244, 196, 101, ${m.alpha})`
          : `rgba(56, 242, 255, ${m.alpha})`;
        ctx.beginPath();
        ctx.arc(m.x * w, m.y * h, m.r * dpr, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (ambientCanvas) {
      const ctx = ambientCanvas.getContext("2d");
      ctx.clearRect(0, 0, ambientCanvas.width, ambientCanvas.height);
    }
  }

  resize();
  rafId = requestAnimationFrame(frame);
  window.addEventListener("resize", resize);

  return {
    resize,
    dispose() {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    }
  };
}

/**
 * Observes scroll-in cards and smoothly reveals them with staggered timing
 */
export function observeRevealCards(container) {
  const cards = container.querySelectorAll(".reveal-item");
  if (!cards.length) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || !("IntersectionObserver" in window)) {
    cards.forEach((c) => c.classList.add("is-visible"));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -18px 0px" }
  );

  cards.forEach((c, idx) => {
    c.style.setProperty("--stagger", `${Math.min(idx, 6) * 45}ms`);
    io.observe(c);
  });
}
