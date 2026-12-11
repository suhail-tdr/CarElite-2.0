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

  /* ---------- Toast + Auth session + Enquiry feedback ---------- */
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

  const USER_KEY = "carelite-user";
  const ACCOUNTS_KEY = "carelite-accounts";
  const readJson = (store, key, fallback) => {
    try {
      const parsed = JSON.parse(store.getItem(key) || "null");
      return parsed !== null ? parsed : fallback;
    } catch {
      return fallback;
    }
  };
  const getActiveUser = () => readJson(localStorage, USER_KEY, null) || readJson(sessionStorage, USER_KEY, null);
  const saveActiveUser = (user, remember = true) => {
    localStorage.removeItem(USER_KEY);
    sessionStorage.removeItem(USER_KEY);
    (remember ? localStorage : sessionStorage).setItem(USER_KEY, JSON.stringify(user));
  };
  const clearActiveUser = () => {
    localStorage.removeItem(USER_KEY);
    sessionStorage.removeItem(USER_KEY);
  };
  const setFormStatus = (form, message, isError = true) => {
    let statusEl = form.querySelector(".auth-status");
    if (!statusEl) {
      statusEl = document.createElement("p");
      statusEl.className = "auth-status";
      statusEl.setAttribute("role", "status");
      statusEl.setAttribute("aria-live", "polite");
      const submitBtn = form.querySelector('button[type="submit"]');
      form.insertBefore(statusEl, submitBtn || null);
    }
    statusEl.textContent = message;
    statusEl.classList.toggle("is-error", isError);
    statusEl.classList.toggle("is-success", !isError);
  };

  const renderMemberNav = () => {
    const navLinksEl = document.querySelector(".nav-links");
    if (!navLinksEl) return;
    const user = getActiveUser();
    const existingMember = navLinksEl.querySelector(".ce-member-nav");
    const loginAnchor = navLinksEl.querySelector('a[href="login.html"]');
    const loginLi = loginAnchor ? loginAnchor.closest("li") : null;

    if (user && user.username) {
      if (loginLi) loginLi.hidden = true;
      let memberLi = existingMember;
      if (!memberLi) {
        memberLi = document.createElement("li");
        memberLi.className = "ce-member-nav";
        memberLi.innerHTML = `
          <span class="ce-member-badge" title="Signed in member"></span>
          <button type="button" class="ce-member-logout">Sign out</button>
        `;
        if (loginLi && loginLi.nextSibling) navLinksEl.insertBefore(memberLi, loginLi.nextSibling);
        else navLinksEl.appendChild(memberLi);
        memberLi.querySelector(".ce-member-logout").addEventListener("click", () => {
          clearActiveUser();
          renderMemberNav();
          showToast("Signed out of CarElite.");
        });
      }
      memberLi.querySelector(".ce-member-badge").textContent = user.username;
    } else {
      if (existingMember) existingMember.remove();
      if (loginLi) loginLi.hidden = false;
    }
  };
  renderMemberNav();

  const loginForm = document.querySelector(".login__form");
  if (loginForm) {
    const forgotLink = loginForm.querySelector(".login__forgot[href='#']");
    if (forgotLink) {
      forgotLink.addEventListener("click", (e) => {
        e.preventDefault();
        setFormStatus(loginForm, "Enter any registered username (or create an account via Register) to sign in locally.", false);
      });
    }
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const username = (loginForm.querySelector("#username")?.value || "").trim();
      const password = loginForm.querySelector("#password")?.value || "";
      const remember = Boolean(loginForm.querySelector("#remember")?.checked);
      if (username.length < 2) {
        setFormStatus(loginForm, "Please enter a username of at least 2 characters.");
        return;
      }
      if (password.length < 4) {
        setFormStatus(loginForm, "Password must be at least 4 characters.");
        return;
      }
      const accounts = readJson(localStorage, ACCOUNTS_KEY, []);
      const match = Array.isArray(accounts)
        ? accounts.find((acc) => acc.username.toLowerCase() === username.toLowerCase())
        : null;
      if (match && match.password && match.password !== password) {
        setFormStatus(loginForm, "Incorrect password for this account.");
        return;
      }
      const sessionUser = {
        username: match ? match.username : username,
        email: match ? match.email : "",
        signedInAt: new Date().toISOString()
      };
      saveActiveUser(sessionUser, remember);
      setFormStatus(loginForm, `Welcome back, ${sessionUser.username}. Redirecting to showroom...`, false);
      showToast(`Signed in as ${sessionUser.username}`);
      setTimeout(() => { window.location.href = "index.html"; }, 650);
    });
  }

  const registerForm = document.querySelector(".register__form");
  if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const username = (registerForm.querySelector("#username")?.value || "").trim();
      const email = (registerForm.querySelector("#email")?.value || "").trim();
      const password = registerForm.querySelector("#password")?.value || "";
      if (username.length < 2) {
        setFormStatus(registerForm, "Username must be at least 2 characters.");
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setFormStatus(registerForm, "Please enter a valid email address.");
        return;
      }
      if (password.length < 6) {
        setFormStatus(registerForm, "Choose a password with at least 6 characters.");
        return;
      }
      const accounts = readJson(localStorage, ACCOUNTS_KEY, []);
      const list = Array.isArray(accounts) ? accounts.filter((a) => a && a.username) : [];
      const exists = list.some((a) => a.username.toLowerCase() === username.toLowerCase());
      if (exists) {
        setFormStatus(registerForm, "That username is already registered. Please sign in instead.");
        return;
      }
      const newAccount = { username, email, password, joinedAt: new Date().toISOString() };
      list.push(newAccount);
      localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(list));
      saveActiveUser({ username, email, signedInAt: newAccount.joinedAt }, true);
      setFormStatus(registerForm, `Account created for ${username}. Entering showroom...`, false);
      showToast(`Welcome to CarElite, ${username}`);
      setTimeout(() => { window.location.href = "index.html"; }, 650);
    });
  }

  const contactForm = document.querySelector(".contact-form");
  if (contactForm) {
    const activeUser = getActiveUser();
    if (activeUser) {
      const nameInput = contactForm.querySelector('input[name="name"]');
      const emailInput = contactForm.querySelector('input[name="email"]');
      if (nameInput && !nameInput.value && activeUser.username) nameInput.value = activeUser.username;
      if (emailInput && !emailInput.value && activeUser.email) emailInput.value = activeUser.email;
    }

    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = (contactForm.querySelector('input[name="name"]')?.value || "").trim();
      const email = (contactForm.querySelector('input[name="email"]')?.value || "").trim();
      const interest = contactForm.querySelector('select[name="interest"]')?.value || "General enquiry";
      const message = (contactForm.querySelector('textarea[name="message"]')?.value || "").trim();
      const refCode = `CE-${Math.floor(100000 + Math.random() * 900000)}`;

      let confirmation = contactForm.parentElement.querySelector(".contact-confirmation");
      if (!confirmation) {
        confirmation = document.createElement("div");
        confirmation.className = "contact-confirmation";
        confirmation.setAttribute("role", "status");
        contactForm.parentElement.appendChild(confirmation);
      }

      confirmation.innerHTML = `
        <span class="eyebrow">Enquiry Logged</span>
        <h3>Thank you, <span class="ce-confirm-name"></span>.</h3>
        <p class="ce-confirm-copy">Our concierge team has recorded your <strong class="ce-confirm-interest"></strong> request (<span class="ce-confirm-ref"></span>).</p>
        <dl class="ce-confirm-summary">
          <div><dt>Reply Email</dt><dd class="ce-confirm-email"></dd></div>
          <div><dt>Reference</dt><dd class="ce-confirm-ref-val"></dd></div>
        </dl>
        <p class="ce-confirm-note"></p>
        <button type="button" class="btn ce-confirm-again">Send another enquiry</button>
      `;
      confirmation.querySelector(".ce-confirm-name").textContent = name || "Guest";
      confirmation.querySelector(".ce-confirm-interest").textContent = interest;
      confirmation.querySelector(".ce-confirm-ref").textContent = refCode;
      confirmation.querySelector(".ce-confirm-email").textContent = email;
      confirmation.querySelector(".ce-confirm-ref-val").textContent = refCode;
      const noteEl = confirmation.querySelector(".ce-confirm-note");
      if (message) {
        noteEl.textContent = `"${message}"`;
      } else {
        noteEl.hidden = true;
      }

      contactForm.hidden = true;
      confirmation.hidden = false;
      confirmation.querySelector(".ce-confirm-again").addEventListener("click", () => {
        confirmation.hidden = true;
        contactForm.hidden = false;
        contactForm.reset();
        showToast("Ready for a new enquiry.");
      }, { once: true });

      showToast(`Enquiry ${refCode} confirmed.`);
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
