import { CHAMBERS } from "../data/chambers.js";

export function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (m) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[m]));
}

/**
 * Renders Tab 3: Interactive Synaptic Bridge Network linking all 9 Brain Chambers
 */
export function renderConnectionsView(container, state, helpers) {
  const { t, onOpenChamber } = helpers;

  // Arrange 8 outer chambers around Chetna (center)
  const cx = 210;
  const cy = 205;
  const r = 152;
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

  const linesSvg = [];
  const seenPairs = new Set();
  for (const ch of CHAMBERS) {
    const p1 = coords[ch.id];
    for (const conn of ch.connections) {
      const key = [ch.id, conn.targetId].sort().join("|");
      if (seenPairs.has(key)) continue;
      seenPairs.add(key);
      const p2 = coords[conn.targetId];
      if (!p1 || !p2) continue;
      linesSvg.push(
        `<line x1="${p1.x.toFixed(1)}" y1="${p1.y.toFixed(1)}" x2="${p2.x.toFixed(1)}" y2="${p2.y.toFixed(1)}" stroke="rgba(56,242,255,0.28)" stroke-width="1.6" />`
      );
    }
  }

  const nodesSvg = CHAMBERS.map((ch) => {
    const p = coords[ch.id];
    const doneCount = ["school", "college", "master", "phd"].filter((d) =>
      state.mastered.has(`${ch.id}:${d}`)
    ).length;
    return `
      <g class="syn-node" data-open-chamber="${ch.id}" style="cursor:pointer;">
        <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${ch.id === "chetna" ? 28 : 22}" fill="rgba(8,16,34,0.94)" stroke="${ch.themeColor}" stroke-width="${doneCount > 0 ? 2.6 : 1.6}" />
        <text x="${p.x.toFixed(1)}" y="${(p.y + 4).toFixed(1)}" text-anchor="middle" font-size="14" fill="#fff">${escapeHtml(ch.badgeIcon)}</text>
        <text x="${p.x.toFixed(1)}" y="${(p.y + (ch.id === "chetna" ? 41 : 34)).toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dbeafe">${escapeHtml(ch.shortPin.en)}</text>
      </g>
    `;
  }).join("");

  container.innerHTML = `
    <div class="panel-max">
      <div class="section-hdr">
        <h2 tabindex="-1">${state.lang === "hi" ? "अंतः-मस्तिष्क ज्ञान सेतु" : "Neural Connections · Everything Links to Chetna"}</h2>
        <p>${state.lang === "hi"
          ? "हर विषय आपस में जुड़ा है—किसी भी बिंदु पर टैप करें और उसके भीतर प्रवेश करें।"
          : "Every topic connects across brain layers: Neuroscience ↔ Psychology ↔ Subconscious ↔ Mann ↔ Upanishads ↔ Quantum ↔ Philosophy ↔ Chetna. Tap any node to dive inside."}</p>
      </div>

      <div class="synapse-svg-wrap">
        <svg viewBox="0 0 420 415" width="100%" aria-label="Synaptic Chamber Network Graph">
          ${linesSvg.join("")}
          ${nodesSvg}
        </svg>
      </div>

      <div class="zone-label">${state.lang === "hi" ? "प्रमुख अंतर-विषयक सेतु" : "Key Cross-Disciplinary Bridges"}</div>
      <div class="bridges-row">
        ${CHAMBERS.map((ch) => `
          <button type="button" class="bridge-jump-btn" data-open-chamber="${ch.id}">
            <div style="font-size:0.74rem;color:${ch.themeColor};font-weight:700;">${escapeHtml(ch.badgeIcon)} ${escapeHtml(t(ch.shortPin))}</div>
            <div style="font-size:0.77rem;color:var(--text-dim);margin-top:0.2rem;">${escapeHtml(t(ch.connections[0].reason))}</div>
          </button>
        `).join("")}
      </div>
    </div>
  `;

  container.querySelectorAll("[data-open-chamber]").forEach((el) => {
    el.addEventListener("click", () => onOpenChamber(el.dataset.openChamber));
  });
}

/**
 * Renders Tab 4: Mind Lab (Stroop Cognitive Conflict + Breath/Vagal Pacer + Progress Telemetry)
 */
let breathTimer = null;
let audioCtx = null;

export function stopLabTimers() {
  if (breathTimer) {
    clearInterval(breathTimer);
    breathTimer = null;
  }
}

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
