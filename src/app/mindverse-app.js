import { CHAMBERS, getChamberById } from "../data/chambers.js";
import { DEPTH_TIERS, UI_COPY } from "../data/ui-strings.js";
import { mountChamberSimulator } from "../simulators/chamber-simulators.js";
import { escapeHtml, renderConnectionsView, renderMindLabView, stopLabTimers } from "./neural-map.js";

const STORAGE_KEY = "mindverse_codex_v2";

const SAGITTAL_HOTSPOTS = [
  { id: "neuroscience", x: "27%", y: "43%" },
  { id: "philosophy", x: "33%", y: "27%" },
  { id: "mann", x: "39%", y: "38%" },
  { id: "psychology", x: "48%", y: "51%" },
  { id: "subconscious", x: "52%", y: "68%" },
  { id: "chetna", x: "49%", y: "19%" },
  { id: "upanishads", x: "60%", y: "28%" },
  { id: "quantum", x: "72%", y: "44%" },
  { id: "brainwaves", x: "65%", y: "67%" }
];

const DESCENT_LAYERS = [
  {
    depthTag: { en: "LAYER 01 · 0–15 mm · OUTER CORTEX", hi: "परत ०१ · बाह्य कॉर्टेक्स (जीवंत तार-जाल)" },
    ids: ["neuroscience"]
  },
  {
    depthTag: { en: "LAYER 02 · 20–45 mm · COGNITION & RHYTHM", hi: "परत ०२ · संज्ञान, भावना एवं तरंगें" },
    ids: ["psychology", "brainwaves"]
  },
  {
    depthTag: { en: "LAYER 03 · 50–75 mm · THE HIDDEN 95%", hi: "परत ०३ · गहन अवचेतन और स्वप्न-लोक" },
    ids: ["subconscious"]
  },
  {
    depthTag: { en: "LAYER 04 · 80 mm · MANN & UPANISHADIC KOSHAS", hi: "परत ०४ · मन (अंतःकरण) और उपनिषद कोश" },
    ids: ["mann", "upanishads"]
  },
  {
    depthTag: { en: "LAYER 05 · CORE · QUANTUM, PHILOSOPHY & CHETNA", hi: "परत ०५ · क्वांटम, दर्शन एवं शुद्ध चेतना" },
    ids: ["quantum", "philosophy", "chetna"]
  }
];

