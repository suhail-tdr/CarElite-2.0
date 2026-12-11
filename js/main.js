/* CarElite — shared site behavior */
// Inline SVG placeholder -- no external dependency, so this can never
// itself fail to load. Used whenever a real photo fails or times out.
const CARELITE_IMG_FALLBACK = "data:image/svg+xml;utf8," + encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 260">
  <rect width="400" height="260" fill="#211d19"/>
  <g stroke="#c9a24b" stroke-width="2" fill="none" opacity="0.55">
    <path d="M55 172 L98 118 L302 118 L345 172" stroke-linejoin="round"/>
    <rect x="35" y="172" width="330" height="42" rx="10"/>
    <circle cx="112" cy="214" r="19"/>
    <circle cx="288" cy="214" r="19"/>
  </g>
  <text x="200" y="246" font-family="Arial, sans-serif" font-size="11" fill="#9a9186" text-anchor="middle" letter-spacing="2">IMAGE UNAVAILABLE</text>
</svg>`);

document.addEventListener("DOMContentLoaded", () => {

  /* ---------- Subtle showroom depth on precise pointers ---------- */
  try {
    const canTilt = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const respectsMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (canTilt && !respectsMotion) {
      const hero = document.querySelector(".hero");
      const tiltTargets = document.querySelectorAll(".brand-card, .model-card, .featured-car");

      if (hero) {
        hero.addEventListener("pointermove", (event) => {
          const bounds = hero.getBoundingClientRect();
          const x = (event.clientX - bounds.left) / bounds.width - .5;
          const y = (event.clientY - bounds.top) / bounds.height - .5;
          hero.style.setProperty("--hero-x", `${x * -18}px`);
          hero.style.setProperty("--hero-y", `${y * -10}px`);
        });
        hero.addEventListener("pointerleave", () => {
          hero.style.removeProperty("--hero-x");
          hero.style.removeProperty("--hero-y");
        });
      }

      tiltTargets.forEach((card) => {
        card.addEventListener("pointermove", (event) => {
          const bounds = card.getBoundingClientRect();
          const x = (event.clientX - bounds.left) / bounds.width - .5;
          const y = (event.clientY - bounds.top) / bounds.height - .5;
          card.classList.add("ce-tilt");
          card.style.setProperty("--tilt-x", `${y * -5}deg`);
          card.style.setProperty("--tilt-y", `${x * 6}deg`);
        });
        card.addEventListener("pointerleave", () => {
          card.classList.remove("ce-tilt");
          card.style.removeProperty("--tilt-x");
          card.style.removeProperty("--tilt-y");
        });
      });
    }
  } catch (err) {
    console.warn("CarElite: depth effect skipped -", err);
  }

  /* ---------- Reliability: never show a broken-image icon ----------
     Applies to every <img> on every page, including ones injected by
     brand.js / car.js (which run before this, per script order). */
  try {
    document.querySelectorAll("img").forEach(img => {
      img.addEventListener("error", function onImgError() {
        if (this.dataset.ceFallback) return;
        this.dataset.ceFallback = "1";
        this.src = CARELITE_IMG_FALLBACK;
        this.style.objectFit = "contain";
        this.style.background = "#211d19";
        this.style.padding = "1rem";
      }, { once: true });
    });
  } catch (err) {
    console.warn("CarElite: image fallback setup skipped -", err);
  }

  /* ---------- Mobile nav ---------- */
  const nav = document.querySelector("header nav");
  const links = document.querySelector(".nav-links");
  if (nav && links && !document.querySelector(".nav-toggle")) {
    const btn = document.createElement("button");
    btn.className = "nav-toggle";
    btn.setAttribute("aria-label", "Open menu");
    btn.setAttribute("aria-expanded", "false");
    btn.innerHTML = "<span></span><span></span><span></span>";
    nav.appendChild(btn);
    btn.addEventListener("click", () => {
      const isOpen = btn.getAttribute("aria-expanded") !== "true";
      btn.classList.toggle("open", isOpen);
      links.classList.toggle("open", isOpen);
      btn.setAttribute("aria-expanded", String(isOpen));
      btn.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    });
    links.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
      btn.classList.remove("open");
      links.classList.remove("open");
      btn.setAttribute("aria-expanded", "false");
      btn.setAttribute("aria-label", "Open menu");
    }));
    document.addEventListener("click", event => {
      if (btn.getAttribute("aria-expanded") !== "true") return;
      if (nav.contains(event.target)) return;
      btn.classList.remove("open");
      links.classList.remove("open");
      btn.setAttribute("aria-expanded", "false");
      btn.setAttribute("aria-label", "Open menu");
    });
    document.addEventListener("keydown", event => {
      if (event.key !== "Escape" || btn.getAttribute("aria-expanded") !== "true") return;
      btn.classList.remove("open");
      links.classList.remove("open");
      btn.setAttribute("aria-expanded", "false");
      btn.setAttribute("aria-label", "Open menu");
      btn.focus();
    });
  }

  /* ---------- Highlight current nav link ---------- */
  const here = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach(a => {
    const target = a.getAttribute("href").split("#")[0];
    if (target === here) a.style.color = "var(--brass)";
  });

  /* ---------- Scroll progress (rev strip) ---------- */
  const strip = document.createElement("div");
  strip.className = "rev-strip";
  document.body.appendChild(strip);
  const header = document.querySelector("header");
  let lastScrollY = document.documentElement.scrollTop;
  const onScroll = () => {
    const h = document.documentElement;
    const scrollY = h.scrollTop;
    const pct = scrollY / (h.scrollHeight - h.clientHeight) * 100;
    strip.style.width = (isFinite(pct) ? pct : 0) + "%";

    if (header) {
      header.classList.toggle("scrolled", scrollY > 40);
      const direction = scrollY - lastScrollY;
      const menuOpen = links && links.classList.contains("open");
      if (scrollY <= 80 || direction < -4 || menuOpen) {
        header.classList.remove("nav-hidden");
      } else if (scrollY > 120 && direction > 4) {
        header.classList.add("nav-hidden");
      }
    }
    lastScrollY = scrollY;
  };
  document.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Back to top ---------- */
  const top = document.createElement("button");
  top.className = "back-to-top";
  top.setAttribute("aria-label", "Back to top");
  top.innerHTML = "&#8593;";
  document.body.appendChild(top);
  top.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  document.addEventListener("scroll", () => {
    top.classList.toggle("show", window.scrollY > 500);
  }, { passive: true });

  /* ---------- Auto-tag existing markup for reveal (no HTML edits needed) ----------
     Safety-first: content is visible by default (see tokens.css). We only ever
     hide something by adding "armed" immediately before we also start observing
     it, and everything is wrapped so a single failure can't leave content stuck
     invisible -- worst case, the page just skips the animation. */
  try {
    const staggerParents = document.querySelectorAll(".brand-grid, .featured-grid, .models-grid, .footer-content, .key-features, .spec-grid, .thumbnail-grid");
    const singleReveal = document.querySelectorAll(
      ".hero-content, .brand-header, .car-details > h1, .car-details > .subtitle, .specifications, .features-section, .register__form, .login__form, .brands h2, .featured h2, main .car-showcase"
    );
    const gauges = document.querySelectorAll(".gauge");

    if (typeof IntersectionObserver === "undefined") {
      throw new Error("no IntersectionObserver support");
    }

    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -60px 0px" });

    staggerParents.forEach(el => { el.classList.add("reveal-stagger", "armed"); io.observe(el); });
    singleReveal.forEach(el => { el.classList.add("reveal", "armed"); io.observe(el); });
    gauges.forEach(el => io.observe(el));

    // Safety net: if anything armed never gets observed as in-view within 3s
    // (observer misfire, tab backgrounded at load, etc.), force it visible.
    setTimeout(() => {
      document.querySelectorAll(".armed:not(.in-view)").forEach(el => el.classList.add("in-view"));
    }, 3000);
  } catch (err) {
    // Animation is an enhancement only -- on any failure, do nothing further.
    // Content was never hidden in the first place, so there's nothing to fix.
    console.warn("CarElite: scroll animation disabled -", err);
  }

  /* ---------- Demo auth handling (no backend attached) ---------- */
  const toast = document.createElement("div");
  toast.className = "ce-toast";
  document.body.appendChild(toast);
  let toastTimer = 0;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }
  window.careliteToast = showToast;

  const loginForm = document.querySelector(".login__form");
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      showToast("Demo only — no account system is connected yet.");
    });
  }
  const registerForm = document.querySelector(".register__form");
  if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      showToast("Demo only — registration isn't connected to a database yet.");
    });
  }
  const contactForm = document.querySelector(".contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      showToast("Thanks — your enquiry is ready for the CarElite team.");
      contactForm.reset();
    });
  }

  /* ---------- Password visibility toggle (login) ---------- */
  const eye = document.querySelector(".login__eye");
  if (eye) {
    eye.style.cursor = "pointer";
    eye.addEventListener("click", () => {
      const input = document.getElementById("password");
      if (!input) return;
      const isPass = input.type === "password";
      input.type = isPass ? "text" : "password";
      eye.className = isPass
        ? eye.className.replace("ri-eye-off-line", "ri-eye-line")
        : eye.className.replace("ri-eye-line", "ri-eye-off-line");
    });
  }

  /* ---------- Footer year ---------- */
  document.querySelectorAll(".footer-bottom p").forEach(p => {
    p.innerHTML = p.innerHTML.replace(/2024/, new Date().getFullYear());
  });

  /* ---------- Luxury refinement: ornamental dividers & eyebrows ----------
     Pure enhancement -- wrapped in try/catch so a failure here never
     affects anything else on the page. */
  try {
    // Divider under every brand-listing page header, matching the homepage treatment.
    document.querySelectorAll(".brand-header").forEach(header => {
      if (header.querySelector(".ornament")) return;
      const div = document.createElement("div");
      div.className = "ornament";
      div.innerHTML = "<span></span>";
      header.appendChild(div);
    });

    // A quiet "private access" eyebrow above the auth forms.
    const loginTitle = document.querySelector(".login__title");
    if (loginTitle && !document.querySelector(".login .eyebrow")) {
      const eb = document.createElement("div");
      eb.className = "eyebrow";
      eb.style.marginBottom = "1rem";
      eb.textContent = "Members Access";
      loginTitle.parentNode.insertBefore(eb, loginTitle);
    }
    const registerTitle = document.querySelector(".register__title");
    if (registerTitle && !document.querySelector(".register .eyebrow")) {
      const eb = document.createElement("div");
      eb.className = "eyebrow";
      eb.style.marginBottom = "1rem";
      eb.textContent = "Join The Collection";
      registerTitle.parentNode.insertBefore(eb, registerTitle);
    }
  } catch (err) {
    console.warn("CarElite: ornamental details skipped -", err);
  }
});
