import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flip } from "gsap/Flip";
import { SplitText } from "gsap/SplitText";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import Lenis from "lenis";
import confetti from "canvas-confetti";
import { getLang, t } from "./i18n.js";

gsap.registerPlugin(ScrollTrigger, Flip, SplitText, ScrollToPlugin);

export function initMotionSystem() {
  initThemeToggle();
  initHeaderScrollState();
  initResponsiveNav();
  initLightbox();
  initProjectFlipFilter();
  initInteractiveMargins();
  initPortraitSwitcher();
  initEthicsLab();
  initPromptCompareTabs();
  initScrollProgressFallback();

  const mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)", () => {
    const lenis = new Lenis({
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Smooth anchor navigation via ScrollToPlugin
    for (const link of document.querySelectorAll('a[href^="#"]')) {
      link.addEventListener("click", (e) => {
        const id = link.getAttribute("href");
        if (!id || id === "#") return;
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        gsap.to(window, { duration: 0.82, scrollTo: { y: target, offsetY: 76 }, ease: "power3.inOut" });
      });
    }

    // Crisp SplitText masked reveal (Ruri editorial feel — zero gimmicky bounce)
    for (const heading of document.querySelectorAll("[data-split]")) {
      const split = new SplitText(heading, { type: "lines", mask: "lines" });
      gsap.from(split.lines, {
        yPercent: 108,
        duration: 0.85,
        stagger: 0.08,
        ease: "power4.out",
        clearProps: "transform",
      });
    }

    const heroItems = document.querySelectorAll(".hero-anim");
    if (heroItems.length) {
      gsap.from(heroItems, {
        y: 16,
        opacity: 0,
        duration: 0.72,
        stagger: 0.07,
        delay: 0.12,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    }

    // Full Hero Art Experience + Left Column Sketchbook FX + About Portrait Viewfinder FX
    initHeroArtExperience();
    initHeroLeftFX();
    initAboutPortraitFX();

    // Subtle parallax on Ruri hero artwork wrapper
    const heroLayer = document.querySelector(".hero-art-layer");
    if (heroLayer) {
      gsap.to(heroLayer, {
        yPercent: 7,
        ease: "none",
        scrollTrigger: {
          trigger: ".ruri-hero-frame",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }

    // Batched reveal animations
    const revealEls = document.querySelectorAll("[data-reveal]");
    if (revealEls.length) {
      gsap.set(revealEls, { opacity: 0, y: 22 });
      ScrollTrigger.batch(revealEls, {
        start: "top 92%",
        once: true,
        onEnter: (batch) => {
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: 0.68,
            stagger: 0.07,
            ease: "power3.out",
            clearProps: "transform,opacity",
          });
        },
      });
    }

    // Active TOC highlight on exercise pages
    for (const link of document.querySelectorAll(".rail-toc a[href^='#']")) {
      const sec = document.querySelector(link.getAttribute("href"));
      if (!sec) continue;
      ScrollTrigger.create({
        trigger: sec,
        start: "top 38%",
        end: "bottom 38%",
        onToggle: (self) => link.classList.toggle("is-active", self.isActive),
      });
    }

    initHoverPreviewIndex();
    window.addEventListener("load", () => ScrollTrigger.refresh());

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  });
}

/* ================= ABOUT PORTRAIT VIEWFINDER FX (MATCHING HERO STYLE) ================= */
function initAboutPortraitFX() {
  const stage = document.getElementById("about-visual");
  const artImg = stage?.querySelector(".about-art-img");
  if (!stage || !artImg || !window.matchMedia("(hover: hover)").matches) return;

  const xTo = gsap.quickTo(artImg, "x", { duration: 0.42, ease: "power3.out" });
  const yTo = gsap.quickTo(artImg, "y", { duration: 0.42, ease: "power3.out" });
  const rotYTo = gsap.quickTo(artImg, "rotationY", { duration: 0.45, ease: "power3.out" });
  const rotXTo = gsap.quickTo(artImg, "rotationX", { duration: 0.45, ease: "power3.out" });
  const scaleTo = gsap.quickTo(artImg, "scale", { duration: 0.4, ease: "power3.out" });

  stage.addEventListener("pointerenter", () => {
    stage.classList.add("is-focused");
    scaleTo(1.035);
  });

  stage.addEventListener(
    "pointermove",
    (e) => {
      const rect = stage.getBoundingClientRect();
      const relX = e.clientX - rect.left;
      const relY = e.clientY - rect.top;
      const nx = (relX / rect.width - 0.5) * 2;
      const ny = (relY / rect.height - 0.5) * 2;

      stage.style.setProperty("--mx", `${(relX / rect.width) * 100}%`);
      stage.style.setProperty("--my", `${(relY / rect.height) * 100}%`);
      xTo(nx * 12);
      yTo(ny * 9);
      rotYTo(nx * 4);
      rotXTo(-ny * 3);
    },
    { passive: true }
  );

  stage.addEventListener("pointerleave", () => {
    stage.classList.remove("is-focused");
    xTo(0);
    yTo(0);
    rotYTo(0);
    rotXTo(0);
    scaleTo(1);
  });
}

/* ================= HERO LEFT COLUMN INTERACTIVE SKETCHBOOK FX ================= */
function initHeroLeftFX() {
  const left = document.querySelector(".ruri-hero-left");
  if (!left || !window.matchMedia("(hover: hover)").matches) return;

  const dot = left.querySelector(".ruri-hero-title .accent-text");
  const dotX = dot ? gsap.quickTo(dot, "x", { duration: 0.38, ease: "power3.out" }) : null;
  const dotY = dot ? gsap.quickTo(dot, "y", { duration: 0.38, ease: "power3.out" }) : null;

  left.addEventListener("pointerenter", () => {
    left.classList.add("is-hovered");
  });

  left.addEventListener(
    "pointermove",
    (e) => {
      const rect = left.getBoundingClientRect();
      const rx = e.clientX - rect.left;
      const ry = e.clientY - rect.top;
      left.style.setProperty("--lx", `${rx}px`);
      left.style.setProperty("--ly", `${ry}px`);

      if (dotX && dotY) {
        const nx = (rx / rect.width - 0.5) * 2;
        const ny = (ry / rect.height - 0.5) * 2;
        dotX(nx * 6);
        dotY(ny * 5);
      }
    },
    { passive: true }
  );

  left.addEventListener("pointerleave", () => {
    left.classList.remove("is-hovered");
    if (dotX && dotY) {
      dotX(0);
      dotY(0);
    }
  });
}

/* ================= FULL HERO ART EXPERIENCE (REVEAL + 2.5D PARALLAX + 30S SLIDE + AUTOFOCUS HUD) ================= */
function initHeroArtExperience() {
  const stage = document.getElementById("hero-visual");
  const artLayer = stage?.querySelector(".hero-art-layer");
  const tiltBox = stage?.querySelector(".hero-art-tilt") || stage?.querySelector(".ruri-hero-art");
  const slides = Array.from(stage?.querySelectorAll(".ruri-hero-art") || []);
  const heroLeft = document.querySelector(".ruri-hero-left");
  const statusText = document.getElementById("hud-status-text");
  const coordsEl = document.getElementById("hud-coords");
  if (!stage || !artLayer || !tiltBox) return;

  // 1. Two-layer staggered entrance curtain reveal
  gsap.fromTo(
    stage,
    { clipPath: "inset(100% 0% 0% 0%)" },
    {
      clipPath: "inset(0% 0% 0% 0%)",
      duration: 0.95,
      ease: "power4.out",
      clearProps: "clipPath",
    }
  );

  gsap.from(artLayer, {
    y: 48,
    scale: 1.09,
    opacity: 0,
    duration: 1.05,
    delay: 0.16,
    ease: "power3.out",
    clearProps: "transform,opacity",
  });

  // 2. Auto-slide between 2 Hero WebP artworks every 30s when NOT hovering .ruri-hero-left
  if (slides.length > 1) {
    const SLIDE_INTERVAL_MS = 30000;
    const scanlineEl = document.getElementById("hud-scanline");

    let activeIdx = Math.max(0, slides.findIndex((s) => s.classList.contains("is-active")));
    let isLeftHovered = false;
    let timerId = null;

    const triggerShutterFX = () => {
      if (scanlineEl) {
        scanlineEl.classList.remove("is-sweeping");
        void scanlineEl.offsetWidth;
        scanlineEl.classList.add("is-sweeping");
      }
      window.dispatchEvent(new CustomEvent("hero-slide-change", { detail: { index: activeIdx } }));
    };

    const clearSlideTimer = () => {
      if (timerId !== null) {
        window.clearTimeout(timerId);
        timerId = null;
      }
    };

    const goToNextSlide = () => {
      const prevEl = slides[activeIdx];
      activeIdx = (activeIdx + 1) % slides.length;
      const nextEl = slides[activeIdx];

      prevEl.classList.remove("is-active");
      prevEl.classList.add("is-leaving");
      nextEl.classList.remove("is-leaving");
      void nextEl.offsetWidth;
      nextEl.classList.add("is-active");

      triggerShutterFX();
      window.setTimeout(() => prevEl.classList.remove("is-leaving"), 850);
    };

    const scheduleNext = () => {
      clearSlideTimer();
      if (isLeftHovered || document.hidden) return;
      timerId = window.setTimeout(() => {
        if (!isLeftHovered && !document.hidden) {
          goToNextSlide();
        }
        scheduleNext();
      }, SLIDE_INTERVAL_MS);
    };

    if (heroLeft) {
      heroLeft.addEventListener("pointerenter", () => {
        isLeftHovered = true;
        clearSlideTimer();
      });
      heroLeft.addEventListener("pointerleave", () => {
        isLeftHovered = false;
        scheduleNext();
      });
    }

    stage.addEventListener("click", () => {
      goToNextSlide();
      scheduleNext();
    });

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) clearSlideTimer();
      else scheduleNext();
    });

    scheduleNext();
  }

  // 3. Smooth 2.5D pointer pop-out + live autofocus viewfinder HUD
  if (!window.matchMedia("(hover: hover)").matches) return;

  const xTo = gsap.quickTo(tiltBox, "x", { duration: 0.42, ease: "power3.out" });
  const yTo = gsap.quickTo(tiltBox, "y", { duration: 0.42, ease: "power3.out" });
  const rotYTo = gsap.quickTo(tiltBox, "rotationY", { duration: 0.45, ease: "power3.out" });
  const rotXTo = gsap.quickTo(tiltBox, "rotationX", { duration: 0.45, ease: "power3.out" });
  const scaleTo = gsap.quickTo(tiltBox, "scale", { duration: 0.4, ease: "power3.out" });

  stage.addEventListener("pointerenter", () => {
    stage.classList.add("is-focused");
    scaleTo(1.035);
    if (statusText) statusText.textContent = t("hero.hudLocked");
  });

  stage.addEventListener(
    "pointermove",
    (e) => {
      const rect = stage.getBoundingClientRect();
      const relX = e.clientX - rect.left;
      const relY = e.clientY - rect.top;
      const nx = (relX / rect.width - 0.5) * 2;
      const ny = (relY / rect.height - 0.5) * 2;

      stage.style.setProperty("--mx", `${(relX / rect.width) * 100}%`);
      stage.style.setProperty("--my", `${(relY / rect.height) * 100}%`);

      xTo(nx * 14);
      yTo(ny * 10);
      rotYTo(nx * 4.5);
      rotXTo(-ny * 3.5);

      if (coordsEl) {
        const px = String(Math.max(0, Math.round(relX))).padStart(3, "0");
        const py = String(Math.max(0, Math.round(relY))).padStart(3, "0");
        coordsEl.textContent = `X:${px} · Y:${py}`;
      }
    },
    { passive: true }
  );

  stage.addEventListener("pointerleave", () => {
    stage.classList.remove("is-focused");
    xTo(0);
    yTo(0);
    rotYTo(0);
    rotXTo(0);
    scaleTo(1);
    if (statusText) statusText.textContent = t("hero.hudIdle");
    if (coordsEl) coordsEl.textContent = t("hero.hudHover");
  });

  const syncHeroHudLang = () => {
    if (!stage.classList.contains("is-focused")) {
      if (statusText) statusText.textContent = t("hero.hudIdle");
      if (coordsEl) coordsEl.textContent = t("hero.hudHover");
    } else if (statusText) {
      statusText.textContent = t("hero.hudLocked");
    }
  };
  syncHeroHudLang();
  window.addEventListener("portfolio-lang-change", syncHeroHudLang);
}

