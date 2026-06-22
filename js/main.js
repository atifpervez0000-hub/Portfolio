/* ============================================
   ATIF PERVEZ — PORTFOLIO  /  main.js
   ============================================ */
(function(){
  "use strict";

  const isTouch = window.matchMedia("(hover: none), (pointer: coarse)").matches;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Year ---------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Loader ---------- */
  const loader = document.getElementById("loader");
  window.addEventListener("load", () => {
    setTimeout(() => loader && loader.classList.add("is-done"), 500);
  });
  // Safety: never trap user behind loader
  setTimeout(() => loader && loader.classList.add("is-done"), 2500);

  /* ---------- Custom cursor ---------- */
  if (!isTouch) {
    const dot = document.querySelector(".cursor-dot");
    const ring = document.querySelector(".cursor-ring");
    let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

    window.addEventListener("mousemove", (e) => {
      mouseX = e.clientX; mouseY = e.clientY;
      dot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%,-50%)`;
    });

    function ringLoop(){
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%,-50%)`;
      requestAnimationFrame(ringLoop);
    }
    ringLoop();

    const hoverTargets = document.querySelectorAll("a, button, .swatch");
    hoverTargets.forEach(el => {
      el.addEventListener("mouseenter", () => ring.classList.add("is-active"));
      el.addEventListener("mouseleave", () => ring.classList.remove("is-active"));
    });
  }

  /* ---------- Nav scroll state ---------- */
  const nav = document.getElementById("nav");
  function onScroll(){
    if (window.scrollY > 30) nav.classList.add("is-scrolled");
    else nav.classList.remove("is-scrolled");
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  const burger = document.getElementById("navBurger");
  const mobileMenu = document.getElementById("mobileMenu");
  if (burger && mobileMenu) {
    burger.addEventListener("click", () => {
      burger.classList.toggle("is-open");
      mobileMenu.classList.toggle("is-open");
    });
    mobileMenu.querySelectorAll("a").forEach(a => {
      a.addEventListener("click", () => {
        burger.classList.remove("is-open");
        mobileMenu.classList.remove("is-open");
      });
    });
  }

  /* ---------- Hero entrance ---------- */
  const heroEls = [
    ".hero-eyebrow",
    ".hero-title .line",
    ".hero-sub",
    ".hero-actions"
  ];
  function runHeroEntrance(){
    document.querySelectorAll(".hero-eyebrow, .hero-sub, .hero-actions").forEach((el, i) => {
      el.style.transition = `opacity .8s var(--ease) ${0.15 + i * 0.12}s, transform .8s var(--ease) ${0.15 + i * 0.12}s`;
      el.style.transform = "translateY(16px)";
      requestAnimationFrame(() => {
        el.style.opacity = 1;
        el.style.transform = "translateY(0)";
      });
    });
    document.querySelectorAll(".hero-title .line").forEach((line, i) => {
      line.style.transform = "translateY(110%)";
      line.style.transition = `transform .9s var(--ease) ${0.05 + i * 0.1}s`;
      requestAnimationFrame(() => { line.style.transform = "translateY(0)"; });
    });
  }
  runHeroEntrance();

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -60px 0px" });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add("is-visible"));
  }

  /* ---------- Parallax hero chips ---------- */
  if (!reduceMotion && !isTouch) {
    const chips = document.querySelectorAll(".hero-chip");
    window.addEventListener("mousemove", (e) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      const dx = (e.clientX - cx) / cx;
      const dy = (e.clientY - cy) / cy;
      chips.forEach(chip => {
        const speed = parseFloat(chip.dataset.speed || 0.4);
        chip.style.transform = `translate(${dx * 16 * speed}px, ${dy * 16 * speed}px)`;
      });
    }, { passive: true });
  }

  /* ---------- Color token readout ---------- */
  const swatches = document.querySelectorAll(".swatch");
  const readout = document.getElementById("colorReadout");
  swatches.forEach(sw => {
    sw.addEventListener("mouseenter", () => {
      if (readout) readout.textContent = `${sw.dataset.name} — ${sw.dataset.hex}`;
    });
    sw.addEventListener("mouseleave", () => {
      if (readout) readout.textContent = "Hover a swatch";
    });
    sw.addEventListener("click", () => {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(sw.dataset.hex).then(() => {
          if (readout) readout.textContent = `Copied ${sw.dataset.hex} ✓`;
        }).catch(() => {});
      }
    });
  });

  /* ---------- Animated stat counters ---------- */
  const statEls = document.querySelectorAll(".stat-num");
  function animateCount(el){
    const target = parseInt(el.dataset.count, 10) || 0;
    const duration = 1200;
    const start = performance.now();
    function tick(now){
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target);
      if (progress < 1) requestAnimationFrame(tick);
      else el.textContent = target;
    }
    requestAnimationFrame(tick);
  }
  if ("IntersectionObserver" in window && statEls.length) {
    const statIO = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          statIO.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    statEls.forEach(el => statIO.observe(el));
  }

  /* ---------- Smooth-scroll for in-page links (fallback for older browsers) ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", (e) => {
      const id = link.getAttribute("href");
      if (id.length > 1) {
        const target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
        }
      }
    });
  });

})();
