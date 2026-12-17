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
      title: "CRH Manipal & Sukino Continuum Care",
      lead: "End-to-end content strategy, copywriting, calendars, video briefs, and monthly KPI reporting across two healthcare brands.",
      images: [
        { src: "assets/work-crh.jpg", alt: "Central Referral Hospital social reels grid" },
        { src: "assets/work-sukino.jpg", alt: "Sukino Continuum Care social feed grid" },
      ],
      kpis: [
        { value: "2 Brands", label: "CRH Manipal & Sukino" },
        { value: "Reels + Feed", label: "Video & creative briefs" },
        { value: "Monthly KPIs", label: "Analytics & reporting" },
      ],
      problem:
        "Healthcare brands need clinical clarity paired with warm patient storytelling on a consistent monthly calendar.",
      insight:
        "Dedicated video briefs for CRH reels and awareness series for Sukino turn medical services into approachable human stories.",
      strategy: [
        "Owned monthly content calendars, ideation, and copywriting for CRH & Sukino.",
        "Planned video briefs for patient recovery reels & doctor wellness campaigns.",
        "Delivered monthly analytics decks guiding creatives and AI-assisted workflows.",
      ],
      learnings:
        "Pairing AI-assisted production with consistent creative direction kept healthcare messaging both accurate and engaging.",
    },
    "canva-creatives": {
      tag: "Social & Content",
      meta: "Social Media Creatives · Designed on Canva",
      title: "Instagram Posts, Flyers & Brand Posters",
      lead: "Campaign creatives and social formats designed on Canva across FMCG, building materials, skincare, F&B, and adaptive apparel.",
      images: [
        {
          src: "assets/work-canva-creatives.jpg",
          alt: "Canva social creatives for Cadbury, Max Cement, Solis Serum, Crust Corner, Zyenika, and OneTon",
        },
      ],
      kpis: [
        { value: "6+ Brands", label: "FMCG, F&B, skincare & cement" },
        { value: "Canva Suite", label: "Posts, flyers & posters" },
        { value: "Bilingual", label: "English & Assamese creatives" },
      ],
      problem:
        "Different consumer categories require distinct tone, typography, and hooks to stand out cleanly in fast social feeds.",
      insight:
        "Tailoring layout hierarchy and story framing per brand builds instant recognition from emotional long-distance copy to bold product promos.",
      strategy: [
        "Cadbury ('Share a Bite'), OneTon Sushi & Crust Corner consumer hook posts.",
        "Max Cement Ambubachi Mela '24 festival banner & Assamese Max Power Plus poster.",
        "Solis Serum product launch creative & Zyenika '#everybodymatters' founder spotlight.",
      ],
      learnings:
        "Rapid iteration in Canva paired with brand-specific visual hooks translates diverse briefs cleanly into scroll-stopping posts.",
    },
    "firki-redesign": {
      tag: "Brand & Strategy",
      meta: "E-Commerce & Sales Intern · FIRKI by Sweta Agarwal · Aug 2024 – Sep 2024",
      title: "Firki Official Website Redesign Ideation",
      lead: "Homepage UX redesign concepts, category grid architecture, and Friendship's Day promotional campaign flow alongside store operations.",
      images: [
        {
          src: "assets/work-firki-redesign.jpg",
          alt: "Firki homepage blocks, category grid concepts, and Friendship's Day banner ideation",
        },
      ],
      kpis: [
        { value: "3 UX Blocks", label: "Header, carousel & category grid" },
        { value: "Zara-Inspired", label: "Sleek editorial layout" },
        { value: "First-Buy Flow", label: "Campaign & popup banner" },
      ],
      problem:
        "The online storefront needed cleaner navigation, stronger mobile discovery, and editorial product presentation without losing brand identity.",
      insight:
        "Large imagery with minimal typography, simplified right-aligned links, and 2x2 / 3x2 category grids reduce friction from landing to checkout.",
      strategy: [
        "Block 1: Left-aligned logo, right navigation links, mobile hamburger menu & search bar.",
        "Block 2: Full-width collection carousel with subtle hover zoom & 2x2 / 3x2 category grids.",
        "Campaign popup & Friendship's Day sale banner flow paired with catalogue management.",
      ],
      learnings:
        "Combining live e-commerce listing work with UX ideation bridged merchandising accuracy and storefront conversion design.",
    },
    "brandcom-pr": {
      tag: "PR & Outreach",
      meta: "PR Executive Intern · BrandCom PR, Bengaluru · Mar 2025 – Apr 2025",
      title: "Higher-Ed Media Relations & Outreach",
      lead: "Media relations, beat research, and journalist outreach for IIM Bangalore, TAPMI, JAGSOM, and Ryan Group.",
      images: [],
      kpis: [
        { value: "4 Institutions", label: "IIMB, TAPMI, JAGSOM, Ryan" },
        { value: "Lusha & Skribe", label: "Journalist outreach stack" },
        { value: "3 Outlets", label: "Earned media placements" },
      ],
      problem:
        "Education brands compete fiercely for share of voice in national and trade media.",
      insight:
        "Tailored beat mapping and concise press pitches outperform generic distribution.",
      strategy: [
        "Competitor research & media monitoring across 4 institutional accounts.",
        "Targeted journalist outreach via Lusha & Skribe.",
        "Drafted press releases and newsletters securing coverage in Brainfeed, Shreyas WebMedia & Responsible Us.",
      ],
      learnings:
        "Structured journalist lists and tight story angles drove faster responses and earned placements.",
    },
    "source-sync": {
      tag: "Brand & Strategy",
      meta: "Marketing & BD Intern · Source Sync Solutions, Bengaluru · Nov 2025 – Jan 2026",
      title: "DACH Region Manufacturing Analysis",
      lead: "Cross-border market research on India-based manufacturing units in the DACH region paired with content & BD coordination.",
      images: [],
      kpis: [
        { value: "DACH Region", label: "Manufacturing market study" },
        { value: "German A1", label: "Regional foundation" },
        { value: "B2B + Content", label: "Campaign & BD sync" },
      ],
      problem:
        "Cross-border B2B outreach needed sharper intelligence on manufacturing presence in DACH markets.",
      insight:
        "Linking industry research directly to content planning keeps BD pitches grounded in real market trends.",
      strategy: [
        "Tracked India-based manufacturing units and trends across the DACH region.",
        "Supported ongoing client communication and BD coordination.",
        "Aligned content planning with active business development campaigns.",
      ],
      learnings:
        "Grounding content strategy in market intelligence strengthened cross-border stakeholder outreach.",
    },
    "max-cement": {
      tag: "Brand & Strategy",
      meta: "Branding & Marketing Intern · Max Cement (Green Valley Pvt. Ltd.) · May 2024 – Sep 2024",
      title: "Assam Partner Events, Quiz & Leadership",
      lead: "Northeast office cluster mapping, Guwahati school quiz competition flow, 3-day leadership training schedules, and corporate creatives.",
      images: [
        {
          src: "assets/work-max-events.jpg",
          alt: "Max Cement Assam sales map, competition event flow, and 3-day leadership schedule",
        },
      ],
      kpis: [
        { value: "NE Cluster Map", label: "Guwahati & Assam zones" },
        { value: "100+ Schools", label: "Bilingual quiz event plan" },
        { value: "3-Day Program", label: "Channel & leader schedule" },
      ],
      problem:
        "Regional partner events and youth engagements across Assam required structured venue clustering, clear run-of-show rules, and unified branding.",
      insight:
        "Mapping Guwahati-adjacent zonal offices cuts logistics friction while standardized KBC-format rounds and structured leadership days keep engagement high.",
      strategy: [
        "Mapped Assam, Meghalaya & NE area/zonal offices to cluster networking touchpoints.",
        "Planned 4-stage bilingual (English & Assamese) quiz targeting 100–120 Guwahati schools.",
        "Scheduled Day 0–2 leadership retreats alongside Max Cement branding & Ambubachi creatives.",
      ],
      learnings:
        "Connecting geographic clustering, run-of-show planning, and localized creatives delivered seamless regional execution.",
    },
  };

  const STAGE_META = {
    "ss-digipro": {
      tone: "art-cream",
      tag: "Social & Content",
      date: "Jan – Jul 2026",
      image: "assets/work-crh.jpg",
      imageAlt: "Central Referral Hospital reels grid",
      org: "S.S. Digipro · Kolkata",
      headline: "CRH Manipal & Sukino content strategy and creative direction",
      artifacts: ["Content Calendars", "Video Briefs", "Monthly KPIs"],
      highlight: "CRH & Sukino",
      subhighlight: "End-to-end calendars, copy & briefs",
    },
    "canva-creatives": {
      tone: "art-orchid",
      tag: "Social & Content",
      date: "Canva Portfolio",
      image: "assets/work-canva-creatives.jpg",
      imageAlt: "Canva Instagram posts, flyers, and posters collage",
      org: "Cadbury, Max Cement, Solis & Zyenika",
      headline: "Instagram posts, flyers & brand posters designed on Canva",
      artifacts: ["Instagram Posts", "Festival Banners", "Founder Spotlight"],
      highlight: "6+ Brand Visuals",
      subhighlight: "Posts, flyers & campaign posters",
    },
    "firki-redesign": {
      tone: "art-sage",
      tag: "Brand & Strategy",
      date: "Aug – Sep 2024",
      image: "assets/work-firki-redesign.jpg",
      imageAlt: "Firki official website redesign ideation slides",
      org: "FIRKI by Sweta Agarwal",
      headline: "E-commerce homepage UX redesign & campaign banner flow",
      artifacts: ["Header UX", "Category Grids", "Campaign Popups"],
      highlight: "Homepage Ideation",
      subhighlight: "Zara-inspired editorial store layout",
    },
    "max-cement": {
      tone: "art-coral",
      tag: "Brand & Strategy",
      date: "May – Sep 2024",
      image: "assets/work-max-events.jpg",
      imageAlt: "Max Cement Assam cluster map, quiz flow, and leadership schedule",
      org: "Max Cement (Green Valley Pvt. Ltd.)",
      headline: "Assam office clusters, school quiz & 3-day leadership events",
      artifacts: ["NE Cluster Map", "100+ School Quiz", "Day 0–2 Schedule"],
      highlight: "Assam Activations",
      subhighlight: "Networking, youth quiz & training",
    },
    "brandcom-pr": {
      tone: "art-orchid",
      tag: "PR & Outreach",
      date: "Mar – Apr 2025",
      image: null,
      imageAlt: "",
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
      image: null,
      imageAlt: "",
      org: "Source Sync Solutions · Bengaluru",
      headline: "DACH manufacturing analysis & campaign alignment",
      artifacts: ["DACH Market Study", "Content Planning", "B2B Coordination"],
      highlight: "DACH Region",
      subhighlight: "India-based manufacturing units analysis",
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
  const stageVisual = document.getElementById("stage-visual");
  const stageImage = document.getElementById("stage-image");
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

    if (stageVisual && stageImage) {
      if (meta.image) {
        stageImage.src = meta.image;
        stageImage.alt = meta.imageAlt || "";
        stageVisual.hidden = false;
      } else {
        stageVisual.hidden = true;
      }
    }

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
    const offsetX = tab.offsetLeft;
    const offsetY = tab.offsetTop;
    filterIndicator.style.width = `${tab.offsetWidth}px`;
    filterIndicator.style.height = `${tab.offsetHeight}px`;
    filterIndicator.style.transform = `translate3d(${offsetX}px, ${offsetY}px, 0)`;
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
    const syncActiveIndicator = () => {
      const active = filterTabs.find((t) => t.classList.contains("is-active")) || initialActiveTab;
      if (active) moveIndicator(active);
    };

    syncActiveIndicator();
    document.fonts?.ready?.then(syncActiveIndicator);
    window.addEventListener("resize", syncActiveIndicator);
    if ("ResizeObserver" in window && filterBar) {
      new ResizeObserver(syncActiveIndicator).observe(filterBar);
    }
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
  const mobileNavDialog = document.getElementById("mobile-nav-dialog");
  const mobileNavOpenBtn = document.getElementById("mobile-nav-open");
  setupDialog(caseDialog);
  setupDialog(resumeDialog);
  setupDialog(mobileNavDialog);

  if (mobileNavDialog && mobileNavOpenBtn) {
    mobileNavOpenBtn.addEventListener("click", () => {
      mobileNavDialog.removeAttribute("data-closing");
      mobileNavDialog.showModal();
      mobileNavOpenBtn.setAttribute("aria-expanded", "true");
    });

    mobileNavDialog.addEventListener("close", () => {
      mobileNavDialog.removeAttribute("data-closing");
      mobileNavOpenBtn.setAttribute("aria-expanded", "false");
    });

    mobileNavDialog.querySelectorAll("[data-mobile-nav-link]").forEach((link) => {
      link.addEventListener("click", () => {
        closeTopLayer(mobileNavDialog);
      });
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 760 && mobileNavDialog.open) {
        mobileNavDialog.removeAttribute("data-closing");
        mobileNavDialog.close();
      }
    });
  }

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

      if (mobileNavDialog?.open) {
        mobileNavDialog.removeAttribute("data-closing");
        mobileNavDialog.close();
      }

      document.getElementById("case-dialog-tag").textContent = data.tag;
      document.getElementById("case-dialog-meta").textContent = data.meta;
      document.getElementById("case-dialog-title").textContent = data.title;
      document.getElementById("case-dialog-lead").textContent = data.lead;
      document.getElementById("case-dialog-problem").textContent = data.problem;
      document.getElementById("case-dialog-insight").textContent = data.insight;
      document.getElementById("case-dialog-learnings").textContent = data.learnings;

      const mediaBox = document.getElementById("case-dialog-media");
      const mediaImg1 = document.getElementById("case-dialog-img");
      const mediaImg2 = document.getElementById("case-dialog-img-2");
      if (mediaBox && mediaImg1 && mediaImg2) {
        const imgs = data.images || [];
        if (imgs.length > 0) {
          mediaImg1.src = imgs[0].src;
          mediaImg1.alt = imgs[0].alt || data.title;
          if (imgs[1]) {
            mediaImg2.src = imgs[1].src;
            mediaImg2.alt = imgs[1].alt || data.title;
            mediaImg2.hidden = false;
          } else {
            mediaImg2.hidden = true;
          }
          mediaBox.classList.toggle("is-dual", Boolean(imgs[1]));
          mediaBox.hidden = false;
        } else {
          mediaBox.hidden = true;
        }
      }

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
      if (mobileNavDialog?.open) {
        mobileNavDialog.removeAttribute("data-closing");
        mobileNavDialog.close();
      }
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