/* ================= HEADER SCROLL TINT (TRANSPARENT ON TOP -> COLORED ON SCROLL) ================= */
function initHeaderScrollState() {
  const header = document.querySelector(".site-header");
  if (!header) return;
  const update = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  };
  update();
  window.addEventListener("scroll", update, { passive: true });
}

/* ================= LIGHT (DEFAULT RURI PAPER) <-> DARK (PETROL OBSIDIAN) TOGGLE ================= */
function initThemeToggle() {
  const input = document.getElementById("theme-toggle");
  const root = document.documentElement;
  if (!input) return;

  const isDark = () => root.dataset.theme === "dark";
  const sync = () => {
    const dark = isDark();
    // Madflows switch: unchecked = Moon (Dark), checked = Sun (Light)
    input.checked = !dark;
    const label = input.closest("label");
    if (label) {
      label.setAttribute("title", dark ? t("theme.toLight") : t("theme.toDark"));
    }
  };

  sync();

  input.addEventListener("change", () => {
    const next = input.checked ? "light" : "dark";
    if (next === "dark") {
      root.dataset.theme = "dark";
      try { localStorage.setItem("ruri-theme", "dark"); } catch {}
    } else {
      delete root.dataset.theme;
      try { localStorage.removeItem("ruri-theme"); } catch {}
    }
    sync();
  });
}

