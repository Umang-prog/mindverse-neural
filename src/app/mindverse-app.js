import { CHAMBERS, getChamberById } from "../data/chambers.js";
import { DEPTH_TIERS, UI_COPY } from "../data/ui-strings.js";
import { mountChamberSimulator } from "../simulators/chamber-simulators.js";
import { COSMOS_REGIONS, COSMOS_REGION_MAP } from "../cosmos/cosmos-regions.js";
import { createNeuralCosmos } from "../cosmos/neural-cosmos.js";
import { observeRevealCards } from "./cinematic-fx.js";
import { escapeHtml, renderConnectionsView, renderMindLabView, stopLabTimers } from "./neural-map.js";

const STORAGE_KEY = "mindverse_codex_v2";
const EXPLORE_TAB_ORDER = ["atlas", "bridges", "lab"];

export function initMindVerseApp() {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const state = {
    exploreTab: "atlas",
    lang: "dual",
    theme: "obsidian", // "obsidian" | "paper" (for reading overlays)
    depth: "school",
    motionPaused: prefersReduced,
    focusedCosmosId: null,
    activeChamberId: null,
    mastered: new Set(),
    seenGuide: false
  };

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    if (saved.lang) state.lang = saved.lang;
    if (saved.theme) state.theme = saved.theme;
    if (saved.depth) state.depth = saved.depth;
    if (typeof saved.motionPaused === "boolean") state.motionPaused = saved.motionPaused;
    if (Array.isArray(saved.mastered)) saved.mastered.forEach((k) => state.mastered.add(k));
    if (saved.seenGuide) state.seenGuide = true;
  } catch {}

  function persist() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          lang: state.lang,
          theme: state.theme,
          depth: state.depth,
          motionPaused: state.motionPaused,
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

  const exploreOverlay = document.getElementById("explore-overlay");
  const chamberOverlay = document.getElementById("chamber-overlay");
  const chamberScroll = document.getElementById("chamber-scroll");
  const chamberProgressBar = document.getElementById("chamber-progress-bar");
  const chamberArtImg = document.getElementById("chamber-art-img");
  const guideDialog = document.getElementById("guide-dialog");
  let cleanupSim = null;
  let cosmosCtrl = null;

  function applyTheme() {
    document.documentElement.dataset.theme = state.theme === "paper" ? "paper" : "obsidian";
    const themeBtn = document.getElementById("btn-theme");
    if (themeBtn) themeBtn.textContent = state.theme === "paper" ? "☾" : "◐";
  }

  function applyMotionState() {
    const shell = document.getElementById("mv-shell");
    if (shell) shell.classList.toggle("is-paused", state.motionPaused);
    const motionBtn = document.getElementById("btn-motion");
    const pauseIcon = document.getElementById("motion-icon-pause");
    const playIcon = document.getElementById("motion-icon-play");
    if (pauseIcon) pauseIcon.classList.toggle("hidden", state.motionPaused);
    if (playIcon) playIcon.classList.toggle("hidden", !state.motionPaused);
    if (motionBtn) {
      motionBtn.setAttribute("aria-pressed", String(state.motionPaused));
      motionBtn.setAttribute("aria-label", state.motionPaused ? "Play animations" : "Pause animations");
      motionBtn.title = state.motionPaused ? "Resume motion" : "Pause motion";
    }
    cosmosCtrl?.setPaused?.(state.motionPaused);
  }

  function syncCosmosSleepState() {
    const chamberOpen = !chamberOverlay.classList.contains("hidden");
    const exploreOpen = !exploreOverlay.classList.contains("hidden");
    const dialogOpen = Boolean(guideDialog?.open);
    cosmosCtrl?.setSleeping?.(chamberOpen || exploreOpen || dialogOpen);
  }

  function updateChamberScrollFx() {
    if (!chamberScroll) return;
    const max = Math.max(1, chamberScroll.scrollHeight - chamberScroll.clientHeight);
    const pct = Math.min(100, Math.max(0, (chamberScroll.scrollTop / max) * 100));
    if (chamberProgressBar) chamberProgressBar.style.width = `${pct.toFixed(1)}%`;
    if (chamberArtImg) {
      const offset = state.motionPaused ? 0 : Math.min(36, chamberScroll.scrollTop * 0.16);
      chamberArtImg.style.setProperty("--chamber-parallax", `${offset.toFixed(1)}px`);
    }
  }

  function runViewTransition(updateFn, opts = null) {
    const { type = null, focusSelector = null } =
      typeof opts === "string" ? { focusSelector: opts } : (opts || {});
    const reduced = state.motionPaused || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reduced) {
      updateFn();
      if (focusSelector) document.querySelector(focusSelector)?.focus?.({ preventScroll: true });
      return null;
    }
    let tr;
    try {
      tr = document.startViewTransition({
        update: updateFn,
        types: type ? [type] : []
      });
    } catch {
      tr = document.startViewTransition(updateFn);
    }
    tr.finished.finally(() => {
      if (focusSelector) document.querySelector(focusSelector)?.focus?.({ preventScroll: true });
    });
    return tr;
  }

  // Create spatial label DOM markers once for the 9 neural regions
  const labelsHost = document.getElementById("cosmos-labels");
  const pinElements = {};
  if (labelsHost) {
    labelsHost.innerHTML = COSMOS_REGIONS.map((reg) => `
      <button type="button"
        class="cosmos-pin ${reg.isCore ? "is-core" : ""}"
        data-cosmos-pin="${reg.id}"
        style="--pin-accent:${reg.accentHex};"
        aria-label="${escapeHtml(reg.cosmicTitle.en)}">
        <span class="cosmos-pin-dot" aria-hidden="true"></span>
        <span class="cosmos-pin-num">${String(reg.order).padStart(2, "0")}</span>
        <span class="cosmos-pin-label" data-pin-text="${reg.id}">${escapeHtml(reg.cosmicTitle.en)}</span>
      </button>
    `).join("");

    labelsHost.querySelectorAll("[data-cosmos-pin]").forEach((btn) => {
      const id = btn.dataset.cosmosPin;
      pinElements[id] = btn;
      btn.addEventListener("click", () => {
        if (state.focusedCosmosId === id) {
          openChamber(id);
        } else {
          selectCosmosRegion(id, true);
        }
      });
    });
  }

  function renderCosmosHud() {
    const langLabels = { dual: "EN + हि", en: "English", hi: "हिन्दी" };
    document.getElementById("lang-label").textContent = langLabels[state.lang] || "EN + हि";

    const tier = DEPTH_TIERS.find((d) => d.id === state.depth) || DEPTH_TIERS[0];
    const shortNames = { school: "SCHOOL", college: "COLLEGE", master: "MASTER", phd: "PHD/RISHI" };
    document.getElementById("depth-chip-label").textContent = `${tier.badge} · ${shortNames[tier.id]}`;

    // Refresh spatial label texts in active language
    for (const reg of COSMOS_REGIONS) {
      const labelSpan = document.querySelector(`[data-pin-text="${reg.id}"]`);
      if (labelSpan) {
        labelSpan.textContent = state.lang === "hi" ? reg.cosmicTitle.hi : reg.cosmicTitle.en;
      }
      const pinBtn = pinElements[reg.id];
      if (pinBtn) {
        pinBtn.classList.toggle("is-selected", reg.id === state.focusedCosmosId);
      }
    }

    const idleHint = document.getElementById("cosmos-idle-hint");
    const regionCard = document.getElementById("cosmos-region-card");
    const idleText = document.getElementById("cosmos-idle-text");
    const coreBtn = document.getElementById("btn-focus-core");
    const overviewBtn = document.getElementById("btn-cosmos-overview");
    const enterBtn = document.getElementById("btn-cosmos-enter");

    if (idleText) {
      idleText.textContent = state.lang === "hi"
        ? "ब्रह्मांड घुमाएँ · ज़ूम करें · किसी भी क्षेत्र पर टैप करें"
        : "Orbit the Neural Cosmos · Tap any luminous region to explore";
    }
    if (coreBtn) coreBtn.textContent = state.lang === "hi" ? "चेतना केंद्र ✦" : "Core ✦";
    if (overviewBtn) overviewBtn.textContent = state.lang === "hi" ? "संपूर्ण दृश्य ↺" : "Overview ↺";
    if (enterBtn) enterBtn.textContent = state.lang === "hi" ? "कक्ष में प्रवेश →" : "Enter Domain →";

    if (state.focusedCosmosId && COSMOS_REGION_MAP[state.focusedCosmosId]) {
      const reg = COSMOS_REGION_MAP[state.focusedCosmosId];
      const ch = getChamberById(reg.id);
      idleHint?.classList.add("hidden");
      regionCard?.classList.remove("hidden");
      document.getElementById("cosmos-region-eyebrow").textContent =
        `${String(reg.order).padStart(2, "0")} · ${t(ch.regionName)} · ${tier.badge}`;
      document.getElementById("cosmos-region-title").textContent =
        `${t(reg.cosmicTitle)} · ${state.lang === "hi" ? ch.title.hi : ch.title.en}`;
      document.getElementById("cosmos-region-desc").textContent = t(reg.cosmicSubtitle);
    } else {
      idleHint?.classList.remove("hidden");
      regionCard?.classList.add("hidden");
    }
  }

  function selectCosmosRegion(regionId, flyTo = true) {
    state.focusedCosmosId = regionId;
    if (flyTo) cosmosCtrl?.focusRegion?.(regionId, { flyTo: true, notify: false });
    renderCosmosHud();
  }

  function resetCosmosToOverview() {
    state.focusedCosmosId = null;
    cosmosCtrl?.resetOverview?.();
    renderCosmosHud();
  }

  // Secondary Explore Overlay Views (Chambers Directory, Connections, Mind Lab)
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
          <h2 tabindex="-1">${state.lang === "hi" ? "९ मस्तिष्क ज्ञान-कक्ष मानचित्र" : "9 Knowledge Domains · School to PhD & Rishi"}</h2>
          <p>${state.lang === "hi"
            ? "हर कक्ष शून्य पृष्ठभूमि से शुरू होता है। किसी भी कक्ष में प्रवेश कर स्तर १ से स्तर ४ तक जाएँ।"
            : "Every domain begins at Level 1 (School/Gurukul) with zero prerequisites and climbs to Level 4 (PhD Scientist & Rishi)."}</p>
        </div>

        ${groups.map((grp) => `
          <div class="zone-label">${escapeHtml(t(grp.label))}</div>
          <div class="atlas-grid">
            ${grp.ids.map((id) => {
              const ch = getChamberById(id);
              const reg = COSMOS_REGION_MAP[id];
              const dots = DEPTH_TIERS.map((d) =>
                `<span class="mastery-dot ${state.mastered.has(`${ch.id}:${d.id}`) ? "done" : ""}"></span>`
              ).join("");
              return `
                <button type="button" class="atlas-card reveal-item" data-atlas-open="${ch.id}">
                  <div class="atlas-card-top">
                    <span class="atlas-badge" style="color:${ch.themeColor};">${String(ch.order).padStart(2, "0")} · ${escapeHtml(state.lang === "hi" ? reg.cosmicTitle.hi : reg.cosmicTitle.en)}</span>
                    <span class="mastery-dots">${dots}</span>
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
      btn.addEventListener("click", () => openChamber(btn.dataset.atlasOpen));
    });
    observeRevealCards(el);
  }

  function renderExploreTab(tabId) {
    stopLabTimers();
    state.exploreTab = tabId;
    document.querySelectorAll("[data-explore-tab]").forEach((btn) => {
      btn.setAttribute("aria-selected", btn.dataset.exploreTab === tabId ? "true" : "false");
    });
    document.getElementById("view-atlas").classList.toggle("hidden", tabId !== "atlas");
    document.getElementById("view-bridges").classList.toggle("hidden", tabId !== "bridges");
    document.getElementById("view-lab").classList.toggle("hidden", tabId !== "lab");

    if (tabId === "atlas") renderAtlasView();
    if (tabId === "bridges") {
      renderConnectionsView(document.getElementById("view-bridges"), state, {
        t,
        isPaused: () =>
          state.motionPaused ||
          exploreOverlay.classList.contains("hidden") ||
          !chamberOverlay.classList.contains("hidden") ||
          state.exploreTab !== "bridges",
        onOpenChamber: (id) => openChamber(id)
      });
    }
    if (tabId === "lab") {
      renderMindLabView(document.getElementById("view-lab"), state, {
        onOpenChamber: (id) => openChamber(id)
      });
    }
  }

  function openExploreOverlay(tabId = "atlas") {
    const tr = runViewTransition(
      () => {
        exploreOverlay.classList.remove("hidden");
        renderExploreTab(tabId);
        syncCosmosSleepState();
      },
      { type: "dive-in", focusSelector: `#view-${tabId} h2` }
    );
    tr?.finished?.finally?.(syncCosmosSleepState);
  }

  function closeExploreOverlay() {
    stopLabTimers();
    const tr = runViewTransition(
      () => {
        exploreOverlay.classList.add("hidden");
        syncCosmosSleepState();
      },
      { type: "dive-out" }
    );
    tr?.finished?.finally?.(syncCosmosSleepState);
  }

  function openChamber(chamberId) {
    const ch = getChamberById(chamberId);
    try {
      window.Capacitor?.Plugins?.Haptics?.impact?.({ style: "LIGHT" });
    } catch {}

    state.activeChamberId = ch.id;
    state.focusedCosmosId = ch.id;
    cosmosCtrl?.focusRegion?.(ch.id, { flyTo: false, notify: false });
    renderCosmosHud();

    const tr = runViewTransition(
      () => {
        chamberOverlay.classList.remove("hidden");
        renderChamberWorkspace();
        if (chamberScroll) chamberScroll.scrollTop = 0;
        updateChamberScrollFx();
        syncCosmosSleepState();
      },
      { type: "dive-in", focusSelector: "#chamber-title" }
    );
    tr?.finished?.finally?.(syncCosmosSleepState);
  }

  function closeChamber() {
    window.speechSynthesis?.cancel?.();
    document.getElementById("chamber-tts-btn").setAttribute("aria-pressed", "false");
    cleanupSim?.();
    cleanupSim = null;

    const tr = runViewTransition(
      () => {
        state.activeChamberId = null;
        chamberOverlay.classList.add("hidden");
        renderCosmosHud();
        if (!exploreOverlay.classList.contains("hidden") && state.exploreTab === "atlas") {
          renderAtlasView();
        }
        syncCosmosSleepState();
      },
      { type: "dive-out" }
    );
    tr?.finished?.finally?.(syncCosmosSleepState);
  }

  function renderChamberWorkspace() {
    const ch = getChamberById(state.activeChamberId);
    const tierMeta = DEPTH_TIERS.find((d) => d.id === state.depth) || DEPTH_TIERS[0];
    const lvl = ch.levels[state.depth];

    document.getElementById("chamber-compass").textContent =
      `CHAMBER ${ch.order}/9 · ${tierMeta.badge}`;
    document.getElementById("chamber-art-img").src = `./assets/art/${ch.id}.webp`;
    document.getElementById("chamber-art-img").alt = ch.title.en;
    document.getElementById("chamber-region-eyebrow").textContent =
      `${String(ch.order).padStart(2, "0")} · ${t(ch.regionName)}`;
    document.getElementById("chamber-object-title").textContent = t(ch.objectTitle);
    document.getElementById("chamber-title").textContent = t(ch.title);
    document.getElementById("chamber-essence").textContent = t(ch.essence);
    document.getElementById("chamber-back-label").textContent =
      state.lang === "hi" ? "ब्रह्मांड में लौटें" : "Back to Cosmos";

    cleanupSim?.();
    const simMount = document.getElementById("chamber-sim-mount");
    cleanupSim = mountChamberSimulator(ch.id, simMount, state.lang);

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
        const nextDepth = b.dataset.setDepth;
        if (nextDepth === state.depth) return;
        const prevIdx = DEPTH_TIERS.findIndex((d) => d.id === state.depth);
        const nextIdx = DEPTH_TIERS.findIndex((d) => d.id === nextDepth);
        const type = nextIdx >= prevIdx ? "depth-up" : "depth-down";
        runViewTransition(
          () => {
            state.depth = nextDepth;
            persist();
            renderChamberWorkspace();
            renderCosmosHud();
            updateChamberScrollFx();
          },
          { type }
        );
      });
    });

    document.getElementById("chamber-assumes-banner").innerHTML = `
      <strong>${state.lang === "hi" ? "यह स्तर क्या पूर्व-ज्ञान मानता है" : "WHAT THIS LEVEL ASSUMES"}</strong>
      <div>${tPara(lvl.assumes)}</div>
    `;

    const isMastered = state.mastered.has(`${ch.id}:${state.depth}`);
    const mount = document.getElementById("chamber-content-mount");
    mount.innerHTML = `
      <article class="mv-plate reveal-item">
        <div class="plate-label">01 · ${state.lang === "hi" ? "सरल अनुभव एवं उदाहरण" : "INTUITION & ANALOGY"}</div>
        <div class="plate-prose">${tPara(lvl.storyAnalogy)}</div>
      </article>

      <article class="mv-plate reveal-item">
        <div class="plate-label">02 · ${state.lang === "hi" ? "मूल सिद्धांत एवं विज्ञान" : "CORE KNOWLEDGE & MECHANISM"}</div>
        <div class="plate-prose">${tPara(lvl.coreConcept)}</div>
        <div class="formula-box">
          <div>${escapeHtml(lvl.formulaOrSutra.expr)}</div>
          <div style="margin-top:0.35rem;font-size:0.74rem;opacity:0.8;font-family:var(--font-sans);">${escapeHtml(t(lvl.formulaOrSutra.note))}</div>
        </div>
      </article>

      <div class="pillars-grid">
        ${lvl.pillars.map((p) => `
          <article class="pillar-card reveal-item">
            <h4>${escapeHtml(t(p.title))}</h4>
            ${tPara(p.body)}
          </article>
        `).join("")}
      </div>

      <article class="mv-plate reveal-item">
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

      <article class="mv-plate reveal-item">
        <div class="plate-label">04 · ${state.lang === "hi" ? "मनन परीक्षा · समझ जाँचें" : "MANANA CHECK · VERIFY & UNLOCK"} ${isMastered ? "✓ MASTERED" : ""}</div>
        <div class="plate-prose">${tPara(lvl.mananaCheck.q)}</div>
        <div class="quiz-options">
          ${lvl.mananaCheck.options.map((opt, idx) => `
            <button type="button" class="quiz-opt-btn" data-opt-idx="${idx}">${tPara(opt)}</button>
          `).join("")}
        </div>
        <div id="quiz-feedback" class="quiz-rationale ${isMastered ? "" : "hidden"}">
          ${tPara(lvl.mananaCheck.rationale)}
        </div>
      </article>

      <article class="mv-plate reveal-item">
        <div class="plate-label">05 · ${state.lang === "hi" ? "अन्य मस्तिष्क कक्षों से संबंध" : "CONNECTED CHAMBERS"}</div>
        <div class="bridges-row">
          ${ch.connections.map((conn) => {
            const target = getChamberById(conn.targetId);
            return `
              <button type="button" class="bridge-jump-btn" data-jump-chamber="${target.id}">
                <div style="font-size:0.74rem;font-weight:700;color:${target.themeColor};">${String(target.order).padStart(2, "0")} · ${escapeHtml(t(target.shortPin))} →</div>
                <div style="font-size:0.76rem;color:var(--text-dim);margin-top:0.2rem;">${escapeHtml(t(conn.reason))}</div>
              </button>
            `;
          }).join("")}
        </div>
      </article>
    `;

    mount.querySelectorAll("[data-opt-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.optIdx);
        const correct = idx === lvl.mananaCheck.answer;
        mount.querySelectorAll("[data-opt-idx]").forEach((b) => b.classList.remove("is-correct", "is-wrong"));
        btn.classList.add(correct ? "is-correct" : "is-wrong");
        document.getElementById("quiz-feedback").classList.remove("hidden");
        if (correct) {
          state.mastered.add(`${ch.id}:${state.depth}`);
          persist();
          ladderEl.querySelector(`[data-set-depth="${state.depth}"] .ladder-step`).textContent = `${tierMeta.badge} ✓`;
        }
      });
    });

    mount.querySelectorAll("[data-jump-chamber]").forEach((btn) => {
      btn.addEventListener("click", () => openChamber(btn.dataset.jumpChamber));
    });
    observeRevealCards(mount);
    updateChamberScrollFx();
  }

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
    syncCosmosSleepState();
    const inner = guideDialog.querySelector(".mv-dialog-inner");
    if (inner) inner.scrollTop = 0;
  }

  if (!("closedBy" in HTMLDialogElement.prototype)) {
    const outside = (e, dlg) => {
      const r = dlg.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    guideDialog.addEventListener("pointerdown", (e) => { pressedOutside = outside(e, guideDialog); });
    guideDialog.addEventListener("pointerup", (e) => { if (pressedOutside && outside(e, guideDialog)) guideDialog.close(); });
  }

  guideDialog.addEventListener("close", () => {
    guideDialog.returnValue = "";
    state.seenGuide = true;
    persist();
    syncCosmosSleepState();
  });

  // Bind UI Events
  document.getElementById("btn-theme")?.addEventListener("click", () => {
    state.theme = state.theme === "obsidian" ? "paper" : "obsidian";
    persist();
    applyTheme();
  });

  document.getElementById("btn-motion")?.addEventListener("click", () => {
    state.motionPaused = !state.motionPaused;
    persist();
    applyMotionState();
    updateChamberScrollFx();
  });

  document.getElementById("btn-depth-cycle")?.addEventListener("click", () => {
    const idx = DEPTH_TIERS.findIndex((d) => d.id === state.depth);
    state.depth = DEPTH_TIERS[(idx + 1) % DEPTH_TIERS.length].id;
    persist();
    renderCosmosHud();
    if (!exploreOverlay.classList.contains("hidden") && state.exploreTab === "atlas") {
      renderAtlasView();
    }
  });

  document.getElementById("btn-lang")?.addEventListener("click", () => {
    const order = ["dual", "en", "hi"];
    state.lang = order[(order.indexOf(state.lang) + 1) % order.length];
    persist();
    renderCosmosHud();
    if (!exploreOverlay.classList.contains("hidden")) {
      renderExploreTab(state.exploreTab);
    }
    if (state.activeChamberId) renderChamberWorkspace();
  });

  document.getElementById("btn-guide")?.addEventListener("click", openGuideDialog);
  document.getElementById("btn-explore")?.addEventListener("click", () => openExploreOverlay("atlas"));
  document.getElementById("btn-fallback-atlas")?.addEventListener("click", () => openExploreOverlay("atlas"));
  document.getElementById("explore-back-btn")?.addEventListener("click", closeExploreOverlay);

  document.querySelectorAll("[data-explore-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = btn.dataset.exploreTab;
      if (next === state.exploreTab) return;
      const prevIdx = EXPLORE_TAB_ORDER.indexOf(state.exploreTab);
      const nextIdx = EXPLORE_TAB_ORDER.indexOf(next);
      const type = nextIdx >= prevIdx ? "tab-right" : "tab-left";
      runViewTransition(
        () => renderExploreTab(next),
        { type, focusSelector: `#view-${next} h2` }
      );
    });
  });

  document.getElementById("btn-focus-core")?.addEventListener("click", () => {
    selectCosmosRegion("chetna", true);
  });
  document.getElementById("btn-cosmos-overview")?.addEventListener("click", resetCosmosToOverview);
  document.getElementById("btn-cosmos-enter")?.addEventListener("click", () => {
    openChamber(state.focusedCosmosId || "chetna");
  });

  if (chamberScroll) {
    chamberScroll.addEventListener("scroll", updateChamberScrollFx, { passive: true });
  }
  document.getElementById("chamber-back-btn")?.addEventListener("click", closeChamber);

  document.getElementById("chamber-tts-btn")?.addEventListener("click", (e) => {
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

  try {
    import("@capacitor/app").then(({ App }) => {
      App.addListener("backButton", () => {
        if (guideDialog.open) guideDialog.close();
        else if (!chamberOverlay.classList.contains("hidden")) closeChamber();
        else if (!exploreOverlay.classList.contains("hidden")) closeExploreOverlay();
        else if (state.focusedCosmosId) resetCosmosToOverview();
        else App.exitApp();
      });
    }).catch(() => {});
  } catch {}

  applyTheme();
  renderCosmosHud();

  // Initialize Full-Screen 3D Volumetric Neural Cosmos
  const _sortedPins = [];
  cosmosCtrl = createNeuralCosmos({
    canvas: document.getElementById("cosmos-canvas"),
    initialSelectedId: null,
    onSelectRegion: (reg) => selectCosmosRegion(reg.id, false),
    onOpenRegion: (reg) => openChamber(reg.id),
    onProjectRegions: (projected) => {
      const vw = window.innerWidth || 390;
      const vh = window.innerHeight || 844;
      _sortedPins.length = 0;
      for (let i = 0; i < projected.length; i++) {
        const item = projected[i];
        const el = pinElements[item.id];
        if (!el) continue;
        if (!item.visible) {
          el.classList.add("is-offscreen");
          continue;
        }
        item._cx = Math.max(14, Math.min(vw - 14, item.x));
        item._cy = Math.max(76, Math.min(vh - 96, item.y));
        _sortedPins.push(item);
      }

      _sortedPins.sort((a, b) => a._cy - b._cy);
      for (let i = 0; i < _sortedPins.length; i++) {
        const a = _sortedPins[i];
        for (let j = i + 1; j < _sortedPins.length; j++) {
          const b = _sortedPins[j];
          if (Math.abs(a._cx - b._cx) < 158 && b._cy - a._cy < 28) {
            b._cy = Math.min(vh - 92, a._cy + 28);
          }
        }
      }

      for (let i = 0; i < _sortedPins.length; i++) {
        const item = _sortedPins[i];
        const el = pinElements[item.id];
        el.classList.remove("is-offscreen");
        const isSel = item.id === state.focusedCosmosId;
        const depthFade = Math.max(0.55, Math.min(1, 1.32 - item.dist / 48));
        const normX = item._cx / vw;
        const anchorX = normX < 0.28 ? "-2%" : normX > 0.72 ? "-98%" : "-50%";
        el.style.opacity = String(isSel ? 1 : depthFade.toFixed(2));
        el.style.transform = `translate3d(${item._cx.toFixed(1)}px, ${item._cy.toFixed(1)}px, 0) translate(${anchorX}, -50%)`;
      }
    }
  });

  if (!cosmosCtrl) {
    document.getElementById("cosmos-fallback")?.classList.remove("hidden");
    labelsHost?.classList.add("hidden");
  } else {
    applyMotionState();
    syncCosmosSleepState();
  }
}
