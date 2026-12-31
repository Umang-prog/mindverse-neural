/**
 * MindVerse Interactive 2D Scientific Simulators
 * Precision HTML5 Canvas & SVG labs tailored to each of the 9 chambers—
 * lightweight, razor-sharp at 60fps on Android, and deeply educational.
 */

export function mountChamberSimulator(chamberId, mountEl, lang = "dual") {
  let rafId = 0;
  let disposed = false;

  const isHi = lang === "hi";
  const pick = (en, hi) => (isHi ? hi : lang === "en" ? en : `${en} · ${hi}`);

  function setupCanvas(heightPx = 175) {
    const canvas = document.createElement("canvas");
    canvas.className = "sim-canvas";
    canvas.style.width = "100%";
    canvas.style.height = `${heightPx}px`;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      const w = Math.max(260, mountEl.clientWidth - 24);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(heightPx * dpr);
    };
    resize();
    return { canvas, ctx: canvas.getContext("2d"), dpr, resize };
  }

  mountEl.innerHTML = "";

  /* 1. NEUROSCIENCE: Hodgkin-Huxley Action Potential Oscilloscope & Myelin Velocity */
  if (chamberId === "neuroscience") {
    let myelin = 1.0;
    let spikeProgress = -1;
    mountEl.innerHTML = `
      <div class="sim-hdr">
        <span class="plate-label">INTERACTIVE LAB · ACTION POTENTIAL (-70 mV → +40 mV)</span>
        <span id="sim-neuro-readout" class="sim-telemetry">Speed: 64 m/s · Resting: -70 mV</span>
      </div>
      <div id="sim-canvas-host"></div>
      <div class="sim-controls">
        <button type="button" id="sim-fire-btn" class="mv-pill-btn">⚡ ${pick("Fire Action Potential", "तंत्रिका आवेग भेजें")}</button>
        <label class="sim-range-wrap">
          <span>${pick("Myelin", "माइलिन")}</span>
          <input type="range" id="sim-myelin" min="0.2" max="1.8" step="0.05" value="1.0" />
        </label>
      </div>
    `;
    const { canvas, ctx, dpr, resize } = setupCanvas(168);
    document.getElementById("sim-canvas-host").appendChild(canvas);
    const readout = document.getElementById("sim-neuro-readout");

    document.getElementById("sim-fire-btn").onclick = () => { spikeProgress = 0; };
    document.getElementById("sim-myelin").oninput = (e) => {
      myelin = parseFloat(e.target.value);
      const speed = Math.round(2 + Math.pow(myelin, 2) * 38);
      readout.textContent = `Speed: ${speed} m/s · Threshold: -55 mV`;
    };

    const draw = (now) => {
      if (disposed) return;
      rafId = requestAnimationFrame(draw);
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // Gridlines
      ctx.strokeStyle = "rgba(148, 163, 184, 0.14)";
      ctx.lineWidth = 1 * dpr;
      for (const frac of [0.25, 0.5, 0.78]) {
        ctx.beginPath();
        ctx.moveTo(0, h * frac);
        ctx.lineTo(w, h * frac);
        ctx.stroke();
      }

      // Labels
      ctx.fillStyle = "rgba(156, 178, 207, 0.75)";
      ctx.font = `${10 * dpr}px monospace`;
      ctx.fillText("+40 mV", 8 * dpr, h * 0.22);
      ctx.fillText("-55 mV Threshold", 8 * dpr, h * 0.58);
      ctx.fillText("-70 mV Rest", 8 * dpr, h * 0.86);

      if (spikeProgress >= 0) {
        spikeProgress += 0.015 * (0.45 + myelin * 0.75);
        if (spikeProgress > 1.15) spikeProgress = -1;
      }
      const activePos = spikeProgress >= 0 ? spikeProgress : ((now * 0.00028 * (0.5 + myelin * 0.5)) % 1.1);

      // Draw traveling Action Potential waveform
      ctx.beginPath();
      for (let x = 0; x <= w; x += 2 * dpr) {
        const u = x / w;
        const d = (u - activePos) * 14;
        let mv = 0;
        if (d > -1.2 && d < 2.2) {
          // Sharp depolarization peak + brief hyperpolarization undershoot
          mv = Math.exp(-d * d * 2.8) * 1.05 - Math.exp(-(d - 0.9) * (d - 0.9) * 2.4) * 0.22;
        }
        const y = h * 0.78 - mv * (h * 0.55);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = "#38f2ff";
      ctx.lineWidth = 2.4 * dpr;
      ctx.stroke();

      // Peak dot
      const px = activePos * w;
      const py = h * 0.78 - 1.05 * (h * 0.55);
      ctx.fillStyle = "#ffc857";
      ctx.beginPath();
      ctx.arc(px, py, 4.5 * dpr, 0, Math.PI * 2);
      ctx.fill();
    };
    rafId = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    return () => { disposed = true; cancelAnimationFrame(rafId); window.removeEventListener("resize", resize); };
  }

  /* 2. PSYCHOLOGY: Amygdala Arousal vs. Memory Consolidation Curve */
  if (chamberId === "psychology") {
    let stress = 0.25;
    let sleep = 0.75;
    mountEl.innerHTML = `
      <div class="sim-hdr">
        <span class="plate-label">INTERACTIVE LAB · YERKES-DODSON &amp; MEMORY CONSOLIDATION</span>
        <span id="sim-psy-readout" class="sim-telemetry">Retention: 82% · Calm Focus</span>
      </div>
      <div id="sim-canvas-host"></div>
      <div class="sim-controls">
        <label class="sim-range-wrap">
          <span>${pick("Amygdala Stress", "तनाव")}</span>
          <input type="range" id="sim-stress" min="0" max="1" step="0.05" value="0.25" />
        </label>
        <label class="sim-range-wrap">
          <span>${pick("Sleep Replay", "निद्रा स्मृति")}</span>
          <input type="range" id="sim-sleep" min="0.1" max="1" step="0.05" value="0.75" />
        </label>
      </div>
    `;
    const { canvas, ctx, dpr, resize } = setupCanvas(162);
    document.getElementById("sim-canvas-host").appendChild(canvas);
    const readout = document.getElementById("sim-psy-readout");

    const updateReadout = () => {
      const yerkes = Math.exp(-Math.pow((stress - 0.38) * 2.2, 2));
      const ret = Math.round((0.28 + 0.45 * sleep + 0.27 * yerkes) * 100);
      const stateTxt = stress > 0.72 ? "Amygdala Hijack" : stress < 0.2 ? "Low Alertness" : "Optimal Flow";
      readout.textContent = `Retention: ${Math.min(99, ret)}% · ${stateTxt}`;
    };
    document.getElementById("sim-stress").oninput = (e) => { stress = parseFloat(e.target.value); updateReadout(); };
    document.getElementById("sim-sleep").oninput = (e) => { sleep = parseFloat(e.target.value); updateReadout(); };

    const draw = () => {
      if (disposed) return;
      rafId = requestAnimationFrame(draw);
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      ctx.strokeStyle = "rgba(148,163,184,0.14)";
      ctx.lineWidth = 1 * dpr;
      ctx.beginPath();
      ctx.moveTo(0, h * 0.85);
      ctx.lineTo(w, h * 0.85);
      ctx.stroke();

      // Unconsolidated forgetting curve (dashed)
      ctx.setLineDash([4 * dpr, 4 * dpr]);
      ctx.beginPath();
      for (let x = 0; x <= w; x += 4 * dpr) {
        const t = x / w;
        const y = h * 0.85 - Math.exp(-t * 3.4) * (h * 0.68);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = "rgba(255,143,90,0.45)";
      ctx.stroke();
      ctx.setLineDash([]);

      // Consolidated curve
      const decay = 3.2 - sleep * 2.4 + Math.max(0, stress - 0.5) * 1.4;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 3 * dpr) {
        const t = x / w;
        const y = h * 0.85 - Math.exp(-t * Math.max(0.35, decay)) * (h * 0.72);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = "#38f2ff";
      ctx.lineWidth = 2.5 * dpr;
      ctx.stroke();

      ctx.fillStyle = "rgba(226,232,240,0.75)";
      ctx.font = `${10 * dpr}px sans-serif`;
      ctx.fillText("100% Memory", 8 * dpr, h * 0.16);
      ctx.fillText("Time (Hours → Weeks)", w - 125 * dpr, h * 0.94);
    };
    rafId = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    return () => { disposed = true; cancelAnimationFrame(rafId); window.removeEventListener("resize", resize); };
  }

  /* 3. SUBCONSCIOUS: 5% Conscious vs 95% Deep Habit Loop Scanner */
  if (chamberId === "subconscious") {
    let stageIdx = 0;
    const stages = [
      { k: "01 · Cue (संकेत)", d: "Sensory or emotional trigger hits before conscious thought notices." },
      { k: "02 · Basal Ganglia Routine", d: "Automated Saṃskāra habit executes silently below awareness." },
      { k: "03 · Dopamine / Relief Reward", d: "Reinforces neural groove—unless witnessed by Sākṣī." }
    ];
    mountEl.innerHTML = `
      <div class="sim-hdr">
        <span class="plate-label">INTERACTIVE LAB · 5% CONSCIOUS VS 95% SUBCONSCIOUS</span>
        <span class="sim-telemetry">Conscious: ~40 bits/s · Subconscious: ~11M bits/s</span>
      </div>
      <div class="depth-bar-visual">
        <div class="depth-tip-seg">5% Conscious Spotlight</div>
        <div class="depth-sub-seg">95% Subconscious Engine (Autonomic · Habits · Dreams · Saṃskāras)</div>
      </div>
      <div class="sim-pills-row" id="sub-loop-pills">
        ${stages.map((s, i) => `<button type="button" class="mv-pill-btn ${i === 0 ? "is-active" : ""}" data-sub-idx="${i}">${s.k}</button>`).join("")}
      </div>
      <p id="sub-loop-desc" class="sim-note">${stages[0].d}</p>
    `;
    const desc = document.getElementById("sub-loop-desc");
    mountEl.querySelectorAll("[data-sub-idx]").forEach((btn) => {
      btn.onclick = () => {
        stageIdx = Number(btn.dataset.subIdx);
        mountEl.querySelectorAll("[data-sub-idx]").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        desc.textContent = stages[stageIdx].d;
      };
    });
    return () => {};
  }

  /* 4. MANN: Antahkarana 4-Stage Impulse Flow Simulator */
  if (chamberId === "mann") {
    let stillness = 0.65;
    mountEl.innerHTML = `
      <div class="sim-hdr">
        <span class="plate-label">INTERACTIVE LAB · ANTAHKARANA DECISION PIPELINE</span>
        <span id="sim-mann-state" class="sim-telemetry">Mode: Sthira (Clear Buddhi)</span>
      </div>
      <div class="mann-flow-grid" id="mann-flow-grid">
        <div class="mann-node"><strong>1. Manas</strong><span>Impulse</span></div>
        <div class="mann-arrow">→</div>
        <div class="mann-node"><strong>2. Ahaṅkāra</strong><span>"Me/Mine"</span></div>
        <div class="mann-arrow">→</div>
        <div class="mann-node is-highlight"><strong>3. Buddhi</strong><span id="mann-buddhi-out">Wise Discernment</span></div>
      </div>
      <div class="sim-controls">
        <label class="sim-range-wrap" style="flex:1;">
          <span>${pick("Restless (Chanchal) ↔ Still (Sthira)", "चंचल ↔ स्थिर")}</span>
          <input type="range" id="sim-stillness" min="0" max="1" step="0.05" value="0.65" />
        </label>
      </div>
    `;
    const stateLbl = document.getElementById("sim-mann-state");
    const buddhiOut = document.getElementById("mann-buddhi-out");
    document.getElementById("sim-stillness").oninput = (e) => {
      stillness = parseFloat(e.target.value);
      if (stillness < 0.35) {
        stateLbl.textContent = "Mode: Chanchal (Reactive Impulse)";
        buddhiOut.textContent = "Hijacked by craving / anger";
      } else if (stillness < 0.7) {
        stateLbl.textContent = "Mode: Observing Impulse";
        buddhiOut.textContent = "Pausing before reaction";
      } else {
        stateLbl.textContent = "Mode: Sthitaprajña (Steady)";
        buddhiOut.textContent = "Clear, calm choice";
      }
    };
    return () => {};
  }

  /* 5. UPANISHADS: Interactive Pancha Kosha & Mandukya 4-State Inspector */
  if (chamberId === "upanishads") {
    const koshas = [
      { id: 0, name: "1. Annamaya", sub: "Physical Body (अन्नमय)", desc: "Cells, bones, neural hardware nourished by food & sleep." },
      { id: 1, name: "2. Prāṇamaya", sub: "Vital Energy (प्राणमय)", desc: "Breath, autonomic pulse, vagal rhythm & bio-energy." },
      { id: 2, name: "3. Manomaya", sub: "Mental Sheath (मनोमय)", desc: "Sensory impressions, emotions, memory & restless thoughts." },
      { id: 3, name: "4. Vijñānamaya", sub: "Wisdom Intellect (विज्ञानमय)", desc: "Discernment, scientific reason & ethical clarity (Buddhi)." },
      { id: 4, name: "5. Ānandamaya", sub: "Bliss Sheath (आनंदमय)", desc: "Deep quiet joy bordering the pure Witness (Ātman)." }
    ];
    mountEl.innerHTML = `
      <div class="sim-hdr">
        <span class="plate-label">INTERACTIVE LAB · PANCHA KOSHA LAYER INSPECTOR</span>
        <span class="sim-telemetry">Tap Layer 1 → 5</span>
      </div>
      <div class="sim-pills-row">
        ${koshas.map((k, i) => `<button type="button" class="mv-pill-btn ${i === 0 ? "is-active" : ""}" data-kosha="${i}">${k.name}</button>`).join("")}
      </div>
      <div id="kosha-detail" class="sim-note"><strong>${koshas[0].sub}:</strong> ${koshas[0].desc}</div>
    `;
    const detail = document.getElementById("kosha-detail");
    mountEl.querySelectorAll("[data-kosha]").forEach((b) => {
      b.onclick = () => {
        const k = koshas[Number(b.dataset.kosha)];
        mountEl.querySelectorAll("[data-kosha]").forEach((x) => x.classList.remove("is-active"));
        b.classList.add("is-active");
        detail.innerHTML = `<strong>${k.sub}:</strong> ${k.desc}`;
      };
    });
    return () => {};
  }

  /* 6. QUANTUM: Real-Time 2D Double-Slit Interference vs Detector Collapse */
  if (chamberId === "quantum") {
    let observed = false;
    mountEl.innerHTML = `
      <div class="sim-hdr">
        <span class="plate-label">INTERACTIVE LAB · DOUBLE-SLIT INTERFERENCE &amp; COLLAPSE</span>
        <span id="sim-q-readout" class="sim-telemetry">Mode: Wave Superposition</span>
      </div>
      <div id="sim-canvas-host"></div>
      <div class="sim-controls">
        <button type="button" id="sim-q-toggle" class="mv-pill-btn">👁 ${pick("Turn ON Which-Path Detector", "प्रेक्षक सेंसर चालू करें")}</button>
      </div>
    `;
    const { canvas, ctx, dpr, resize } = setupCanvas(170);
    document.getElementById("sim-canvas-host").appendChild(canvas);
    const readout = document.getElementById("sim-q-readout");
    const btn = document.getElementById("sim-q-toggle");

    btn.onclick = () => {
      observed = !observed;
      btn.classList.toggle("is-active", observed);
      btn.textContent = observed
        ? `👁 ${pick("Detector ON (Collapsed)", "सेंसर चालू (कण रूप)")}`
        : `👁 ${pick("Turn ON Which-Path Detector", "प्रेक्षक सेंसर चालू करें")}`;
      readout.textContent = observed ? "Mode: Classical Particle Bands" : "Mode: Wave Superposition";
    };

    const draw = (now) => {
      if (disposed) return;
      rafId = requestAnimationFrame(draw);
      const w = canvas.width;
      const h = canvas.height;
      const t = now * 0.004;
      ctx.clearRect(0, 0, w, h);

      // Draw detector screen probability profile on the right 28%
      const screenX = w * 0.72;
      ctx.strokeStyle = "rgba(148,163,184,0.28)";
      ctx.lineWidth = 1.5 * dpr;
      ctx.beginPath();
      ctx.moveTo(screenX, 10 * dpr);
      ctx.lineTo(screenX, h - 10 * dpr);
      ctx.stroke();

      // Slits on the left
      const slitX = w * 0.16;
      const s1Y = h * 0.36;
      const s2Y = h * 0.64;
      ctx.fillStyle = "#94a3b8";
      ctx.fillRect(slitX - 3 * dpr, 8 * dpr, 5 * dpr, s1Y - 16 * dpr);
      ctx.fillRect(slitX - 3 * dpr, s1Y + 8 * dpr, 5 * dpr, s2Y - s1Y - 16 * dpr);
      ctx.fillRect(slitX - 3 * dpr, s2Y + 8 * dpr, 5 * dpr, h - s2Y - 16 * dpr);

      // Wave ripples or classical particle paths
      if (!observed) {
        for (let r = 10; r < w * 0.56; r += 16 * dpr) {
          const rad = (r + (t * 22 * dpr) % (16 * dpr));
          ctx.strokeStyle = `rgba(56, 242, 255, ${Math.max(0.04, 0.36 - rad / (w * 0.7))})`;
          ctx.lineWidth = 1.3 * dpr;
          ctx.beginPath();
          ctx.arc(slitX, s1Y, rad, -Math.PI * 0.44, Math.PI * 0.44);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(slitX, s2Y, rad, -Math.PI * 0.44, Math.PI * 0.44);
          ctx.stroke();
        }
      } else {
        ctx.fillStyle = "#ffc857";
        for (let p = 0; p < 12; p++) {
          const u = ((t * 0.35 + p / 12) % 1);
          const x = slitX + u * (screenX - slitX);
          const y = (p % 2 === 0 ? s1Y : s2Y) + Math.sin(p * 3) * 4 * dpr;
          ctx.beginPath();
          ctx.arc(x, y, 2.5 * dpr, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Probability distribution curve on right
      ctx.beginPath();
      for (let py = 12 * dpr; py <= h - 12 * dpr; py += 2 * dpr) {
        const yNorm = (py - h * 0.5) / (h * 0.42);
        let prob;
        if (!observed) {
          const env = Math.exp(-yNorm * yNorm * 2.2);
          const fringe = Math.pow(Math.cos(yNorm * 11.5), 2);
          prob = env * fringe;
        } else {
          prob = Math.exp(-Math.pow((py - s1Y) / (16 * dpr), 2)) + Math.exp(-Math.pow((py - s2Y) / (16 * dpr), 2));
        }
        const px = screenX + prob * (w * 0.22);
        if (py === 12 * dpr) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = observed ? "#ffc857" : "#a78bfa";
      ctx.lineWidth = 2.4 * dpr;
      ctx.stroke();
    };
    rafId = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    return () => { disposed = true; cancelAnimationFrame(rafId); window.removeEventListener("resize", resize); };
  }

  /* 7. PHILOSOPHY: Epistemic Lens Matrix */
  if (chamberId === "philosophy") {
    const lenses = [
      { k: "Physicalism", a: "The redness of red IS a firing pattern in V4 visual cortex—nothing extra exists." },
      { k: "Dualism / Sāṃkhya", a: "Brain processes the 650 nm wavelength (Prakṛti), while pure Witness (Puruṣa) illuminates the experience." },
      { k: "Panpsychism", a: "Proto-experience is intrinsic to fundamental physical matter, integrated into macro-experience." },
      { k: "Advaita Vedānta", a: "Consciousness is the sole non-dual reality; both 'red' and 'brain' appear within indivisible awareness." }
    ];
    mountEl.innerHTML = `
      <div class="sim-hdr">
        <span class="plate-label">INTERACTIVE LAB · HOW 4 TRADITIONS EXPLAIN "SEEING RED"</span>
      </div>
      <div class="sim-pills-row">
        ${lenses.map((l, i) => `<button type="button" class="mv-pill-btn ${i === 0 ? "is-active" : ""}" data-lens="${i}">${l.k}</button>`).join("")}
      </div>
      <div id="lens-detail" class="sim-note">${lenses[0].a}</div>
    `;
    const detail = document.getElementById("lens-detail");
    mountEl.querySelectorAll("[data-lens]").forEach((b) => {
      b.onclick = () => {
        mountEl.querySelectorAll("[data-lens]").forEach((x) => x.classList.remove("is-active"));
        b.classList.add("is-active");
        detail.textContent = lenses[Number(b.dataset.lens)].a;
      };
    });
    return () => {};
  }

  /* 8. BRAINWAVES: Real-Time Crisp 2D Multi-Channel EEG Oscilloscope */
  if (chamberId === "brainwaves") {
    const bands = {
      delta: { hz: "0.5–4 Hz", name: "Delta · Deep Sleep", freq: 1.5, amp: 0.72, speed: 1.6, col: "#818cf8" },
      theta: { hz: "4–8 Hz", name: "Theta · Dreams / Insight", freq: 3.2, amp: 0.62, speed: 2.5, col: "#a78bfa" },
      alpha: { hz: "8–13 Hz", name: "Alpha · Calm Flow", freq: 5.5, amp: 0.5, speed: 3.6, col: "#38f2ff" },
      beta: { hz: "13–30 Hz", name: "Beta · Active Focus", freq: 10.5, amp: 0.36, speed: 5.8, col: "#ffb454" },
      gamma: { hz: "30–80 Hz", name: "Gamma · Peak Binding", freq: 18.0, amp: 0.28, speed: 8.2, col: "#34d399" },
      samadhi: { hz: "Stillness", name: "Dhyāna · Silence", freq: 0.5, amp: 0.05, speed: 0.6, col: "#fff3c4" }
    };
    let activeBand = "alpha";
    mountEl.innerHTML = `
      <div class="sim-hdr">
        <span class="plate-label">INTERACTIVE LAB · LIVE EEG WAVE OSCILLOSCOPE</span>
        <span id="sim-eeg-readout" class="sim-telemetry">Alpha · 8–13 Hz</span>
      </div>
      <div id="sim-canvas-host"></div>
      <div class="sim-pills-row">
        ${Object.entries(bands).map(([id, b]) => `<button type="button" class="mv-pill-btn ${id === "alpha" ? "is-active" : ""}" data-band="${id}">${id.toUpperCase()}</button>`).join("")}
      </div>
    `;
    const { canvas, ctx, dpr, resize } = setupCanvas(162);
    document.getElementById("sim-canvas-host").appendChild(canvas);
    const readout = document.getElementById("sim-eeg-readout");

    mountEl.querySelectorAll("[data-band]").forEach((b) => {
      b.onclick = () => {
        activeBand = b.dataset.band;
        mountEl.querySelectorAll("[data-band]").forEach((x) => x.classList.remove("is-active"));
        b.classList.add("is-active");
        const cfg = bands[activeBand];
        readout.textContent = `${cfg.name} (${cfg.hz})`;
      };
    });

    const draw = (now) => {
      if (disposed) return;
      rafId = requestAnimationFrame(draw);
      const w = canvas.width;
      const h = canvas.height;
      const t = now * 0.001;
      const cfg = bands[activeBand];
      ctx.clearRect(0, 0, w, h);

      for (let ch = 0; ch < 3; ch++) {
        const baseY = h * (0.24 + ch * 0.26);
        ctx.beginPath();
        for (let x = 0; x <= w; x += 2 * dpr) {
          const u = x / w;
          const wave =
            Math.sin(u * Math.PI * 2 * cfg.freq - t * cfg.speed + ch * 1.1) * 0.68 +
            Math.sin(u * Math.PI * 2 * cfg.freq * 1.8 + t * cfg.speed * 0.7) * 0.32;
          const y = baseY + wave * (h * 0.12 * cfg.amp);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = cfg.col;
        ctx.globalAlpha = 0.9 - ch * 0.2;
        ctx.lineWidth = 2.1 * dpr;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };
    rafId = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    return () => { disposed = true; cancelAnimationFrame(rafId); window.removeEventListener("resize", resize); };
  }

  /* 9. CHETNA: Drig-Drishya Witness Field (Tap to spawn passing thoughts on undisturbed stillness) */
  let sakshiCalm = 0.7;
  const ripples = [];
  mountEl.innerHTML = `
    <div class="sim-hdr">
      <span class="plate-label">INTERACTIVE LAB · DṚG-DṚŚYA (TAP CANVAS TO WATCH THOUGHTS PASS)</span>
      <span class="sim-telemetry">Chetna remains still</span>
    </div>
    <div id="sim-canvas-host"></div>
    <div class="sim-controls">
      <button type="button" id="sim-spawn-thought" class="mv-pill-btn">✦ ${pick("Spawn Passing Thought", "विचार तरंग उत्पन्न करें")}</button>
      <label class="sim-range-wrap">
        <span>${pick("Sākṣī Stillness", "साक्षी स्थिरता")}</span>
        <input type="range" id="sim-sakshi" min="0.2" max="1" step="0.05" value="0.7" />
      </label>
    </div>
  `;
  const { canvas, ctx, dpr, resize } = setupCanvas(168);
  document.getElementById("sim-canvas-host").appendChild(canvas);

  const labels = ["Memory", "Worry", "Sound", "Plan", "Joy", "Doubt"];
  const addRipple = (rx, ry) => {
    ripples.push({
      x: rx,
      y: ry,
      r: 4 * dpr,
      alpha: 0.95,
      text: labels[Math.floor(Math.random() * labels.length)]
    });
  };
  canvas.addEventListener("pointerdown", (e) => {
    const rect = canvas.getBoundingClientRect();
    addRipple((e.clientX - rect.left) * dpr, (e.clientY - rect.top) * dpr);
  });
  document.getElementById("sim-spawn-thought").onclick = () => {
    addRipple(canvas.width * (0.2 + Math.random() * 0.6), canvas.height * (0.2 + Math.random() * 0.6));
  };
  document.getElementById("sim-sakshi").oninput = (e) => { sakshiCalm = parseFloat(e.target.value); };

  const draw = () => {
    if (disposed) return;
    rafId = requestAnimationFrame(draw);
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    // Center invariant Bindu
    const cx = w / 2;
    const cy = h / 2;
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, 42 * dpr);
    g.addColorStop(0, "rgba(255, 248, 214, 0.95)");
    g.addColorStop(0.4, "rgba(255, 200, 87, 0.25)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, cy, 42 * dpr, 0, Math.PI * 2);
    ctx.fill();

    for (let i = ripples.length - 1; i >= 0; i--) {
      const rp = ripples[i];
      rp.r += (1.1 - sakshiCalm * 0.45) * dpr;
      rp.alpha -= 0.008 + sakshiCalm * 0.006;
      if (rp.alpha <= 0) {
        ripples.splice(i, 1);
        continue;
      }
      ctx.strokeStyle = `rgba(56, 242, 255, ${rp.alpha})`;
      ctx.lineWidth = 1.5 * dpr;
      ctx.beginPath();
      ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = `rgba(226, 232, 240, ${rp.alpha})`;
      ctx.font = `${10 * dpr}px sans-serif`;
      ctx.fillText(rp.text, rp.x + 6 * dpr, rp.y - 4 * dpr);
    }
  };
  rafId = requestAnimationFrame(draw);
  window.addEventListener("resize", resize);
  return () => { disposed = true; cancelAnimationFrame(rafId); window.removeEventListener("resize", resize); };
}