/* ================= IN THE MARGINS — MINIMAL RURI GRAPHIC STUDIES ================= */
function initInteractiveMargins() {
  // 01: Kinetic Composition Plate (3 crisp layout states)
  const compCard = document.getElementById("margin-forms-card");
  if (compCard) {
    const idxEl = document.getElementById("comp-index");
    const labelEl = document.getElementById("comp-label");
    let cur = 0;

    const renderComp = () => {
      const labels = t("margins.compLabels", getLang());
      compCard.setAttribute("data-comp-state", String(cur));
      if (idxEl) idxEl.textContent = `0${cur + 1}`;
      if (labelEl && labels?.[cur]) labelEl.textContent = labels[cur];
    };

    const nextComp = () => {
      cur = (cur + 1) % 3;
      renderComp();
    };

    renderComp();
    compCard.addEventListener("click", nextComp);
    compCard.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        nextComp();
      }
    });
    window.addEventListener("portfolio-lang-change", renderComp);
  }

  // 02: Pure Ruri Type Specimen (cycles Aa. -> 06. -> AI.)
  const typeBox = document.getElementById("margin-type-card");
  if (typeBox) {
    const glyph = document.getElementById("type-glyph");
    const meta = document.getElementById("type-meta");
    let cur = 0;

    const renderType = (animate = false) => {
      const states = t("margins.typeStates", getLang());
      const st = states?.[cur] || states?.[0];
      if (!st) return;
      if (glyph) glyph.textContent = st.glyph;
      if (meta) meta.textContent = st.meta;
      if (animate && glyph && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.fromTo(
          glyph,
          { opacity: 0.25, y: 10 },
          { opacity: 1, y: 0, duration: 0.28, ease: "power2.out", clearProps: "transform,opacity" }
        );
      }
    };

    const nextType = () => {
      cur = (cur + 1) % 3;
      renderType(true);
    };

    renderType(false);
    typeBox.addEventListener("click", nextType);
    typeBox.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        nextType();
      }
    });
    window.addEventListener("portfolio-lang-change", () => renderType(false));
  }

  // Subtle fade refresh on headings when language changes at runtime
  window.addEventListener("portfolio-lang-change", (e) => {
    if (!e.detail?.animate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const targets = document.querySelectorAll("main h1, main h2");
    if (targets.length) {
      gsap.fromTo(
        targets,
        { opacity: 0.35, y: 5 },
        { opacity: 1, y: 0, duration: 0.28, ease: "power2.out", clearProps: "transform,opacity" }
      );
    }
  });
}

