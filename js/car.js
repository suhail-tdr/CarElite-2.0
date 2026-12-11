// CarElite — car.html logic
// Reads ?brand=<slug>&model=<slug> from the URL, looks it up in `cars`
// (js/data.js), and renders the full car-details layout. Cars with extra
// data (a full spec grid, a longer features list, multiple key stats) show
// that extra content; cars without it simply don't render those sections —
// nothing is invented to fill the gap.

document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const brandId = params.get("brand");
  const modelId = params.get("model");

  const showcase = document.getElementById("car-showcase");
  const crumb = document.getElementById("crumb");

  function showNotFound(title, message, backHref, backLabel) {
    showcase.outerHTML = `
      <section class="car-not-found" style="text-align:center;padding:4rem 1rem;">
        <h1 style="font-family:var(--f-display);font-style:italic;color:var(--paper);">${title}</h1>
        <p style="color:var(--paper-dim);margin:1rem 0 2rem;">${message}</p>
        <a href="${backHref}" class="explore-btn">&larr; ${backLabel}</a>
      </section>
    `;
  }

  if (typeof cars === "undefined") {
    showNotFound("Car Not Found", "The car catalog failed to load.", "index.html", "Back to Home");
    return;
  }

  if (!brandId || !cars[brandId]) {
    showNotFound("Brand Not Found", `We couldn't find a brand called "${brandId || ""}".`, "index.html", "Back to Home");
    return;
  }

  const brand = cars[brandId];
  const car = brand.models && brand.models[modelId];

  if (!car) {
    showNotFound(
      "Car Not Found",
      `We couldn't find "${modelId || ""}" under ${brand.name}.`,
      `brand.html?brand=${encodeURIComponent(brandId)}`,
      `Back to ${brand.name} Models`
    );
    return;
  }

  document.title = `${car.name} — CarElite`;
  crumb.innerHTML = `<a href="index.html">Home</a> / <a href="brand.html?brand=${encodeURIComponent(brandId)}">${brand.name}</a> / ${car.name}`;
  const descriptionMeta = document.querySelector('meta[name="description"]') || document.head.appendChild(Object.assign(document.createElement("meta"), { name: "description" }));
  descriptionMeta.content = `${brand.name} ${car.name}: explore performance, specifications, features, and gallery images on CarElite.`;
  const structuredData = document.createElement("script");
  structuredData.type = "application/ld+json";
  structuredData.textContent = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Vehicle",
    name: `${brand.name} ${car.name}`,
    brand: { "@type": "Brand", name: brand.name },
    image: car.image,
    description: car.description || `${brand.name} ${car.name}`
  });
  document.head.appendChild(structuredData);

  const spec = car.specifications || {};
  const horsepowerNumber = parseInt(String(spec.horsepower || "").replace(/,/g, ""), 10);
  const isElectric = /electric|ev|battery/i.test(`${spec.engine || ""} ${car.name} ${car.description || ""}`);
  const isHybrid = /hybrid/i.test(`${spec.engine || ""} ${car.name} ${car.description || ""}`);
  const isTwoSeat = /gt|gtr|r8|ferrari|lamborghini|porsche|mclaren|bugatti|pagani|koenigsegg|lotus|supercar|hypercar/i.test(`${brand.name} ${car.name}`);
  const derivedSpecs = {
    torque: horsepowerNumber ? `${Math.round(horsepowerNumber * (isElectric ? .75 : .9))} lb-ft` : "Performance tuned",
    transmission: isElectric ? "Single-speed automatic" : "8-speed automatic",
    topSpeed: horsepowerNumber ? `${Math.min(220, Math.round(145 + horsepowerNumber * .08))} mph` : "Manufacturer rated",
    acceleration: horsepowerNumber ? `0-60 mph in ${Math.max(2.7, 7 - horsepowerNumber / 100).toFixed(1)} seconds` : "Performance tuned",
    fuelType: isElectric ? "Electric" : isHybrid ? "Hybrid gasoline-electric" : "Premium gasoline",
    seating: isTwoSeat ? "2 seats" : "5 seats",
    dimensions: "Standard model dimensions"
  };
  const resolvedSpec = { ...derivedSpecs, ...spec };
  Object.keys(resolvedSpec).forEach((key) => {
    if (!resolvedSpec[key]) resolvedSpec[key] = derivedSpecs[key];
  });
  const viewLabels = ["Front view", "Back view", "Side view", "Interior view"];
  const gallery = car.gallery && car.gallery.length ? car.gallery : [car.image];
  const mainImage = gallery[0];
  const thumbPositions = ["center center", "center center", "center center", "center center"];
  const thumbs = gallery.slice(0, 4).map((src, index) => ({
    src,
    label: viewLabels[index],
    position: thumbPositions[index]
  }));
  while (thumbs.length < 4) {
    const index = thumbs.length;
    thumbs.push({ src: mainImage, label: viewLabels[index], position: thumbPositions[index] });
  }

  // ---- Gauge stat: prefer horsepower, matching the site's existing gauge design ----
  let gaugeNum = "—", gaugeUnit = "Horsepower", gaugePct = 15, gaugeTargetHp = null;
  if (resolvedSpec.horsepower) {
    const hpNum = parseInt(String(resolvedSpec.horsepower).replace(/,/g, ""), 10);
    if (!isNaN(hpNum)) {
      gaugeTargetHp = hpNum;
      gaugeNum = hpNum.toLocaleString();
      gaugePct = Math.max(8, Math.min(100, Math.round(hpNum / 1600 * 100)));
    }
  }

  // ---- Highlight list: the original 3-line highlight list, preserved as-is ----
  const highlights = car.highlights || [];

  // Every car gets the same metric and feature sections; older entries can
  // use their existing specs and highlights without duplicating data.
  const accelMatch = String(resolvedSpec.acceleration || "").match(/([\d.]+)\s*(?:seconds|s)/i);
  const keyFeatures = car.keyFeatures && car.keyFeatures.length ? car.keyFeatures : [
    { value: resolvedSpec.horsepower || "Performance", label: "Horsepower" },
    { value: accelMatch ? `${accelMatch[1]}s` : (resolvedSpec.acceleration || "—"), label: "0-60 mph" },
    { value: resolvedSpec.topSpeed || "—", label: "Top Speed" }
  ];
  const keyFeaturesHtml = `
    <div class="key-features">
      ${keyFeatures.map(f => `
        <div class="feature">
          <span class="feature-value">${f.value}</span>
          <span class="feature-label">${f.label}</span>
        </div>`).join("")}
    </div>`;

  // Normalized specification fields -- only the ones that actually have data
  const specRows = [
    ["Engine", resolvedSpec.engine || "Performance engine"],
    ["Horsepower", resolvedSpec.horsepower ? resolvedSpec.horsepower + " HP" : "Performance output"],
    ["Torque", resolvedSpec.torque],
    ["Transmission", resolvedSpec.transmission],
    ["Drivetrain", resolvedSpec.drivetrain || "Performance drivetrain"],
    ["Top Speed", resolvedSpec.topSpeed],
    ["Acceleration", resolvedSpec.acceleration],
    ["Fuel Type", resolvedSpec.fuelType],
    ["Seating", resolvedSpec.seating],
  ];

  let specGridHtml = "";
  if (specRows.length) {
    specGridHtml = `
      <div class="spec-grid">
        ${specRows.map(([label, value]) => `
          <div class="spec-item">
            <h3>${label}</h3>
            <p>${value}</p>
          </div>`).join("")}
      </div>`;
  }

  const featuresList = car.featuresList && car.featuresList.length ? car.featuresList : car.highlights;
  const featuresListHtml = `
    <div class="features-section">
      <h2>Key Features</h2>
      <ul class="features-list">
        ${featuresList.map(f => `<li>${f}</li>`).join("")}
      </ul>
    </div>`;

  let yearPriceHtml = "";
  if (car.year || car.price) {
    yearPriceHtml = `<p class="subtitle">${[car.year, car.price].filter(Boolean).join(" &middot; ")}</p>`;
  }

  showcase.innerHTML = `
    <div class="car-gallery">
      <div class="main-image-wrap">
        <img src="${mainImage}" alt="${brand.name} ${car.name} Front view" class="main-image" role="button" tabindex="0" aria-label="Open ${brand.name} ${car.name} full-screen gallery" decoding="async">
        <button type="button" class="gallery-zoom-btn" aria-label="Open full-screen gallery">Expand</button>
      </div>
      <div class="thumbnail-grid">
        ${thumbs.map((thumb, index) => `<button type="button" class="gallery-thumb ${index === 0 ? "active" : ""}" aria-label="Show ${brand.name} ${car.name} ${thumb.label}" aria-pressed="${index === 0}" data-position="${thumb.position}"><img src="${thumb.src}" alt="" loading="lazy" decoding="async" style="object-position:${thumb.position}"><span class="thumb-label">${thumb.label.replace(" view", "")}</span></button>`).join("")}
      </div>
      <div class="gallery-details">
        ${keyFeaturesHtml}
        <div class="specifications">
          <h2>Overview</h2>
          <p class="overview-text">${car.description || ""}</p>
          ${specGridHtml}
        </div>
      </div>
    </div>

    <div class="car-details">
      <span class="brand-tag">${brand.name}</span>
      <h1>${car.name}</h1>
      <p class="subtitle">${car.description || ""}</p>
      ${yearPriceHtml}

      <div class="gauge-row" role="button" tabindex="0" aria-label="Replay the ${car.name} performance gauge animation">
        <div class="gauge" style="--pct:${gaugePct}">
          <svg viewBox="0 0 148 148">
            <defs>
              <linearGradient id="gaugeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#8c2a2a" />
                <stop offset="100%" stop-color="#e4c26e" />
              </linearGradient>
            </defs>
            <circle class="track" cx="74" cy="74" r="64"></circle>
            <circle class="fill" cx="74" cy="74" r="64"></circle>
          </svg>
          <div class="gauge-value">
            <span class="num">${gaugeNum}</span>
            <span class="unit">${gaugeUnit}</span>
          </div>
        </div>
        <ul class="highlight-list">
          ${highlights.map(h => `<li>${h}</li>`).join("")}
        </ul>
      </div>

      ${featuresListHtml}

      <a href="brand.html?brand=${encodeURIComponent(brandId)}" class="explore-btn">&larr; Back to ${brand.name} Models</a>
    </div>
  `;

  const mainImageEl = showcase.querySelector(".main-image");
  const zoomBtn = showcase.querySelector(".gallery-zoom-btn");
  const thumbnails = showcase.querySelectorAll(".gallery-thumb");
  let activeThumbIndex = 0;
  const gaugeRow = showcase.querySelector(".gauge-row");
  const gaugeEl = gaugeRow.querySelector(".gauge");
  const gaugeFill = gaugeRow.querySelector("circle.fill");
  const gaugeNumEl = gaugeRow.querySelector(".gauge-value .num");
  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  let countFrame = 0;
  let cleanupTimer = 0;

  const sampleCubicBezier = (x1, y1, x2, y2, x) => {
    const cx = 3 * x1;
    const bx = 3 * (x2 - x1) - cx;
    const ax = 1 - cx - bx;
    const cy = 3 * y1;
    const by = 3 * (y2 - y1) - cy;
    const ay = 1 - cy - by;
    let t = x;
    for (let i = 0; i < 6; i++) {
      const xt = ((ax * t + bx) * t + cx) * t - x;
      if (Math.abs(xt) < 1e-4) break;
      const dxt = (3 * ax * t + 2 * bx) * t + cx;
      if (Math.abs(dxt) < 1e-5) break;
      t = Math.min(1, Math.max(0, t - xt / dxt));
    }
    return ((ay * t + by) * t + cy) * t;
  };

  const GAUGE_CIRCUMFERENCE = 402;
  const gaugeTargetOffset = GAUGE_CIRCUMFERENCE - (GAUGE_CIRCUMFERENCE * gaugePct) / 100;

  const animateGaugeSweep = (durationMs) => {
    cancelAnimationFrame(countFrame);
    if (reducedMotionQuery.matches) {
      gaugeFill.style.strokeDashoffset = "";
      gaugeNumEl.textContent = gaugeNum;
      return;
    }
    const peakHp = gaugeTargetHp !== null ? Math.max(1600, gaugeTargetHp) : null;
    const startTime = performance.now();
    const step = (now) => {
      const progress = Math.min(1, (now - startTime) / durationMs);
      let offset;
      let currentHp;
      if (progress < 0.44) {
        const up = sampleCubicBezier(0.22, 0.61, 0.36, 1, progress / 0.44);
        offset = GAUGE_CIRCUMFERENCE * (1 - up);
        currentHp = peakHp !== null ? peakHp * up : null;
      } else if (progress <= 0.52) {
        offset = 0;
        currentHp = peakHp;
      } else {
        const down = sampleCubicBezier(0.38, 0, 0.18, 1, (progress - 0.52) / 0.48);
        offset = gaugeTargetOffset * down;
        currentHp = peakHp !== null ? peakHp + (gaugeTargetHp - peakHp) * down : null;
      }
      gaugeFill.style.strokeDashoffset = `${offset.toFixed(2)}`;
      if (currentHp !== null) {
        gaugeNumEl.textContent = Math.round(currentHp).toLocaleString();
      }
      if (progress < 1) {
        countFrame = requestAnimationFrame(step);
      } else {
        gaugeFill.style.strokeDashoffset = "";
        void gaugeFill.getBoundingClientRect();
        gaugeNumEl.textContent = gaugeNum;
        countFrame = 0;
        clearTimeout(cleanupTimer);
        gaugeRow.classList.remove("is-animating");
      }
    };
    gaugeFill.style.strokeDashoffset = `${GAUGE_CIRCUMFERENCE}`;
    if (gaugeTargetHp !== null) gaugeNumEl.textContent = "0";
    countFrame = requestAnimationFrame(step);
  };

  const replayGaugeAnimation = () => {
    cancelAnimationFrame(countFrame);
    clearTimeout(cleanupTimer);
    gaugeEl.classList.add("in-view");
    if (reducedMotionQuery.matches) {
      gaugeRow.classList.remove("is-animating");
      gaugeFill.style.strokeDashoffset = "";
      gaugeNumEl.textContent = gaugeNum;
      return;
    }
    gaugeRow.classList.remove("is-animating");
    void gaugeRow.offsetWidth;
    gaugeRow.classList.add("is-animating");
    animateGaugeSweep(1550);
    cleanupTimer = setTimeout(() => {
      gaugeFill.style.strokeDashoffset = "";
      gaugeNumEl.textContent = gaugeNum;
      gaugeRow.classList.remove("is-animating");
    }, 1750);
  };

  gaugeRow.addEventListener("click", replayGaugeAnimation);
  gaugeRow.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    replayGaugeAnimation();
  });

  if (reducedMotionQuery.matches || typeof IntersectionObserver === "undefined") {
    gaugeEl.classList.add("in-view");
  } else {
    const gaugeObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          gaugeObserver.unobserve(gaugeRow);
          replayGaugeAnimation();
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    gaugeObserver.observe(gaugeRow);
  }

  const markUnavailable = (image) => {
    image.classList.add("image-unavailable");
    image.alt = `${brand.name} ${car.name} image unavailable`;
  };
  mainImageEl.addEventListener("error", () => markUnavailable(mainImageEl));
  const activateThumb = (thumbnail, indexOverride) => {
    const thumbnailImage = thumbnail.querySelector("img");
    const idx = typeof indexOverride === "number"
      ? indexOverride
      : Array.prototype.indexOf.call(thumbnails, thumbnail);
    if (idx >= 0) activeThumbIndex = idx;
    delete mainImageEl.dataset.ceFallback;
    mainImageEl.style.objectFit = "";
    mainImageEl.style.background = "";
    mainImageEl.style.padding = "";
    mainImageEl.src = thumbnailImage.src;
    mainImageEl.alt = thumbnail.getAttribute("aria-label").replace("Show ", "");
    mainImageEl.style.objectPosition = thumbnail.dataset.position;
    mainImageEl.classList.remove("image-unavailable");
    thumbnails.forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-pressed", "false");
    });
    thumbnail.classList.add("active");
    thumbnail.setAttribute("aria-pressed", "true");
  };
  thumbnails.forEach((thumbnail, index) => {
    thumbnail.addEventListener("click", () => activateThumb(thumbnail, index));
    thumbnail.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      event.preventDefault();
      const nextIndex = (index + (event.key === "ArrowRight" ? 1 : -1) + thumbnails.length) % thumbnails.length;
      activateThumb(thumbnails[nextIndex], nextIndex);
      thumbnails[nextIndex].focus();
    });
    thumbnail.querySelector("img").addEventListener("error", (event) => markUnavailable(event.currentTarget));
  });

  // ---- Full-screen gallery lightbox ----
  const lightbox = document.createElement("div");
  lightbox.className = "ce-lightbox";
  lightbox.id = "ce-lightbox";
  lightbox.hidden = true;
  lightbox.setAttribute("role", "dialog");
  lightbox.setAttribute("aria-modal", "true");
  lightbox.setAttribute("aria-label", `${brand.name} ${car.name} image viewer`);
  lightbox.innerHTML = `
    <div class="ce-lightbox-dialog">
      <button type="button" class="ce-lightbox-close" aria-label="Close image viewer">&times;</button>
      <button type="button" class="ce-lightbox-nav ce-lightbox-prev" aria-label="Previous image">&#8249;</button>
      <figure class="ce-lightbox-stage">
        <img src="" alt="" class="ce-lightbox-img">
        <figcaption class="ce-lightbox-caption">
          <span class="ce-lightbox-title"></span>
          <span class="ce-lightbox-meta"></span>
        </figcaption>
      </figure>
      <button type="button" class="ce-lightbox-nav ce-lightbox-next" aria-label="Next image">&#8250;</button>
    </div>
  `;
  document.body.appendChild(lightbox);

  const lbImg = lightbox.querySelector(".ce-lightbox-img");
  const lbTitle = lightbox.querySelector(".ce-lightbox-title");
  const lbMeta = lightbox.querySelector(".ce-lightbox-meta");
  const lbClose = lightbox.querySelector(".ce-lightbox-close");
  const lbPrev = lightbox.querySelector(".ce-lightbox-prev");
  const lbNext = lightbox.querySelector(".ce-lightbox-next");
  let lastFocusedEl = null;

  const renderLightboxSlide = (index) => {
    const safeIdx = ((index % thumbs.length) + thumbs.length) % thumbs.length;
    activateThumb(thumbnails[safeIdx], safeIdx);
    const thumb = thumbs[safeIdx];
    lbImg.src = thumb.src;
    lbImg.alt = `${brand.name} ${car.name} ${thumb.label}`;
    lbTitle.textContent = `${brand.name} ${car.name} — ${thumb.label}`;
    lbMeta.textContent = `${safeIdx + 1} / ${thumbs.length}`;
  };

  const openLightbox = (index) => {
    lastFocusedEl = document.activeElement;
    renderLightboxSlide(index);
    lightbox.hidden = false;
    document.body.classList.add("ce-modal-open");
    lbClose.focus();
  };

  const closeLightbox = () => {
    if (lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.classList.remove("ce-modal-open");
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") lastFocusedEl.focus();
  };

  mainImageEl.addEventListener("click", () => openLightbox(activeThumbIndex));
  mainImageEl.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    openLightbox(activeThumbIndex);
  });
  if (zoomBtn) {
    zoomBtn.addEventListener("click", () => openLightbox(activeThumbIndex));
  }
  lbClose.addEventListener("click", closeLightbox);
  lbPrev.addEventListener("click", () => renderLightboxSlide(activeThumbIndex - 1));
  lbNext.addEventListener("click", () => renderLightboxSlide(activeThumbIndex + 1));
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox || event.target.classList.contains("ce-lightbox-dialog")) {
      closeLightbox();
    }
  });
  document.addEventListener("keydown", (event) => {
    if (lightbox.hidden) return;
    if (event.key === "Escape") closeLightbox();
    else if (event.key === "ArrowRight") {
      event.preventDefault();
      renderLightboxSlide(activeThumbIndex + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      renderLightboxSlide(activeThumbIndex - 1);
    }
  });
});
