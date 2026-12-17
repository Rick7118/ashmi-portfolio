/* ==========================================================================
   Ashmi Sarkar — Editorial Portfolio Interactions
   ========================================================================== */

(() => {
  "use strict";

  // --------------------------------------------------------------------------
  // 1. Case Study Dossier Data
  // --------------------------------------------------------------------------
  const CASE_STUDIES = {
    "ss-digipro": {
      tag: "Social & Content",
      meta: "Client Servicing Executive · S.S. Digipro, Kolkata · Jan 2026 – Jul 2026",
      title: "Central Referral Hospital (Manipal Group)",
      lead: "Managed client servicing and digital communication for Central Referral Hospital, aligning monthly content calendars, creatives, AI-assisted content, and performance reporting.",
      kpis: [
        { value: "Manipal Group", label: "Hospital account" },
        { value: "AI + Briefs", label: "Content & creative flow" },
        { value: "Monthly KPIs", label: "Client performance reports" },
      ],
      problem:
        "Healthcare communication demands clinical accuracy alongside clear, empathetic patient-facing messaging across an unbroken monthly publishing schedule.",
      insight:
        "Combining structured content calendars with AI-assisted drafting and monthly engagement reviews keeps creative output consistent while grounding campaign decisions in audience behaviour.",
      strategy: [
        "Managed client servicing and day-to-day digital communication for Central Referral Hospital (Manipal Group).",
        "Coordinated monthly social media content calendars, creative requirements, and AI-assisted content development.",
        "Reviewed monthly social media performance and translated engagement insights into structured client reports guiding campaign and brand communication decisions.",
      ],
      learnings:
        "Integrating AI-assisted workflows into disciplined editorial calendars freed bandwidth for deeper monthly analytics and clearer client communication.",
    },
    "brandcom-pr": {
      tag: "PR & Outreach",
      meta: "PR Executive Intern · BrandCom PR, Bengaluru · Mar 2025 – Apr 2025",
      title: "Higher-Ed Media Relations & Outreach",
      lead: "Supported media relations, competitor research, and targeted journalist outreach for IIM Bangalore, TAPMI, JAGSOM, and Ryan Group.",
      kpis: [
        { value: "4 Institutions", label: "IIMB, TAPMI, JAGSOM, Ryan" },
        { value: "Lusha & Skribe", label: "Targeted media outreach" },
        { value: "3 Outlets", label: "Earned coverage secured" },
      ],
      problem:
        "Leading management institutes and school networks require sustained editorial visibility and differentiated positioning in a crowded education media cycle.",
      insight:
        "Beat-specific journalist research and tailored press angles outperform generic mass outreach when pitching education and institutional stories.",
      strategy: [
        "Conducted competitor research and supported communications across IIM Bangalore, TAPMI, JAGSOM, and Ryan Group.",
        "Executed targeted journalist outreach workflows using Lusha and Skribe.",
        "Contributed press releases and newsletters to support pitch cycles and stakeholder updates.",
      ],
      learnings:
        "Secured editorial coverage in Brainfeed Magazine, Shreyas WebMedia Solutions, and Responsible Us through disciplined beat mapping and concise press writing.",
    },
    "source-sync": {
      tag: "Brand & Strategy",
      meta: "Marketing & Business Development Intern · Source Sync Solutions, Bengaluru · Nov 2025 – Jan 2026",
      title: "DACH Region Manufacturing Analysis",
      lead: "Combined client communication, content planning, and campaign coordination with market analysis of India-based manufacturing units in the DACH region.",
      kpis: [
        { value: "DACH Region", label: "Cross-border market study" },
        { value: "German A1", label: "Regional language basis" },
        { value: "B2B & Content", label: "Campaign & BD alignment" },
      ],
      problem:
        "Supporting cross-border business development required clearer market intelligence on how India-based manufacturing units operate and compete across the DACH region.",
      insight:
        "Pairing regional market trend analysis directly with content planning ensures outreach and campaign coordination reflect real industry context.",
      strategy: [
        "Contributed to market analysis of India-based manufacturing units in the DACH region, tracking relevant market trends.",
        "Supported ongoing client communication and business development coordination.",
        "Assisted with content planning and campaign coordination across marketing and BD workstreams.",
      ],
      learnings:
        "Connecting primary market research directly to campaign planning strengthened both B2B stakeholder communication and regional analysis.",
    },
    "max-cement": {
      tag: "Brand & Strategy",
      meta: "Branding & Marketing Intern · Max Cement (Green Valley Pvt. Ltd.), Kolkata · May 2024 – Sep 2024",
      title: "Assam Partner & Leadership Activations",
      lead: "Coordinated ideation, stakeholder engagement, and event logistics for channel-partner networking and leadership programmes across Assam alongside branding assets.",
      kpis: [
        { value: "Assam", label: "Regional event logistics" },
        { value: "Partner Events", label: "Networking & leadership" },
        { value: "Brand Assets", label: "Campaign & corp creatives" },
      ],
      problem:
        "Strengthening channel-partner alignment across regional markets requires cohesive corporate branding backed by reliable on-ground event coordination.",
      insight:
        "Channel partners and leadership cohorts respond strongest when stakeholder outreach, logistics, and visual campaign creatives reinforce one consistent brand narrative.",
      strategy: [
        "Coordinated ideation and execution for channel-partner networking and leadership/training programmes.",
        "Managed stakeholder engagement and on-ground event logistics across Assam.",
        "Developed branding assets and campaign creatives supporting corporate communication and marketing initiatives.",
      ],
      learnings:
        "Pairing hands-on regional logistics with visual brand asset creation delivered cohesive corporate communication across partner touchpoints.",
    },
  };

  const STAGE_META = {
    "ss-digipro": {
      tone: "art-cream",
      tag: "Social & Content",
      date: "Jan – Jul 2026",
      org: "S.S. Digipro · Kolkata",
      headline: "Healthcare digital communication & monthly reporting",
      artifacts: ["Content Calendars", "AI Workflows", "Monthly KPI Decks"],
      highlight: "Manipal Group",
      subhighlight: "Central Referral Hospital account",
    },
    "brandcom-pr": {
      tone: "art-orchid",
      tag: "PR & Outreach",
      date: "Mar – Apr 2025",
      org: "BrandCom PR · Bengaluru",
      headline: "Higher-education media relations & press outreach",
      artifacts: ["Lusha & Skribe", "Press Releases", "Newsletters"],
      highlight: "3 Media Placements",
      subhighlight: "Brainfeed · Shreyas WebMedia · Responsible Us",
    },
    "source-sync": {
      tone: "art-sage",
      tag: "Brand & Strategy",
      date: "Nov 2025 – Jan 2026",
      org: "Source Sync Solutions · Bengaluru",
      headline: "DACH manufacturing analysis & campaign alignment",
      artifacts: ["DACH Market Study", "Content Planning", "B2B Coordination"],
      highlight: "DACH Region",
      subhighlight: "India-based manufacturing units analysis",
    },
    "max-cement": {
      tone: "art-coral",
      tag: "Brand & Strategy",
      date: "May – Sep 2024",
      org: "Max Cement (Green Valley Pvt. Ltd.)",
      headline: "Channel-partner activations & corporate brand creatives",
      artifacts: ["Assam Logistics", "Leadership Events", "Brand Creatives"],
      highlight: "Assam Activations",
      subhighlight: "Channel-partner & leadership programmes",
    },
  };

  // --------------------------------------------------------------------------
  // 2. Light / Dark Mode Toggle
  // --------------------------------------------------------------------------
  const themeMeta = document.querySelector('meta[name="color-scheme"]');
  const themeToggleBtn = document.getElementById("theme-toggle");
  const darkMediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
  let memoryScheme = null;

  function getSystemScheme() {
    return darkMediaQuery.matches ? "dark" : "light";
  }

  function getStoredScheme() {
    try {
      const value = localStorage.getItem("color-scheme");
      return value === "light" || value === "dark" ? value : null;
    } catch (_) {
      return memoryScheme;
    }
  }

  function syncThemeUI() {
    const stored = getStoredScheme();
    const effective = stored || getSystemScheme();
    if (themeMeta) {
      themeMeta.content = stored || "light dark";
    }
    if (themeToggleBtn) {
      const nextMode = effective === "dark" ? "light" : "dark";
      themeToggleBtn.setAttribute("aria-label", `Switch to ${nextMode} mode`);
    }
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      const currentRendered = getStoredScheme() || getSystemScheme();
      const targetScheme = currentRendered === "dark" ? "light" : "dark";

      if (targetScheme === getSystemScheme()) {
        memoryScheme = null;
        try {
          localStorage.removeItem("color-scheme");
        } catch (_) {}
      } else {
        memoryScheme = targetScheme;
        try {
          localStorage.setItem("color-scheme", targetScheme);
        } catch (_) {}
      }

      syncThemeUI();
    });
  }

  window.addEventListener("storage", (event) => {
    if (event.key === "color-scheme") syncThemeUI();
  });
  darkMediaQuery.addEventListener("change", syncThemeUI);
  syncThemeUI();

  // --------------------------------------------------------------------------
  // 3. Sliding Filter Tab Bar & Interactive Editorial Index Stage
  // --------------------------------------------------------------------------
  const filterBar = document.querySelector(".filter-bar");
  const filterIndicator = document.querySelector(".filter-indicator");
  const filterTabs = Array.from(document.querySelectorAll(".filter-tab"));
  const caseItems = Array.from(document.querySelectorAll(".case-index-item"));
  const stageFrame = document.getElementById("active-case-stage");
  const stageTag = document.getElementById("stage-tag");
  const stageDate = document.getElementById("stage-date");
  const stageOrg = document.getElementById("stage-org");
  const stageHeadline = document.getElementById("stage-headline");
  const stageArtifacts = document.getElementById("stage-artifacts");
  const stageHighlight = document.getElementById("stage-highlight");
  const stageSubhighlight = document.getElementById("stage-subhighlight");
  const stageOpenBtn = document.getElementById("stage-open-btn");

  function setStagePreview(caseId) {
    const meta = STAGE_META[caseId];
    if (!meta || !stageFrame) return;

    caseItems.forEach((item) => {
      item.classList.toggle("is-selected", item.dataset.casePreview === caseId);
    });

    stageFrame.classList.remove("art-cream", "art-orchid", "art-sage", "art-coral");
    stageFrame.classList.add(meta.tone);

    if (stageTag) stageTag.textContent = meta.tag;
    if (stageDate) stageDate.textContent = meta.date;
    if (stageOrg) stageOrg.textContent = meta.org;
    if (stageHeadline) stageHeadline.textContent = meta.headline;
    if (stageHighlight) stageHighlight.textContent = meta.highlight;
    if (stageSubhighlight) stageSubhighlight.textContent = meta.subhighlight;
    if (stageOpenBtn) stageOpenBtn.dataset.openCase = caseId;

    if (stageArtifacts) {
      stageArtifacts.replaceChildren(
        ...meta.artifacts.map((label) => {
          const span = document.createElement("span");
          span.textContent = label;
          return span;
        })
      );
    }
  }

  caseItems.forEach((item) => {
    const id = item.dataset.casePreview;
    if (!id) return;
    item.addEventListener("mouseenter", () => setStagePreview(id));
    item.addEventListener("focusin", () => setStagePreview(id));
  });

  function moveIndicator(tab) {
    if (!filterBar || !filterIndicator || !tab) return;
    const barRect = filterBar.getBoundingClientRect();
    const tabRect = tab.getBoundingClientRect();
    const offsetX = tabRect.left - barRect.left - 4;
    filterIndicator.style.width = `${tabRect.width}px`;
    filterIndicator.style.transform = `translateX(${offsetX}px)`;
  }

  function activateTab(tab) {
    const filter = tab.dataset.filter;
    filterTabs.forEach((btn) => {
      const active = btn === tab;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });

    let firstVisibleId = null;
    caseItems.forEach((item) => {
      const matches = filter === "all" || item.dataset.category === filter;
      item.hidden = !matches;
      if (matches && !firstVisibleId) {
        firstVisibleId = item.dataset.casePreview;
      }
    });

    if (firstVisibleId) {
      setStagePreview(firstVisibleId);
    }

    moveIndicator(tab);
  }

  // Top nav active pill framing
  const navLinks = document.querySelectorAll(".nav-links a");
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.forEach((l) => l.classList.remove("is-framed"));
      link.classList.add("is-framed");
    });
  });

  filterTabs.forEach((tab, idx) => {
    tab.addEventListener("click", () => activateTab(tab));

    tab.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        const next = filterTabs[(idx + 1) % filterTabs.length];
        next.focus();
        activateTab(next);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        const prev = filterTabs[(idx - 1 + filterTabs.length) % filterTabs.length];
        prev.focus();
        activateTab(prev);
      }
    });
  });

  const initialActiveTab = filterTabs.find((t) => t.classList.contains("is-active")) || filterTabs[0];
  if (initialActiveTab) {
    moveIndicator(initialActiveTab);
    document.fonts?.ready?.then(() => moveIndicator(filterTabs.find((t) => t.classList.contains("is-active")) || initialActiveTab));
    window.addEventListener("resize", () => {
      const active = filterTabs.find((t) => t.classList.contains("is-active"));
      if (active) moveIndicator(active);
    });
  }

  // --------------------------------------------------------------------------
  // 4. Native <dialog> Slide-Over Dossiers (Top-Layer Exit Fallback)
  // --------------------------------------------------------------------------
  let supportsDisplayTransition;
  function canTransitionDisplay() {
    if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
    if (!window.CSS?.supports?.("transition-behavior", "allow-discrete") || !document.body) {
      return false;
    }
    const probe = document.createElement("div");
    probe.style.cssText = "transition: display 1s allow-discrete !important; display: block;";
    document.body.appendChild(probe);
    getComputedStyle(probe).display;
    probe.style.display = "none";
    supportsDisplayTransition = getComputedStyle(probe).display === "block";
    probe.remove();
    return supportsDisplayTransition;
  }

  function supportsTopLayerExit() {
    return Boolean(window.CSS?.supports?.("overlay", "auto") && canTransitionDisplay());
  }

  async function closeTopLayer(dialog) {
    if (!dialog?.open) return;
    if (!supportsTopLayerExit()) {
      dialog.setAttribute("data-closing", "");
      const animations = dialog.getAnimations({ subtree: true });
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((a) => a.finished)),
          new Promise((r) => setTimeout(r, 450)),
        ]);
      }
      if (!dialog.hasAttribute("data-closing")) return;
      dialog.removeAttribute("data-closing");
    }
    dialog.close();
  }

  function setupDialog(dialog) {
    if (!dialog) return;

    dialog.addEventListener("cancel", (event) => {
      event.preventDefault();
      closeTopLayer(dialog);
    });

    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const outside = (e) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      dialog.addEventListener("pointerdown", (e) => {
        pressedOutside = outside(e);
      });
      dialog.addEventListener("pointerup", (e) => {
        if (pressedOutside && outside(e)) closeTopLayer(dialog);
      });
    }
  }

  const caseDialog = document.getElementById("case-dialog");
  const resumeDialog = document.getElementById("resume-dialog");
  setupDialog(caseDialog);
  setupDialog(resumeDialog);

  document.querySelectorAll("[data-close-dialog]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = document.getElementById(btn.dataset.closeDialog);
      if (target) closeTopLayer(target);
    });
  });

  document.querySelectorAll("[data-open-case]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const id = trigger.dataset.openCase;
      const data = CASE_STUDIES[id];
      if (!data || !caseDialog) return;

      document.getElementById("case-dialog-tag").textContent = data.tag;
      document.getElementById("case-dialog-meta").textContent = data.meta;
      document.getElementById("case-dialog-title").textContent = data.title;
      document.getElementById("case-dialog-lead").textContent = data.lead;
      document.getElementById("case-dialog-problem").textContent = data.problem;
      document.getElementById("case-dialog-insight").textContent = data.insight;
      document.getElementById("case-dialog-learnings").textContent = data.learnings;

      const kpisContainer = document.getElementById("case-dialog-kpis");
      kpisContainer.replaceChildren(
        ...data.kpis.map((kpi) => {
          const box = document.createElement("div");
          box.className = "dossier-fact-box";
          const strong = document.createElement("strong");
          strong.textContent = kpi.value;
          const span = document.createElement("span");
          span.textContent = kpi.label;
          box.append(strong, span);
          return box;
        })
      );

      const strategyList = document.getElementById("case-dialog-strategy");
      strategyList.replaceChildren(
        ...data.strategy.map((step) => {
          const li = document.createElement("li");
          li.textContent = step;
          return li;
        })
      );

      caseDialog.removeAttribute("data-closing");
      caseDialog.showModal();
    });
  });

  document.querySelectorAll("[data-open-resume]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!resumeDialog) return;
      resumeDialog.removeAttribute("data-closing");
      resumeDialog.showModal();
    });
  });

  const printResumeBtn = document.getElementById("print-resume-btn");
  if (printResumeBtn) {
    printResumeBtn.addEventListener("click", () => window.print());
  }

  // --------------------------------------------------------------------------
  // 5. Copy Email & Minimal Toast
  // --------------------------------------------------------------------------
  const toastEl = document.getElementById("toast");
  let toastTimer;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2400);
  }

  document.querySelectorAll("[data-email]").forEach((el) => {
    el.addEventListener("click", async (e) => {
      e.preventDefault();
      const email = el.dataset.email;
      try {
        await navigator.clipboard.writeText(email);
        showToast("Email copied to clipboard");
      } catch (_) {
        showToast(email);
      }
    });
  });

  // --------------------------------------------------------------------------
  // 6. Contact Form Validation
  // --------------------------------------------------------------------------
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");

  if (contactForm) {
    const linkError = (el, shown) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const ids = (el.getAttribute("aria-describedby") || "")
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) ids.push(errorId);
      if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
      else el.removeAttribute("aria-describedby");
    };

    const supportsUserInvalid = CSS.supports("selector(:user-invalid)");
    const dirtyState = new WeakMap();

    const syncField = (el) => {
      if (!el.matches?.("input, select, textarea")) return;
      let isInvalid = false;

      if (supportsUserInvalid) {
        isInvalid = el.matches(":user-invalid");
      } else {
        const state = dirtyState.get(el);
        if (state?.hasBlurred) {
          isInvalid = !el.validity.valid;
          el.classList.toggle("user-invalid-fallback", isInvalid);
        }
      }

      el.setAttribute("aria-invalid", isInvalid ? "true" : "false");
      linkError(el, isInvalid);
    };

    contactForm.querySelectorAll("input, select, textarea").forEach((el) => {
      el.setAttribute("aria-invalid", "false");
    });

    contactForm.addEventListener(
      "blur",
      (e) => {
        const el = e.target;
        if (!el.checkValidity) return;
        const state = dirtyState.get(el) || { hasBlurred: false };
        state.hasBlurred = true;
        dirtyState.set(el, state);
        syncField(el);
      },
      true
    );

    contactForm.addEventListener("input", (e) => {
      const el = e.target;
      if (!el.checkValidity) return;
      syncField(el);
    });

    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      let firstInvalid = null;

      contactForm.querySelectorAll("input, select, textarea").forEach((el) => {
        dirtyState.set(el, { hasBlurred: true });
        if (!el.checkValidity()) {
          if (!firstInvalid) firstInvalid = el;
          if (!supportsUserInvalid) {
            el.classList.add("user-invalid-fallback");
          }
          el.setAttribute("aria-invalid", "true");
          linkError(el, true);
        } else {
          syncField(el);
        }
      });

      if (firstInvalid) {
        firstInvalid.focus();
        if (formStatus) formStatus.textContent = "";
        return;
      }

      const nameVal = document.getElementById("contact-name")?.value.trim() || "there";
      if (formStatus) {
        formStatus.textContent = `Thank you, ${nameVal}. Connect a form endpoint (or email ashmi.sarkar@gmail.com) to forward submissions.`;
      }
      showToast("Inquiry noted");
      contactForm.reset();
      contactForm.querySelectorAll("input, select, textarea").forEach((el) => {
        dirtyState.delete(el);
        el.classList.remove("user-invalid-fallback");
        el.setAttribute("aria-invalid", "false");
        linkError(el, false);
      });
    });
  }
})();