/* ================= ABOUT PORTRAIT SWITCHER (MANGA INK <-> 3D PERSONA) ================= */
function initPortraitSwitcher() {
  const img = document.getElementById("about-portrait-img");
  const trigger = document.getElementById("about-portrait-trigger");
  const btns = document.querySelectorAll("[data-portrait-src]");
  if (!img || !btns.length) return;

  for (const btn of btns) {
    btn.addEventListener("click", () => {
      const src = btn.getAttribute("data-portrait-src");
      const cap = btn.getAttribute("data-portrait-caption") || "";
      if (!src) return;
      img.src = src;
      if (trigger) {
        trigger.setAttribute("data-lightbox-src", src);
        trigger.setAttribute("data-lightbox-caption", cap);
      }
      for (const b of btns) b.setAttribute("aria-pressed", String(b === btn));
    });
  }
}

/* ================= CONCLUSION FLOATING HOVER PREVIEW (GSAP quickTo) ================= */
function initHoverPreviewIndex() {
  const preview = document.getElementById("hover-preview");
  const previewImg = document.getElementById("hover-preview-img");
  const rows = document.querySelectorAll("[data-preview-img]");
  if (!preview || !previewImg || !rows.length || !window.matchMedia("(hover: hover)").matches) return;

  const xTo = gsap.quickTo(preview, "x", { duration: 0.35, ease: "power3.out" });
  const yTo = gsap.quickTo(preview, "y", { duration: 0.35, ease: "power3.out" });

  for (const row of rows) {
    row.addEventListener("pointerenter", () => {
      previewImg.src = row.getAttribute("data-preview-img") || "";
      preview.classList.add("is-open");
    });
    row.addEventListener("pointermove", (e) => {
      xTo(e.clientX + 24);
      yTo(e.clientY - 72);
    });
    row.addEventListener("pointerleave", () => {
      preview.classList.remove("is-open");
    });
  }
}

