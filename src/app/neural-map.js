import { CHAMBERS, getChamberById } from "../data/chambers.js";
import { observeRevealCards } from "./cinematic-fx.js";

export function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (m) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[m]));
}

let breathTimer = null;
let audioCtx = null;
let connectionsRafId = 0;
let connectionsResizeHandler = null;

export function stopConnectionsFx() {
  if (connectionsRafId) {
    cancelAnimationFrame(connectionsRafId);
    connectionsRafId = 0;
  }
  if (connectionsResizeHandler) {
    window.removeEventListener("resize", connectionsResizeHandler);
    connectionsResizeHandler = null;
  }
}

export function stopLabTimers() {
  stopConnectionsFx();
  if (breathTimer) {
    clearInterval(breathTimer);
    breathTimer = null;
  }
}

/**
 * Renders Tab 3: Interactive Animated Synaptic Bridge Network linking all 9 Brain Chambers
 */
export function renderConnectionsView(container, state, helpers) {
  stopConnectionsFx();
  const { t, onOpenChamber, isPaused = () => false } = helpers;

  const VB_W = 420;
  const VB_H = 415;
  const cx = 210;
  const cy = 205;
  const r = 150;
  const coords = {};
  const outer = CHAMBERS.filter((c) => c.id !== "chetna");
  outer.forEach((c, i) => {
    const angle = (i / outer.length) * Math.PI * 2 - Math.PI / 2;
    coords[c.id] = {
      x: cx + Math.cos(angle) * r,
      y: cy + Math.sin(angle) * r
    };
  });
  coords.chetna = { x: cx, y: cy };

  const edges = [];
  const seenPairs = new Set();
  for (const ch of CHAMBERS) {
    const p1 = coords[ch.id];
    for (const conn of ch.connections) {
      const key = [ch.id, conn.targetId].sort().join("|");
      if (seenPairs.has(key)) continue;
      seenPairs.add(key);
      const p2 = coords[conn.targetId];
      if (!p1 || !p2) continue;
      const dx = p2.x - p1.x;
      const dy = p2.y - p1.y;
      const curveSign = edges.length % 2 === 0 ? 1 : -1;
      const ctrlX = (p1.x + p2.x) * 0.5 - dy * 0.14 * curveSign;
      const ctrlY = (p1.y + p2.y) * 0.5 + dx * 0.14 * curveSign;
      edges.push({
        a: ch.id,
        b: conn.targetId,
        p1,
        p2,
        ctrlX,
        ctrlY,
        phaseA: (edges.length * 0.19) % 1,
        phaseB: (edges.length * 0.47 + 0.5) % 1,
        speed: 0.2 + (edges.length % 4) * 0.055,
        color: getChamberById(ch.id).themeColor
      });
    }
  }

  let focusedId = state.selectedHotspot || "chetna";

  const edgesSvg = edges.map((e, idx) => {
    const d = `M ${e.p1.x.toFixed(1)} ${e.p1.y.toFixed(1)} Q ${e.ctrlX.toFixed(1)} ${e.ctrlY.toFixed(1)} ${e.p2.x.toFixed(1)} ${e.p2.y.toFixed(1)}`;
    return `
      <g class="syn-edge-group" data-edge-a="${e.a}" data-edge-b="${e.b}">
        <path class="syn-edge-base" d="${d}" />
        <path class="syn-edge-flow" d="${d}" style="--edge-delay:-${(idx * 0.35).toFixed(2)}s;" />
      </g>
    `;
  }).join("");

  const nodesSvg = CHAMBERS.map((ch) => {
    const p = coords[ch.id];
    const doneCount = ["school", "college", "master", "phd"].filter((d) =>
      state.mastered.has(`${ch.id}:${d}`)
    ).length;
    const nodeRadius = ch.id === "chetna" ? 27 : 21;
    return `
      <g class="syn-node" data-syn-node="${ch.id}" tabindex="0" role="button" aria-label="${escapeHtml(ch.title.en)}" style="transform-origin:${p.x.toFixed(1)}px ${p.y.toFixed(1)}px;--node-color:${ch.themeColor};">
        <circle class="syn-node-halo" cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${nodeRadius + 7}" />
        <circle class="syn-node-core" cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${nodeRadius}" fill="rgba(8,16,34,0.95)" stroke="${ch.themeColor}" stroke-width="${doneCount > 0 ? 2.6 : 1.7}" />
        <text x="${p.x.toFixed(1)}" y="${(p.y + 4.5).toFixed(1)}" text-anchor="middle" font-size="${ch.id === "chetna" ? 16 : 13.5}" fill="#fff">${escapeHtml(ch.badgeIcon)}</text>
        <text class="syn-node-label" x="${p.x.toFixed(1)}" y="${(p.y + (ch.id === "chetna" ? 41 : 33.5)).toFixed(1)}" text-anchor="middle" font-size="9.3" font-weight="700" fill="#dbeafe">${escapeHtml(ch.shortPin.en)}</text>
      </g>
    `;
  }).join("");

  container.innerHTML = `
    <div class="panel-max">
      <div class="section-hdr">
        <h2 tabindex="-1">${state.lang === "hi" ? "अंतः-मस्तिष्क ज्ञान सेतु" : "Neural Connections · Everything Links to Chetna"}</h2>
        <p>${state.lang === "hi"
          ? "हर विषय आपस में जीवंत नाड़ियों से जुड़ा है—किसी भी बिंदु पर एक बार टैप कर सेतु देखें, या दोबारा टैप कर अंदर प्रवेश करें।"
          : "Tap any node once to illuminate its live synaptic bridges, or tap again to enter that Chamber."}</p>
      </div>

      <div class="synapse-svg-wrap">
        <svg viewBox="0 0 ${VB_W} ${VB_H}" width="100%" class="synapse-svg" aria-label="Synaptic Chamber Network Graph">
          <defs>
            <radialGradient id="syn-core-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="rgba(56, 242, 255, 0.24)" />
              <stop offset="55%" stop-color="rgba(244, 196, 101, 0.08)" />
              <stop offset="100%" stop-color="rgba(5, 7, 12, 0)" />
            </radialGradient>
          </defs>
          <circle cx="${cx}" cy="${cy}" r="185" fill="url(#syn-core-glow)" />
          <g class="syn-orbit-group">
            <circle class="syn-orbit syn-orbit-outer" cx="${cx}" cy="${cy}" r="176" />
            <circle class="syn-orbit syn-orbit-mid" cx="${cx}" cy="${cy}" r="112" />
            <circle class="syn-orbit syn-orbit-inner" cx="${cx}" cy="${cy}" r="54" />
          </g>
          ${edgesSvg}
          ${nodesSvg}
        </svg>
        <canvas id="connections-pulse-canvas" class="synapse-fx-canvas" aria-hidden="true"></canvas>
      </div>

      <div class="stage-callout synapse-callout" id="synapse-callout" role="region" aria-live="polite">
        <div class="callout-text">
          <span class="callout-region" id="syn-callout-region"></span>
          <strong class="callout-title" id="syn-callout-title"></strong>
          <div class="syn-callout-desc" id="syn-callout-desc"></div>
        </div>
        <button type="button" class="callout-cta" id="syn-enter-btn">
          <span>${state.lang === "hi" ? "प्रवेश करें →" : "Enter →"}</span>
        </button>
      </div>

      <div class="zone-label">${state.lang === "hi" ? "प्रमुख अंतर-विषयक सेतु" : "Key Cross-Disciplinary Bridges"}</div>
      <div class="bridges-row">
        ${CHAMBERS.map((ch) => `
          <button type="button" class="bridge-jump-btn reveal-item" data-bridge-id="${ch.id}" data-open-chamber="${ch.id}">
            <div style="font-size:0.74rem;color:${ch.themeColor};font-weight:700;">${escapeHtml(ch.badgeIcon)} ${escapeHtml(t(ch.shortPin))}</div>
            <div style="font-size:0.77rem;color:var(--text-dim);margin-top:0.2rem;">${escapeHtml(t(ch.connections[0].reason))}</div>
          </button>
        `).join("")}
      </div>
    </div>
  `;

  function getNeighbors(id) {
    const set = new Set([id]);
    edges.forEach((e) => {
      if (e.a === id) set.add(e.b);
      if (e.b === id) set.add(e.a);
    });
    return set;
  }

  function updateFocusVisuals(animateCallout = false) {
    const neighbors = getNeighbors(focusedId);
    const ch = getChamberById(focusedId);

    container.querySelectorAll(".syn-edge-group").forEach((g) => {
      const active = g.dataset.edgeA === focusedId || g.dataset.edgeB === focusedId;
      g.classList.toggle("is-active", active);
      g.classList.toggle("is-dim", !active);
    });

    container.querySelectorAll(".syn-node").forEach((node) => {
      const nid = node.dataset.synNode;
      node.classList.toggle("is-selected", nid === focusedId);
      node.classList.toggle("is-neighbor", nid !== focusedId && neighbors.has(nid));
      node.classList.toggle("is-dim", !neighbors.has(nid));
    });

    container.querySelectorAll("[data-bridge-id]").forEach((card) => {
      const bid = card.dataset.bridgeId;
      card.classList.toggle("is-connected-bridge", neighbors.has(bid));
    });

    const regionEl = document.getElementById("syn-callout-region");
    const titleEl = document.getElementById("syn-callout-title");
    const descEl = document.getElementById("syn-callout-desc");
    if (regionEl) regionEl.textContent = `${String(ch.order).padStart(2, "0")} · ${t(ch.regionName)} · ${neighbors.size - 1} ${state.lang === "hi" ? "सेतु" : "BRIDGES"}`;
    if (titleEl) titleEl.textContent = t(ch.title);
    if (descEl) descEl.textContent = t(ch.connections[0].reason);

    if (animateCallout && !isPaused()) {
      const callout = document.getElementById("synapse-callout");
      callout?.animate?.(
        [{ transform: "translateY(4px)", opacity: 0.72 }, { transform: "translateY(0)", opacity: 1 }],
        { duration: 240, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
      );
    }
  }

  updateFocusVisuals(false);

  container.querySelectorAll("[data-syn-node]").forEach((node) => {
    const activate = () => {
      const id = node.dataset.synNode;
      if (focusedId === id) {
        onOpenChamber(id);
      } else {
        focusedId = id;
        updateFocusVisuals(true);
      }
    };
    node.addEventListener("click", activate);
    node.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        activate();
      }
    });
  });

  document.getElementById("syn-enter-btn")?.addEventListener("click", () => {
    onOpenChamber(focusedId);
  });

  container.querySelectorAll("[data-open-chamber]").forEach((el) => {
    el.addEventListener("click", () => onOpenChamber(el.dataset.openChamber));
  });

  observeRevealCards(container);

  // Live Canvas Synaptic Photon Packets + Chetna Pulse Waves
  const canvas = document.getElementById("connections-pulse-canvas");
  if (canvas) {
    const resizeCanvas = () => {
      const wrap = canvas.parentElement;
      if (!wrap) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = wrap.clientWidth || 340;
      const h = wrap.clientHeight || 336;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
    };
    resizeCanvas();
    requestAnimationFrame(resizeCanvas);
    connectionsResizeHandler = resizeCanvas;
    window.addEventListener("resize", resizeCanvas);

    const quadPt = (p1, cx0, cy0, p2, s) => {
      const inv = 1 - s;
      return {
        x: inv * inv * p1.x + 2 * inv * s * cx0 + s * s * p2.x,
        y: inv * inv * p1.y + 2 * inv * s * cy0 + s * s * p2.y
      };
    };

    let lastTs = performance.now();
    let wasCleared = false;
    const drawFrame = (now) => {
      if (!document.body.contains(canvas)) {
        stopConnectionsFx();
        return;
      }
      connectionsRafId = requestAnimationFrame(drawFrame);
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;

      const ctx = canvas.getContext("2d");
      if (!ctx || canvas.width === 0 || canvas.height === 0) return;

      if (isPaused()) {
        if (!wasCleared) {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          wasCleared = true;
        }
        return;
      }
      wasCleared = false;

      const w = canvas.width;
      const h = canvas.height;
      const sx = w / VB_W;
      const sy = h / VB_H;
      const scale = Math.min(sx, sy);
      ctx.clearRect(0, 0, w, h);

      // Gentle core radial wave from focused node (slow, calm < 0.5 Hz)
      const fPt = coords[focusedId] || coords.chetna;
      const ringPhase = (now * 0.00055) % 1;
      const ringR = (24 + ringPhase * 34) * scale;
      ctx.strokeStyle = `rgba(56, 242, 255, ${(1 - ringPhase) * 0.42})`;
      ctx.lineWidth = 1.3 * scale;
      ctx.beginPath();
      ctx.arc(fPt.x * sx, fPt.y * sy, ringR, 0, Math.PI * 2);
      ctx.stroke();

      // Traveling photon packets along curved quadratic bridges
      for (const e of edges) {
        const isActive = e.a === focusedId || e.b === focusedId;
        const speedMul = isActive ? 1.45 : 0.72;
        e.phaseA = (e.phaseA + dt * e.speed * speedMul) % 1;
        e.phaseB = (e.phaseB - dt * e.speed * speedMul * 0.8 + 1) % 1;

        const pts = isActive ? [e.phaseA, e.phaseB] : [e.phaseA];
        for (let i = 0; i < pts.length; i++) {
          const p = quadPt(e.p1, e.ctrlX, e.ctrlY, e.p2, pts[i]);
          const px = p.x * sx;
          const py = p.y * sy;
          const radius = (isActive ? 7.5 : 4.6) * scale;
          const g = ctx.createRadialGradient(px, py, 0, px, py, radius);
          g.addColorStop(0, isActive ? "rgba(255,255,255,0.96)" : "rgba(244,196,101,0.7)");
          g.addColorStop(0.4, isActive ? "rgba(56,242,255,0.78)" : "rgba(56,242,255,0.34)");
          g.addColorStop(1, "rgba(0,0,0,0)");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(px, py, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };
    connectionsRafId = requestAnimationFrame(drawFrame);
  }
}

/**
 * Renders Tab 4: Mind Lab (Stroop Cognitive Conflict + Breath/Vagal Pacer + Progress Telemetry)
 */
export function renderMindLabView(container, state, helpers) {
  stopLabTimers();
  const { onOpenChamber } = helpers;

  const totalMilestones = CHAMBERS.length * 4;
  const completedCount = state.mastered.size;
  const rankLabel =
    completedCount >= 30
      ? "PhD Scientist / Rishi"
      : completedCount >= 18
      ? "Master / Researcher"
      : completedCount >= 8
      ? "College / Acharya"
      : "School / Gurukul Explorer";

  container.innerHTML = `
    <div class="panel-max">
      <div class="section-hdr">
        <h2 tabindex="-1">${state.lang === "hi" ? "मन प्रयोगशाला · लाइव प्रयोग" : "Mind Lab · Live Cognitive & Breath Experiments"}</h2>
        <p>${state.lang === "hi"
          ? "पढ़ने के साथ-साथ स्वयं पर प्रयोग करें: ध्यान-संघर्ष परीक्षण और वेगस श्वास लय।"
          : "Experience neuroscience & Vedantic stillness directly inside yourself."}</p>
      </div>

      <!-- MASTERY TELEMETRY -->
      <div class="lab-card">
        <div class="plate-label">YOUR EPISTEMIC JOURNEY</div>
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;">
          <div>
            <div style="font-size:1.1rem;font-weight:800;color:var(--accent-cyan);">${completedCount} / ${totalMilestones} Milestones</div>
            <div style="font-size:0.8rem;color:var(--text-dim);">Current Rank: <strong style="color:var(--accent-gold);">${rankLabel}</strong></div>
          </div>
          <button type="button" class="mv-pill-btn" id="lab-jump-chetna">✦ Enter Chetna Chamber</button>
        </div>
      </div>

      <!-- STROOP COGNITIVE CONFLICT LAB -->
      <div class="lab-card">
        <div class="plate-label">EXPERIMENT 01 · SYSTEM 1 VS SYSTEM 2 (STROOP TEST)</div>
        <p style="margin:0;font-size:0.82rem;color:var(--text-dim);">Tap the <strong>INK COLOR</strong>—not the written word! Feel your Prefrontal Cortex &amp; ACC fighting fast automatic reading.</p>
        <div id="stroop-word" class="stroop-word">READY</div>
        <div id="stroop-status" style="font-size:0.78rem;color:var(--text-dim);text-align:center;">Tap Start Trial to measure your reaction time (ms).</div>
        <div class="stroop-btns" id="stroop-controls">
          <button type="button" class="mv-pill-btn" data-stroop-color="cyan" style="justify-content:center;border-color:#0891b2;color:#0891b2;">Cyan / नीला</button>
          <button type="button" class="mv-pill-btn" data-stroop-color="amber" style="justify-content:center;border-color:#d97706;color:#d97706;">Amber / पीला</button>
          <button type="button" class="mv-pill-btn" data-stroop-color="emerald" style="justify-content:center;border-color:#059669;color:#059669;">Green / हरा</button>
          <button type="button" class="mv-pill-btn" data-stroop-color="coral" style="justify-content:center;border-color:#ea580c;color:#ea580c;">Coral / लाल</button>
        </div>
        <button type="button" id="stroop-start" class="mv-cta-btn" style="padding:0.58rem;">▶ New Stroop Trial</button>
      </div>

      <!-- VAGAL BREATH & ALPHA-THETA PACER -->
      <div class="lab-card">
        <div class="plate-label">EXPERIMENT 02 · PRANAYAMA &amp; ALPHA WAVE PACER</div>
        <p style="margin:0;font-size:0.82rem;color:var(--text-dim);">4s Inhale · 4s Hold · 6s Slow Exhale stimulates the Vagus Nerve &amp; raises Alpha (10 Hz) coherence.</p>
        <div id="breath-circle" class="breath-circle">Tap Start</div>
        <div style="display:flex;gap:0.5rem;justify-content:center;flex-wrap:wrap;">
          <button type="button" id="breath-toggle" class="mv-pill-btn">▶ Start Breath Pacer</button>
          <button type="button" id="tone-toggle" class="mv-pill-btn" aria-pressed="false">🎵 432 Hz Subtle Drone (Off)</button>
        </div>
      </div>
    </div>
  `;

  document.getElementById("lab-jump-chetna")?.addEventListener("click", () => onOpenChamber("chetna"));

  // Stroop logic
  const palette = [
    { id: "cyan", hex: "#38f2ff", label: "CYAN" },
    { id: "amber", hex: "#ffc857", label: "AMBER" },
    { id: "emerald", hex: "#34d399", label: "GREEN" },
    { id: "coral", hex: "#ff8f5a", label: "CORAL" }
  ];
  let activeAnswer = null;
  let trialStart = 0;
  const wordEl = document.getElementById("stroop-word");
  const statusEl = document.getElementById("stroop-status");

  function nextTrial() {
    const wordPick = palette[Math.floor(Math.random() * palette.length)];
    let colorPick = palette[Math.floor(Math.random() * palette.length)];
    if (colorPick.id === wordPick.id) {
      colorPick = palette[(palette.indexOf(wordPick) + 1) % palette.length];
    }
    activeAnswer = colorPick.id;
    wordEl.textContent = wordPick.label;
    wordEl.style.color = colorPick.hex;
    trialStart = performance.now();
    statusEl.textContent = "Tap the INK color quickly!";
  }

  document.getElementById("stroop-start")?.addEventListener("click", nextTrial);
  document.getElementById("stroop-controls")?.querySelectorAll("[data-stroop-color]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!activeAnswer) return;
      const ms = Math.round(performance.now() - trialStart);
      if (btn.dataset.stroopColor === activeAnswer) {
        statusEl.innerHTML = `<span style="color:#34d399;">✓ Correct in ${ms} ms!</span> That delay is your ACC resolving System 1 vs. System 2 conflict.`;
      } else {
        statusEl.innerHTML = `<span style="color:#ff8f5a;">✗ Tricked by automatic reading (${ms} ms)!</span> Try again.`;
      }
      activeAnswer = null;
    });
  });

  // Breath pacer logic
  const circle = document.getElementById("breath-circle");
  const breathBtn = document.getElementById("breath-toggle");
  let running = false;
  let sec = 0;

  breathBtn?.addEventListener("click", () => {
    running = !running;
    if (!running) {
      stopLabTimers();
      breathBtn.textContent = "▶ Start Breath Pacer";
      circle.textContent = "Paused";
      circle.style.transform = "scale(1)";
      return;
    }
    breathBtn.textContent = "⏸ Pause Breath";
    sec = 0;
    const tick = () => {
      const cyc = sec % 14;
      if (cyc < 4) {
        circle.textContent = `Inhale\n${4 - cyc}s`;
        circle.style.transform = "scale(1.26)";
      } else if (cyc < 8) {
        circle.textContent = `Hold\n${8 - cyc}s`;
        circle.style.transform = "scale(1.26)";
      } else {
        circle.textContent = `Exhale\n${14 - cyc}s`;
        circle.style.transform = "scale(0.86)";
      }
      sec++;
    };
    tick();
    breathTimer = setInterval(tick, 1000);
  });

  // Optional gentle 432 Hz ambient tone
  let osc = null;
  let gain = null;
  const toneBtn = document.getElementById("tone-toggle");
  toneBtn?.addEventListener("click", () => {
    const active = toneBtn.getAttribute("aria-pressed") === "true";
    if (!active) {
      try {
        audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
        osc = audioCtx.createOscillator();
        gain = audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.value = 136.1; // Calm Om/earth harmonic frequency
        gain.gain.value = 0.04;
        osc.connect(gain).connect(audioCtx.destination);
        osc.start();
        toneBtn.setAttribute("aria-pressed", "true");
        toneBtn.textContent = "🎵 136.1 Hz Harmonic (On)";
      } catch {}
    } else {
      try {
        osc?.stop();
        osc = null;
      } catch {}
      toneBtn.setAttribute("aria-pressed", "false");
      toneBtn.textContent = "🎵 136.1 Hz Harmonic (Off)";
    }
  });
}
