import { CHAMBERS, getChamberById } from "../data/chambers.js";
import { DEPTH_TIERS, UI_COPY } from "../data/ui-strings.js";
import { BrainHub3D } from "../three/brain-hub.js";
import { Chamber3DViewport } from "../three/chamber-scenes.js";
import { escapeHtml, renderConnectionsView, renderMindLabView, stopLabTimers } from "./neural-map.js";

const STORAGE_KEY = "mindverse_state_v1";

export function initMindVerseApp() {
  const state = {
    tab: "brain",
    lang: "dual", // "dual" | "en" | "hi"
    depth: "school", // Default Level 1 (School/Gurukul) so beginners immediately feel welcome
    activeChamberId: null,
    motionPaused: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    mastered: new Set(),
    seenGuide: false
  };

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    if (saved.lang) state.lang = saved.lang;
    if (saved.depth) state.depth = saved.depth;
    if (Array.isArray(saved.mastered)) saved.mastered.forEach((k) => state.mastered.add(k));
    if (saved.seenGuide) state.seenGuide = true;
  } catch {}

  function persist() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          lang: state.lang,
          depth: state.depth,
          mastered: [...state.mastered],
          seenGuide: state.seenGuide
        })
      );
    } catch {}
  }

  function t(obj) {
    if (!obj) return "";
    if (typeof obj === "string") return obj;
    if (state.lang === "en") return obj.en;
    if (state.lang === "hi") return obj.hi;
    return `${obj.en} · ${obj.hi}`;
  }

  function tPara(obj) {
    if (!obj) return "";
    if (typeof obj === "string") return `<p>${escapeHtml(obj)}</p>`;
    if (state.lang === "en") return `<p>${escapeHtml(obj.en)}</p>`;
    if (state.lang === "hi") return `<p lang="hi">${escapeHtml(obj.hi)}</p>`;
    return `<p>${escapeHtml(obj.en)}</p><p lang="hi" class="hi-para">${escapeHtml(obj.hi)}</p>`;
  }

  const shellEl = document.getElementById("mv-shell");
  const brainCanvas = document.getElementById("brain-canvas");
  const pinsLayer = document.getElementById("brain-pins-layer");
  const quickStrip = document.getElementById("chamber-quick-strip");
  const chamberOverlay = document.getElementById("chamber-overlay");
  const chamberCanvas = document.getElementById("chamber-canvas");
  const chamber3dCard = document.getElementById("chamber-3d-card");
  const guideDialog = document.getElementById("guide-dialog");

  // Create Floating HTML Neural Pins once
  const pinButtons = new Map();
  for (const ch of CHAMBERS) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "brain-pin-btn";
    btn.innerHTML = `<span class="brain-pin-dot" style="background:${ch.themeColor};box-shadow:0 0 8px ${ch.themeColor};"></span><span>${escapeHtml(ch.shortPin.en)}</span>`;
    btn.addEventListener("click", () => diveIntoChamber(ch.id, true));
    pinsLayer.appendChild(btn);
    pinButtons.set(ch.id, btn);
  }

  // Initialize 3D Engines
  const brainHub = new BrainHub3D(brainCanvas, {
    onSelectRegion: (id) => diveIntoChamber(id, true),
    onPinProject: (items) => {
      const w = brainCanvas.clientWidth || 390;
      const h = brainCanvas.clientHeight || 680;
      const placed = [];

      // Sort front-most pins first so important front pins keep exact position
      const sorted = [...items].sort((a, b) => b.frontness - a.frontness);

      for (const item of sorted) {
        const el = pinButtons.get(item.id);
        if (!el) continue;
        if (!item.visible) {
          el.style.opacity = "0";
          el.style.pointerEvents = "none";
          continue;
        }
        // Clamp within safe HUD bounds (avoiding top clarity bar, edges, and bottom dock)
        let px = Math.max(72, Math.min(w - 72, item.x));
        let py = Math.max(100, Math.min(h - 110, item.y));

        // Gentle vertical de-overlap against already placed pins
        for (const prev of placed) {
          if (Math.abs(px - prev.x) < 88 && Math.abs(py - prev.y) < 30) {
            py = py >= prev.y ? prev.y + 30 : prev.y - 30;
            py = Math.max(96, Math.min(h - 106, py));
          }
        }
        placed.push({ x: px, y: py });

        el.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0) translate(-50%, -50%) scale(${item.frontness > 0.65 ? 1 : 0.88})`;
        el.style.opacity = String(item.frontness);
        el.style.pointerEvents = item.frontness > 0.35 ? "auto" : "none";
        el.style.zIndex = item.frontness > 0.7 ? "5" : "2";
      }
    }
  });

  const chamber3d = new Chamber3DViewport(chamberCanvas);
  chamber3d.setPaused(true);

  function syncMotion() {
    const reading = !chamberOverlay.classList.contains("hidden");
    shellEl.classList.toggle("is-paused", state.motionPaused);
    brainHub.setPaused(state.motionPaused || state.tab !== "brain" || reading);
    chamber3d.setPaused(state.motionPaused || !reading);

    document.getElementById("motion-icon-pause").classList.toggle("hidden", state.motionPaused);
    document.getElementById("motion-icon-play").classList.toggle("hidden", !state.motionPaused);
  }

  function runViewTransition(updateFn, focusSelector) {
    if (!document.startViewTransition || state.motionPaused) {
      updateFn();
      if (focusSelector) document.querySelector(focusSelector)?.focus?.({ preventScroll: true });
      return;
    }
    const tr = document.startViewTransition(updateFn);
    tr.finished.finally(() => {
      if (focusSelector) document.querySelector(focusSelector)?.focus?.({ preventScroll: true });
    });
  }

  function renderHeaderAndHud() {
    const langLabels = { dual: "EN + हि", en: "English", hi: "हिन्दी" };
    document.getElementById("lang-label").textContent = langLabels[state.lang] || "EN + हि";
    document.getElementById("mv-brand-sub").textContent =
      state.lang === "hi" ? UI_COPY.brandSub.hi : UI_COPY.brandSub.en;

    // Update pin labels by language
    for (const ch of CHAMBERS) {
      const btn = pinButtons.get(ch.id);
      if (btn) {
        const label = state.lang === "hi" ? ch.shortPin.hi : ch.shortPin.en;
        btn.querySelector("span:last-child").textContent = label;
      }
    }

    // Update global depth selector
    document.querySelectorAll("[data-global-depth]").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.globalDepth === state.depth);
    });

    const tier = DEPTH_TIERS.find((d) => d.id === state.depth) || DEPTH_TIERS[0];
    document.getElementById("brain-dock-hint").textContent =
      `${t(tier.title)} — ${t(tier.assumes)}`;

    // Render bottom quick chamber pills
    quickStrip.innerHTML = CHAMBERS.map((ch) => `
      <button type="button" class="quick-chamber-pill" data-quick-open="${ch.id}">
        <span>${escapeHtml(ch.badgeIcon)}</span>
        <span>${escapeHtml(state.lang === "hi" ? ch.shortPin.hi : ch.shortPin.en)}</span>
      </button>
    `).join("");

    quickStrip.querySelectorAll("[data-quick-open]").forEach((b) => {
      b.addEventListener("click", () => diveIntoChamber(b.dataset.quickOpen, true));
    });

    // Bottom nav labels
    UI_COPY.navTabs.forEach((nt) => {
      const span = document.querySelector(`[data-nav-label="${nt.id}"]`);
      if (span) span.textContent = state.lang === "hi" ? nt.label.hi : nt.label.en;
    });
  }

  function renderAtlasView() {
    const el = document.getElementById("view-atlas");
    const groups = [
      {
        label: { en: "Zone I · Biological & Psychological Brain", hi: "क्षेत्र १ · जैविक एवं मनोवैज्ञानिक मस्तिष्क" },
        ids: ["neuroscience", "psychology", "subconscious"]
      },
      {
        label: { en: "Zone II · Inner Instrument (Mann) & Upanishads", hi: "क्षेत्र २ · मन (अंतःकरण) एवं उपनिषद विज्ञान" },
        ids: ["mann", "upanishads", "brainwaves"]
      },
      {
        label: { en: "Zone III · Quantum Frontier, Philosophy & Pure Chetna", hi: "क्षेत्र ३ · क्वांटम, दर्शनशास्त्र और शुद्ध चेतना" },
        ids: ["quantum", "philosophy", "chetna"]
      }
    ];

    el.innerHTML = `
      <div class="panel-max">
        <div class="section-hdr">
          <h2 tabindex="-1">${state.lang === "hi" ? "९ मस्तिष्क ज्ञान-कक्ष मानचित्र" : "9 Brain Chambers · School to PhD & Rishi"}</h2>
          <p>${state.lang === "hi"
            ? "हर कक्ष शून्य पृष्ठभूमि से शुरू होता है। किसी भी कक्ष में प्रवेश कर स्तर १ से स्तर ४ तक जाएँ।"
            : "Every chamber starts at Level 1 (School/Gurukul) assuming zero prior background and climbs cleanly to Level 4 (PhD Scientist & Rishi)."}</p>
        </div>

        ${groups.map((grp) => `
          <div class="zone-label">${escapeHtml(t(grp.label))}</div>
          <div class="atlas-grid">
            ${grp.ids.map((id) => {
              const ch = getChamberById(id);
              const dots = DEPTH_TIERS.map((d) =>
                `<span class="mastery-dot ${state.mastered.has(`${ch.id}:${d.id}`) ? "done" : ""}"></span>`
              ).join("");
              return `
                <button type="button" class="atlas-card" data-atlas-open="${ch.id}">
                  <div class="atlas-card-top">
                    <span class="atlas-badge" style="color:${ch.themeColor};">${escapeHtml(ch.badgeIcon)} Chamber ${ch.order} · ${escapeHtml(state.lang === "hi" ? ch.regionName.hi : ch.regionName.en)}</span>
                    <span class="mastery-dots" title="Mastered Levels">${dots}</span>
                  </div>
                  <h3>${escapeHtml(t(ch.title))}</h3>
                  <p>${escapeHtml(t(ch.essence))}</p>
                  <div class="atlas-assumes">${escapeHtml(t(ch.levels[state.depth].assumes))}</div>
                </button>
              `;
            }).join("")}
          </div>
        `).join("")}
      </div>
    `;

    el.querySelectorAll("[data-atlas-open]").forEach((btn) => {
      btn.addEventListener("click", () => diveIntoChamber(btn.dataset.atlasOpen, false));
    });
  }

  function switchTab(nextTab) {
    if (state.tab === nextTab) return;
    stopLabTimers();
    runViewTransition(() => {
      state.tab = nextTab;
      document.querySelectorAll("[data-nav]").forEach((btn) => {
        btn.setAttribute("aria-selected", btn.dataset.nav === nextTab ? "true" : "false");
      });
      document.getElementById("view-brain").classList.toggle("hidden", nextTab !== "brain");
      document.getElementById("view-atlas").classList.toggle("hidden", nextTab !== "atlas");
      document.getElementById("view-bridges").classList.toggle("hidden", nextTab !== "bridges");
      document.getElementById("view-lab").classList.toggle("hidden", nextTab !== "lab");

      if (nextTab === "atlas") renderAtlasView();
      if (nextTab === "bridges") {
        renderConnectionsView(document.getElementById("view-bridges"), state, {
          t,
          onOpenChamber: (id) => diveIntoChamber(id, false)
        });
      }
      if (nextTab === "lab") {
        renderMindLabView(document.getElementById("view-lab"), state, {
          onOpenChamber: (id) => diveIntoChamber(id, false)
        });
      }
      syncMotion();
      if (nextTab === "brain") brainHub.resize();
    }, nextTab === "brain" ? null : `#view-${nextTab} h2`);
  }

  function diveIntoChamber(chamberId, animateBrainDive) {
    const ch = getChamberById(chamberId);
    try {
      window.Capacitor?.Plugins?.Haptics?.impact?.({ style: "LIGHT" });
    } catch {}

    const openNow = () => {
      state.activeChamberId = ch.id;
      runViewTransition(() => {
        chamberOverlay.classList.remove("hidden");
        chamber3d.setChamber(ch.id);
        chamber3d.resize();
        renderChamberWorkspace();
        syncMotion();
        document.getElementById("chamber-scroll").scrollTop = 0;
      }, "#chamber-title");
    };

    if (animateBrainDive && state.tab === "brain" && !state.motionPaused) {
      brainHub.setActiveRegion(ch.id);
      brainHub.diveIntoRegion(ch.id, () => {
        openNow();
        brainHub.resetCamera();
      });
    } else {
      openNow();
    }
  }

  function closeChamber() {
    window.speechSynthesis?.cancel?.();
    document.getElementById("chamber-tts-btn").setAttribute("aria-pressed", "false");
    runViewTransition(() => {
      state.activeChamberId = null;
      chamberOverlay.classList.add("hidden");
      chamber3dCard.classList.remove("is-expanded");
      syncMotion();
      if (state.tab === "atlas") renderAtlasView();
    });
  }

  function renderChamberWorkspace() {
    const ch = getChamberById(state.activeChamberId);
    const tierMeta = DEPTH_TIERS.find((d) => d.id === state.depth) || DEPTH_TIERS[0];
    const lvl = ch.levels[state.depth];

    document.getElementById("chamber-compass").textContent =
      `CHAMBER ${ch.order}/9 · ${tierMeta.badge}`;
    document.getElementById("chamber-region-eyebrow").textContent =
      `${ch.badgeIcon} ${t(ch.regionName)}`;
    document.getElementById("chamber-object-title").textContent = t(ch.objectTitle);
    document.getElementById("chamber-title").textContent = t(ch.title);
    document.getElementById("chamber-essence").textContent = t(ch.essence);
    document.getElementById("chamber-back-label").textContent =
      state.lang === "hi" ? "मस्तिष्क में लौटें" : "Exit to Brain";

    // Render 3D Object Interactive Controls
    const ctrlWrap = document.getElementById("chamber-lab-controls");
    ctrlWrap.innerHTML = (ch.labControls || []).map((ctrl) => {
      if (ctrl.type === "button") {
        return `<button type="button" class="lab-ctrl-item lab-ctrl-btn" data-lab-action="${ctrl.action}">${escapeHtml(t(ctrl.label))}</button>`;
      }
      if (ctrl.type === "range") {
        return `
          <label class="lab-ctrl-item">
            <span>${escapeHtml(state.lang === "hi" ? ctrl.label.hi : ctrl.label.en)}</span>
            <input type="range" class="lab-range" data-lab-param="${ctrl.param}" min="${ctrl.min}" max="${ctrl.max}" step="${ctrl.step}" value="${ctrl.default}" />
          </label>
        `;
      }
      if (ctrl.type === "pills") {
        return ctrl.options.map((opt) => `
          <button type="button" class="lab-ctrl-item lab-ctrl-btn ${chamber3d.params[ctrl.param] === opt.value ? "is-active" : ""}" data-lab-pill="${ctrl.param}:${opt.value}">
            ${escapeHtml(state.lang === "hi" ? opt.label.hi : opt.label.en)}
          </button>
        `).join("");
      }
      return "";
    }).join("");

    ctrlWrap.querySelectorAll("[data-lab-action]").forEach((b) => {
      b.addEventListener("click", () => chamber3d.triggerAction(b.dataset.labAction));
    });
    ctrlWrap.querySelectorAll("[data-lab-param]").forEach((inp) => {
      inp.addEventListener("input", () => chamber3d.setParam(inp.dataset.labParam, parseFloat(inp.value)));
    });
    ctrlWrap.querySelectorAll("[data-lab-pill]").forEach((b) => {
      b.addEventListener("click", () => {
        const [k, v] = b.dataset.labPill.split(":");
        chamber3d.setParam(k, v);
        ctrlWrap.querySelectorAll("[data-lab-pill]").forEach((x) => x.classList.remove("is-active"));
        b.classList.add("is-active");
      });
    });

    // Render 4-Tier Depth Ladder
    const ladderEl = document.getElementById("chamber-depth-ladder");
    ladderEl.innerHTML = DEPTH_TIERS.map((d) => {
      const active = d.id === state.depth;
      const done = state.mastered.has(`${ch.id}:${d.id}`);
      return `
        <button type="button" class="ladder-btn ${active ? "is-active" : ""}" style="--tier-color:${d.color};" data-set-depth="${d.id}" role="tab" aria-selected="${active}">
          <span class="ladder-step">${d.badge} ${done ? "✓" : ""}</span>
          <span class="ladder-name">${escapeHtml(state.lang === "hi" ? d.title.hi : d.title.en)}</span>
        </button>
      `;
    }).join("");

    ladderEl.querySelectorAll("[data-set-depth]").forEach((b) => {
      b.addEventListener("click", () => {
        state.depth = b.dataset.setDepth;
        persist();
        renderHeaderAndHud();
        renderChamberWorkspace();
      });
    });

    // Render Knowledge Assumed Banner
    document.getElementById("chamber-assumes-banner").innerHTML = `
      <strong>${state.lang === "hi" ? "यह स्तर क्या पूर्व-ज्ञान मानता है" : "WHAT THIS LEVEL ASSUMES"}</strong>
      <div>${tPara(lvl.assumes)}</div>
    `;

    // Render Level Content Cards
    const isMastered = state.mastered.has(`${ch.id}:${state.depth}`);
    const mount = document.getElementById("chamber-content-mount");
    mount.innerHTML = `
      <!-- 01. STORY & INTUITION -->
      <article class="mv-plate">
        <div class="plate-label">01 · ${state.lang === "hi" ? "सरल अनुभव एवं उदाहरण" : "INTUITION & ANALOGY"}</div>
        <div class="plate-prose">${tPara(lvl.storyAnalogy)}</div>
      </article>

      <!-- 02. CORE CONCEPT -->
      <article class="mv-plate">
        <div class="plate-label">02 · ${state.lang === "hi" ? "मूल सिद्धांत एवं विज्ञान" : "CORE KNOWLEDGE & MECHANISM"}</div>
        <div class="plate-prose">${tPara(lvl.coreConcept)}</div>
        <div class="formula-box">
          <div>${escapeHtml(lvl.formulaOrSutra.expr)}</div>
          <div style="margin-top:0.35rem;font-size:0.74rem;color:#9cb2cf;font-family:var(--font-sans);">${escapeHtml(t(lvl.formulaOrSutra.note))}</div>
        </div>
      </article>

      <!-- 03. MECHANISM PILLARS -->
      <div class="pillars-grid">
        ${lvl.pillars.map((p) => `
          <article class="pillar-card">
            <h4>${escapeHtml(t(p.title))}</h4>
            ${tPara(p.body)}
          </article>
        `).join("")}
      </div>

      <!-- 04. KEY TERMS DECODED (BEGINNER-SAFE GLOSSARY) -->
      <article class="mv-plate">
        <div class="plate-label">03 · ${state.lang === "hi" ? "कठिन शब्दों का सरल अर्थ" : "KEY TERMS DECODED (TAP TO EXPAND)"}</div>
        <div class="glossary-list">
          ${lvl.glossary.map((g) => `
            <details class="glossary-item">
              <summary>${escapeHtml(g.term)}</summary>
              ${tPara(g.def)}
            </details>
          `).join("")}
        </div>
      </article>

      <!-- 05. MANANA SELF-CHECK (VERIFY UNDERSTANDING) -->
      <article class="mv-plate">
        <div class="plate-label">04 · ${state.lang === "hi" ? "मनन परीक्षा · समझ जाँचें" : "MANANA CHECK · VERIFY & UNLOCK"} ${isMastered ? "✓ MASTERED" : ""}</div>
        <div class="plate-prose">${tPara(lvl.mananaCheck.q)}</div>
        <div class="quiz-options" id="quiz-options">
          ${lvl.mananaCheck.options.map((opt, idx) => `
            <button type="button" class="quiz-opt-btn" data-opt-idx="${idx}">${tPara(opt)}</button>
          `).join("")}
        </div>
        <div id="quiz-feedback" class="quiz-rationale ${isMastered ? "" : "hidden"}">
          ${tPara(lvl.mananaCheck.rationale)}
        </div>
      </article>

      <!-- 06. INTER-CHAMBER NEURAL BRIDGES -->
      <article class="mv-plate">
        <div class="plate-label">05 · ${state.lang === "hi" ? "अन्य मस्तिष्क कक्षों से संबंध" : "CONNECTED CHAMBERS INSIDE THE BRAIN"}</div>
        <div class="bridges-row">
          ${ch.connections.map((conn) => {
            const target = getChamberById(conn.targetId);
            return `
              <button type="button" class="bridge-jump-btn" data-jump-chamber="${target.id}">
                <div style="font-size:0.74rem;font-weight:700;color:${target.themeColor};">${escapeHtml(target.badgeIcon)} ${escapeHtml(t(target.shortPin))} →</div>
                <div style="font-size:0.77rem;color:#cbd5e1;margin-top:0.2rem;">${escapeHtml(t(conn.reason))}</div>
              </button>
            `;
          }).join("")}
        </div>
      </article>
    `;

    // Bind Quiz
    mount.querySelectorAll("[data-opt-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.optIdx);
        const correct = idx === lvl.mananaCheck.answer;
        mount.querySelectorAll("[data-opt-idx]").forEach((b) => {
          b.classList.remove("is-correct", "is-wrong");
        });
        btn.classList.add(correct ? "is-correct" : "is-wrong");
        const fb = document.getElementById("quiz-feedback");
        fb.classList.remove("hidden");
        if (correct) {
          state.mastered.add(`${ch.id}:${state.depth}`);
          persist();
          // Update checkmark on active ladder button
          ladderEl.querySelector(`[data-set-depth="${state.depth}"] .ladder-step`).textContent = `${tierMeta.badge} ✓`;
        }
      });
    });

    // Bind Inter-chamber jump
    mount.querySelectorAll("[data-jump-chamber]").forEach((btn) => {
      btn.addEventListener("click", () => diveIntoChamber(btn.dataset.jumpChamber, false));
    });
  }

  // Guide Dialog Renderer
  function openGuideDialog() {
    const body = document.getElementById("guide-steps-body");
    body.innerHTML = UI_COPY.guideSteps.map((st) => `
      <div class="guide-card">
        <span class="chamber-eyebrow">${escapeHtml(st.badge)}</span>
        <h2>${escapeHtml(t(st.title))}</h2>
        ${tPara(st.body)}
      </div>
    `).join("");
    guideDialog.showModal();
    const inner = guideDialog.querySelector(".mv-dialog-inner");
    if (inner) inner.scrollTop = 0;
  }

  // Fallback light dismiss for browsers lacking <dialog closedby="any">
  if (!("closedBy" in HTMLDialogElement.prototype)) {
    const outside = (e, dlg) => {
      const r = dlg.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    guideDialog.addEventListener("pointerdown", (e) => {
      pressedOutside = outside(e, guideDialog);
    });
    guideDialog.addEventListener("pointerup", (e) => {
      if (pressedOutside && outside(e, guideDialog)) guideDialog.close();
    });
  }

  guideDialog.addEventListener("close", () => {
    guideDialog.returnValue = "";
    state.seenGuide = true;
    persist();
  });

  // Event Bindings
  document.getElementById("btn-lang").addEventListener("click", () => {
    const order = ["dual", "en", "hi"];
    state.lang = order[(order.indexOf(state.lang) + 1) % order.length];
    persist();
    renderHeaderAndHud();
    if (state.tab === "atlas") renderAtlasView();
    if (state.tab === "bridges") {
      renderConnectionsView(document.getElementById("view-bridges"), state, {
        t,
        onOpenChamber: (id) => diveIntoChamber(id, false)
      });
    }
    if (state.activeChamberId) renderChamberWorkspace();
  });

  document.getElementById("btn-motion").addEventListener("click", () => {
    state.motionPaused = !state.motionPaused;
    persist();
    syncMotion();
  });

  document.getElementById("btn-guide").addEventListener("click", openGuideDialog);

  document.querySelectorAll("[data-global-depth]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.depth = btn.dataset.globalDepth;
      persist();
      renderHeaderAndHud();
      if (state.tab === "atlas") renderAtlasView();
    });
  });

  document.querySelectorAll("[data-nav]").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.nav));
  });

  document.getElementById("chamber-back-btn").addEventListener("click", closeChamber);

  document.getElementById("chamber-expand-3d").addEventListener("click", () => {
    const expanded = chamber3dCard.classList.toggle("is-expanded");
    document.getElementById("chamber-expand-3d").textContent = expanded ? "⤡ Collapse 3D" : "⤢ Expand 3D";
    setTimeout(() => chamber3d.resize(), 340);
  });

  document.getElementById("chamber-tts-btn").addEventListener("click", (e) => {
    const btn = e.currentTarget;
    const active = btn.getAttribute("aria-pressed") === "true";
    if (active) {
      window.speechSynthesis?.cancel?.();
      btn.setAttribute("aria-pressed", "false");
      return;
    }
    if (!state.activeChamberId || !("speechSynthesis" in window)) return;
    const ch = getChamberById(state.activeChamberId);
    const lvl = ch.levels[state.depth];
    const langKey = state.lang === "hi" ? "hi" : "en";
    const text = `${ch.title[langKey]}. ${lvl.storyAnalogy[langKey]} ${lvl.coreConcept[langKey]}`;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = langKey === "hi" ? "hi-IN" : "en-US";
    utter.rate = 0.96;
    utter.onend = () => btn.setAttribute("aria-pressed", "false");
    btn.setAttribute("aria-pressed", "true");
    window.speechSynthesis.speak(utter);
  });

  // Resize & Visibility listeners
  window.addEventListener("resize", () => {
    brainHub.resize();
    if (!chamberOverlay.classList.contains("hidden")) chamber3d.resize();
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      brainHub.setPaused(true);
      chamber3d.setPaused(true);
    } else {
      syncMotion();
    }
  });

  // Capacitor Android Hardware Back Button support
  try {
    import("@capacitor/app").then(({ App }) => {
      App.addListener("backButton", () => {
        if (guideDialog.open) {
          guideDialog.close();
        } else if (!chamberOverlay.classList.contains("hidden")) {
          closeChamber();
        } else if (state.tab !== "brain") {
          switchTab("brain");
        } else {
          App.exitApp();
        }
      });
    }).catch(() => {});
  } catch {}

  renderHeaderAndHud();
  syncMotion();

  if (!state.seenGuide) {
    setTimeout(() => openGuideDialog(), 350);
  }
}