/* ================= GSAP FLIP PROJECTS FILTER ================= */
function initProjectFlipFilter() {
  const buttons = document.querySelectorAll("[data-filter]");
  const cards = Array.from(document.querySelectorAll("[data-category]"));
  if (!buttons.length || !cards.length) return;

  for (const btn of buttons) {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-filter");
      for (const b of buttons) b.setAttribute("aria-pressed", String(b === btn));

      const state = Flip.getState(cards);
      for (const card of cards) {
        const match = target === "all" || card.getAttribute("data-category") === target;
        card.hidden = !match;
      }

      Flip.from(state, {
        duration: 0.48,
        ease: "power3.inOut",
        scale: true,
        stagger: 0.03,
        onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.96 }, { opacity: 1, scale: 1, duration: 0.36 }),
      });
    });
  }
}

/* ================= BAI 3 INTERACTIVE PROMPT COMPARE TABS ================= */
function initPromptCompareTabs() {
  const tabs = document.querySelectorAll("[data-prompt-tab]");
  const panels = document.querySelectorAll("[data-prompt-panel]");
  if (!tabs.length || !panels.length) return;

  for (const tab of tabs) {
    tab.addEventListener("click", () => {
      const target = tab.getAttribute("data-prompt-tab");
      const showAll = target === "both" || target === "all";
      for (const t of tabs) t.setAttribute("aria-pressed", String(t === tab));
      const shown = [];
      for (const p of panels) {
        const match = showAll || p.getAttribute("data-prompt-panel") === target;
        p.hidden = !match;
        if (match) shown.push(p);
      }
      if (shown.length && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.fromTo(
          shown,
          { opacity: 0.25, y: 10 },
          { opacity: 1, y: 0, duration: 0.32, stagger: 0.05, ease: "power2.out", clearProps: "transform,opacity" }
        );
      }
    });
  }
}