export function initMindVerseApp() {
  const state = {
    tab: "brain",
    lang: "dual",
    theme: "obsidian", // "obsidian" | "paper"
    depth: "school",
    selectedHotspot: "neuroscience",
    activeChamberId: null,
    mastered: new Set(),
    seenGuide: false
  };

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    if (saved.lang) state.lang = saved.lang;
    if (saved.theme) state.theme = saved.theme;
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
          theme: state.theme,
          depth: state.depth,
          mastered: [...state.mastered],
          seenGuide: state.seenGuide
        })
      );
    } catch {}
  }

  function applyTheme() {
    document.documentElement.dataset.theme = state.theme === "paper" ? "paper" : "obsidian";
    const themeBtn = document.getElementById("btn-theme");
    if (themeBtn) themeBtn.textContent = state.theme === "paper" ? "☾" : "◐";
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

  const chamberOverlay = document.getElementById("chamber-overlay");
  const guideDialog = document.getElementById("guide-dialog");
  let cleanupSim = null;

  function runViewTransition(updateFn, focusSelector) {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reduced) {
      updateFn();
      if (focusSelector) document.querySelector(focusSelector)?.focus?.({ preventScroll: true });
      return;
    }
    const tr = document.startViewTransition(updateFn);
    tr.finished.finally(() => {
      if (focusSelector) document.querySelector(focusSelector)?.focus?.({ preventScroll: true });
    });
  }

  function renderSagittalAtlas() {
    const host = document.getElementById("sagittal-hotspots");
    host.innerHTML = SAGITTAL_HOTSPOTS.map((hs) => {
      const ch = getChamberById(hs.id);
      const active = hs.id === state.selectedHotspot;
      return `
        <button type="button"
          class="hotspot-pin ${active ? "is-active" : ""}"
          data-hotspot-id="${ch.id}"
          style="left:${hs.x};top:${hs.y};--pin-color:${ch.themeColor};"
          aria-label="${escapeHtml(ch.title.en)}">
          ${String(ch.order).padStart(2, "0")}
        </button>
      `;
    }).join("");

    host.querySelectorAll("[data-hotspot-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.hotspotId;
        if (state.selectedHotspot === id) {
          openChamber(id);
        } else {
          state.selectedHotspot = id;
          renderSagittalAtlas();
        }
      });
    });

    const activeCh = getChamberById(state.selectedHotspot);
    document.getElementById("callout-region").textContent =
      `${String(activeCh.order).padStart(2, "0")} · ${t(activeCh.regionName)}`;
    document.getElementById("callout-title").textContent = t(activeCh.title);
  }

  function renderDepthDescent() {
    const listEl = document.getElementById("depth-descent-list");
    listEl.innerHTML = DESCENT_LAYERS.map((layer) => `
      <div class="descent-layer-group">
        <div class="descent-depth-tag">${escapeHtml(t(layer.depthTag))}</div>
        ${layer.ids.map((id) => {
          const ch = getChamberById(id);
          const dots = DEPTH_TIERS.map((d) =>
            `<span class="mastery-dot ${state.mastered.has(`${ch.id}:${d.id}`) ? "done" : ""}"></span>`
          ).join("");
          return `
            <button type="button" class="descent-card" data-open-chamber="${ch.id}">
              <img src="./assets/art/${ch.id}.webp" alt="" class="descent-thumb" loading="lazy" />
              <div class="descent-card-body">
                <div class="atlas-card-top">
                  <span class="atlas-badge" style="color:${ch.themeColor};">${String(ch.order).padStart(2, "0")} · ${escapeHtml(state.lang === "hi" ? ch.regionName.hi : ch.regionName.en)}</span>
                  <span class="mastery-dots">${dots}</span>
                </div>
                <h3>${escapeHtml(t(ch.title))}</h3>
                <p>${escapeHtml(t(ch.essence))}</p>
              </div>
            </button>
          `;
        }).join("")}
      </div>
    `).join("");

    listEl.querySelectorAll("[data-open-chamber]").forEach((btn) => {
      btn.addEventListener("click", () => openChamber(btn.dataset.openChamber));
    });
  }

  function renderHeaderAndHud() {
    const langLabels = { dual: "EN + हि", en: "English", hi: "हिन्दी" };
    document.getElementById("lang-label").textContent = langLabels[state.lang] || "EN + हि";
    document.getElementById("mv-brand-sub").textContent =
      state.lang === "hi" ? UI_COPY.brandSub.hi : UI_COPY.brandSub.en;

    document.querySelectorAll("[data-global-depth]").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.globalDepth === state.depth);
    });

    const tier = DEPTH_TIERS.find((d) => d.id === state.depth) || DEPTH_TIERS[0];
    document.getElementById("brain-dock-hint").textContent =
      `${t(tier.title)} — ${t(tier.assumes)}`;

    document.getElementById("descent-heading").textContent =
      state.lang === "hi" ? "मस्तिष्क की परतों में क्रमशः उतरें" : "Descend Layer by Layer Into the Brain";

    UI_COPY.navTabs.forEach((nt) => {
      const span = document.querySelector(`[data-nav-label="${nt.id}"]`);
      if (span) span.textContent = state.lang === "hi" ? nt.label.hi : nt.label.en;
    });

    renderSagittalAtlas();
    renderDepthDescent();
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
                    <span class="atlas-badge" style="color:${ch.themeColor};">${String(ch.order).padStart(2, "0")} · ${escapeHtml(state.lang === "hi" ? ch.regionName.hi : ch.regionName.en)}</span>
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
          onOpenChamber: (id) => openChamber(id)
        });
      }
      if (nextTab === "lab") {
        renderMindLabView(document.getElementById("view-lab"), state, {
          onOpenChamber: (id) => openChamber(id)
        });
      }
    }, nextTab === "brain" ? null : `#view-${nextTab} h2`);
  }

  function openChamber(chamberId) {
    const ch = getChamberById(chamberId);
    try {
      window.Capacitor?.Plugins?.Haptics?.impact?.({ style: "LIGHT" });
    } catch {}

    state.activeChamberId = ch.id;
    state.selectedHotspot = ch.id;

    runViewTransition(() => {
      chamberOverlay.classList.remove("hidden");
      renderChamberWorkspace();
      document.getElementById("chamber-scroll").scrollTop = 0;
    }, "#chamber-title");
  }

  function closeChamber() {
    window.speechSynthesis?.cancel?.();
    document.getElementById("chamber-tts-btn").setAttribute("aria-pressed", "false");
    cleanupSim?.();
    cleanupSim = null;

    runViewTransition(() => {
      state.activeChamberId = null;
      chamberOverlay.classList.add("hidden");
      renderHeaderAndHud();
      if (state.tab === "atlas") renderAtlasView();
    });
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
      state.lang === "hi" ? "एटलस में लौटें" : "Back to Atlas";

    // Mount bespoke 2D interactive scientific simulator
    cleanupSim?.();
    const simMount = document.getElementById("chamber-sim-mount");
    cleanupSim = mountChamberSimulator(ch.id, simMount, state.lang);

    // 4-Tier Depth Ladder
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
        renderChamberWorkspace();
      });
    });

    document.getElementById("chamber-assumes-banner").innerHTML = `
      <strong>${state.lang === "hi" ? "यह स्तर क्या पूर्व-ज्ञान मानता है" : "WHAT THIS LEVEL ASSUMES"}</strong>
      <div>${tPara(lvl.assumes)}</div>
    `;

    const isMastered = state.mastered.has(`${ch.id}:${state.depth}`);
    const mount = document.getElementById("chamber-content-mount");
    mount.innerHTML = `
      <article class="mv-plate">
        <div class="plate-label">01 · ${state.lang === "hi" ? "सरल अनुभव एवं उदाहरण" : "INTUITION & ANALOGY"}</div>
        <div class="plate-prose">${tPara(lvl.storyAnalogy)}</div>
      </article>

      <article class="mv-plate">
        <div class="plate-label">02 · ${state.lang === "hi" ? "मूल सिद्धांत एवं विज्ञान" : "CORE KNOWLEDGE & MECHANISM"}</div>
        <div class="plate-prose">${tPara(lvl.coreConcept)}</div>
        <div class="formula-box">
          <div>${escapeHtml(lvl.formulaOrSutra.expr)}</div>
          <div style="margin-top:0.35rem;font-size:0.74rem;opacity:0.8;font-family:var(--font-sans);">${escapeHtml(t(lvl.formulaOrSutra.note))}</div>
        </div>
      </article>

      <div class="pillars-grid">
        ${lvl.pillars.map((p) => `
          <article class="pillar-card">
            <h4>${escapeHtml(t(p.title))}</h4>
            ${tPara(p.body)}
          </article>
        `).join("")}
      </div>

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

      <article class="mv-plate">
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

      <article class="mv-plate">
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
  });

  // Bind UI Events
  document.getElementById("btn-theme").addEventListener("click", () => {
    state.theme = state.theme === "obsidian" ? "paper" : "obsidian";
    persist();
    applyTheme();
  });

  document.getElementById("btn-lang").addEventListener("click", () => {
    const order = ["dual", "en", "hi"];
    state.lang = order[(order.indexOf(state.lang) + 1) % order.length];
    persist();
    renderHeaderAndHud();
    if (state.tab === "atlas") renderAtlasView();
    if (state.tab === "bridges") {
      renderConnectionsView(document.getElementById("view-bridges"), state, { t, onOpenChamber: (id) => openChamber(id) });
    }
    if (state.activeChamberId) renderChamberWorkspace();
  });

  document.getElementById("btn-guide").addEventListener("click", openGuideDialog);
  document.getElementById("callout-enter-btn").addEventListener("click", () => openChamber(state.selectedHotspot));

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

  try {
    import("@capacitor/app").then(({ App }) => {
      App.addListener("backButton", () => {
        if (guideDialog.open) guideDialog.close();
        else if (!chamberOverlay.classList.contains("hidden")) closeChamber();
        else if (state.tab !== "brain") switchTab("brain");
        else App.exitApp();
      });
    }).catch(() => {});
  } catch {}

  applyTheme();
  renderHeaderAndHud();

  if (!state.seenGuide) {
    setTimeout(() => openGuideDialog(), 300);
  }
}