/* ================= SCROLL PROGRESS FALLBACK ================= */
function initScrollProgressFallback() {
  const bar = document.getElementById("scroll-progress");
  if (!bar || CSS.supports("animation-timeline", "scroll()")) return;
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    bar.style.transform = `scaleX(${ratio})`;
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

/* ================= RESPONSIVE NAVBAR + CENTERED POPOVER ================= */
function initResponsiveNav() {
  const header = document.querySelector(".site-header");
  const inner = header?.querySelector(".header-inner");
  const menu = document.getElementById("site-menu");
  const dropdown = header?.querySelector(".nav-dropdown");
  const trigger = dropdown?.querySelector(".dropdown-trigger");
  const submenu = document.getElementById("projects-submenu");
  if (!header || !inner || !menu || !trigger || !submenu) return;

  let lastCollapsedWidth = 0;

  const updateLayout = (forceMeasure = false) => {
    const wasWide = header.classList.contains("is-wide");
    const currentWidth = header.getBoundingClientRect().width;
    if (!forceMeasure && !wasWide && currentWidth <= lastCollapsedWidth) return;

    const wasMenuOpen = menu.matches(":popover-open");
    header.classList.add("is-measuring");
    header.classList.add("is-wide");
    menu.removeAttribute("popover");
    submenu.setAttribute("popover", "auto");
    submenu.hidden = false;

    const wide = inner.scrollWidth <= inner.clientWidth + 2 && currentWidth >= 700;

    if (wide) {
      submenu.setAttribute("popover", "auto");
      submenu.hidden = false;
      trigger.setAttribute("aria-expanded", submenu.matches(":popover-open") ? "true" : "false");
    } else {
      header.classList.remove("is-wide");
      menu.setAttribute("popover", "auto");
      submenu.removeAttribute("popover");
      const hasCurrentChild = Boolean(submenu.querySelector('[aria-current="page"]'));
      submenu.hidden = !hasCurrentChild;
      trigger.setAttribute("aria-expanded", hasCurrentChild ? "true" : "false");
      lastCollapsedWidth = currentWidth;
      if (wasMenuOpen && !menu.matches(":popover-open")) {
        try { menu.showPopover(); } catch {}
      }
    }

    requestAnimationFrame(() => header.classList.remove("is-measuring"));
  };

  updateLayout(true);
  const ro = new ResizeObserver(() => updateLayout(false));
  ro.observe(header);
  ro.observe(menu);

  let isHoverPreview = false;
  trigger.addEventListener("click", (e) => {
    if (!header.classList.contains("is-wide")) {
      const nextHidden = !submenu.hidden;
      submenu.hidden = nextHidden;
      trigger.setAttribute("aria-expanded", String(!nextHidden));
      return;
    }
    if (isHoverPreview) {
      isHoverPreview = false;
      e.preventDefault();
    }
  });

  const positionSubmenu = () => {
    if (!header.classList.contains("is-wide") || !submenu.matches(":popover-open")) return;
    const tr = trigger.getBoundingClientRect();
    const sw = submenu.offsetWidth || 328;
    const sh = submenu.offsetHeight || 320;
    let top = tr.bottom + 12;
    if (top + sh > window.innerHeight - 12) {
      top = Math.max(12, tr.top - sh - 12);
    }
    const centerLeft = tr.left + tr.width / 2 - sw / 2;
    const left = Math.min(Math.max(12, centerLeft), window.innerWidth - sw - 12);
    submenu.style.top = `${Math.round(top)}px`;
    submenu.style.left = `${Math.round(left)}px`;
  };

  submenu.addEventListener("toggle", (e) => {
    if (!header.classList.contains("is-wide")) return;
    const isOpen = e.newState === "open";
    trigger.setAttribute("aria-expanded", String(isOpen));
    if (!isOpen) isHoverPreview = false;
    if (isOpen) positionSubmenu();
  });

  window.addEventListener("resize", positionSubmenu, { passive: true });

  dropdown.addEventListener("pointerenter", (e) => {
    if (!header.classList.contains("is-wide")) return;
    if (!window.matchMedia("(hover: hover)").matches || e.pointerType === "touch") return;
    if (!submenu.matches(":popover-open")) {
      isHoverPreview = true;
      try { submenu.showPopover({ source: trigger }); } catch {}
    }
  });

  dropdown.addEventListener("pointerleave", () => {
    if (!header.classList.contains("is-wide") || !isHoverPreview) return;
    isHoverPreview = false;
    try { submenu.hidePopover(); } catch {}
  });

  dropdown.addEventListener("focusout", (e) => {
    if (!header.classList.contains("is-wide")) return;
    if (e.relatedTarget && !dropdown.contains(e.relatedTarget) && submenu.matches(":popover-open")) {
      try { submenu.hidePopover(); } catch {}
    }
  });
}

/* ================= NATIVE MODAL LIGHTBOX ================= */
function initLightbox() {
  const dialog = document.getElementById("lightbox");
  if (!dialog) return;
  const imgEl = document.getElementById("lightbox-img");
  const capEl = document.getElementById("lightbox-caption");

  for (const btn of document.querySelectorAll("[data-lightbox-src]")) {
    btn.addEventListener("click", () => {
      imgEl.src = btn.getAttribute("data-lightbox-src") || "";
      imgEl.alt = btn.getAttribute("data-lightbox-alt") || "";
      capEl.textContent = btn.getAttribute("data-lightbox-caption") || "";
      dialog.showModal();
    });
  }

  if (!("closedBy" in HTMLDialogElement.prototype)) {
    const outside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    dialog.addEventListener("pointerdown", (e) => { pressedOutside = outside(e); });
    dialog.addEventListener("pointerup", (e) => { if (pressedOutside && outside(e)) dialog.close(); });
  }
}

/* ================= BAI 6 INTERACTIVE ETHICS LAB + CONFETTI ================= */
function initEthicsLab() {
  const lab = document.getElementById("ethics-lab");
  if (!lab) return;

  const scoreEl = document.getElementById("ethics-score");
  const progressFill = document.getElementById("ethics-progress-fill");
  const resetBtn = document.getElementById("ethics-reset");
  const items = lab.querySelectorAll(".scenario-item");
  let answered = 0;
  let correct = 0;

  const updateUI = () => {
    if (scoreEl) scoreEl.textContent = `Điểm: ${correct} / ${items.length}`;
    if (progressFill) progressFill.style.width = `${(answered / items.length) * 100}%`;

    if (answered === items.length && correct === items.length && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      confetti({
        particleCount: 90,
        spread: 70,
        origin: { y: 0.7 },
        colors: ["#E85D75", "#001E25", "#F5F0E9"],
      });
    }
  };

  for (const item of items) {
    const expected = item.getAttribute("data-answer");
    const reason = item.getAttribute("data-reason") || "";
    const feedback = item.querySelector(".scenario-feedback");
    const btns = item.querySelectorAll(".choice-btn");

    for (const btn of btns) {
      btn.addEventListener("click", () => {
        if (item.dataset.done === "true") return;
        item.dataset.done = "true";
        answered += 1;

        const chosen = btn.getAttribute("data-choice");
        const isRight = chosen === expected;
        if (isRight) correct += 1;

        btn.classList.add(isRight ? "is-correct" : "is-wrong");
        for (const b of btns) b.disabled = true;

        if (feedback) {
          feedback.hidden = false;
          feedback.textContent = `${isRight ? "Chính xác." : "Chưa đúng."} ${reason}`;
        }
        updateUI();
      });
    }
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      answered = 0;
      correct = 0;
      for (const item of items) {
        delete item.dataset.done;
        const feedback = item.querySelector(".scenario-feedback");
        if (feedback) {
          feedback.hidden = true;
          feedback.textContent = "";
        }
        for (const b of item.querySelectorAll(".choice-btn")) {
          b.disabled = false;
          b.classList.remove("is-correct", "is-wrong");
        }
      }
      updateUI();
    });
  }
}
