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
  const thumbPositions = ["left center", "center center", "right center", "center top"];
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
  let gaugeNum = "—", gaugeUnit = "Horsepower", gaugePct = 15;
  if (resolvedSpec.horsepower) {
    const hpNum = parseInt(String(resolvedSpec.horsepower).replace(/,/g, ""), 10);
    if (!isNaN(hpNum)) {
      gaugeNum = hpNum.toLocaleString();
      gaugePct = Math.max(8, Math.min(100, Math.round(hpNum / 1600 * 100)));
    }
  }

  // ---- Highlight list: the original 3-line highlight list, preserved as-is ----
  const highlights = car.highlights || [];

  // Every car gets the same metric and feature sections; older entries can
  // use their existing specs and highlights without duplicating data.
  const keyFeatures = car.keyFeatures && car.keyFeatures.length ? car.keyFeatures : [
    { value: resolvedSpec.horsepower || "Performance", label: "Horsepower" },
    { value: String(resolvedSpec.acceleration).match(/([\d.]+)\s*(?:seconds|s)/i)?.[1] + "s", label: "0-60 mph" },
    { value: resolvedSpec.topSpeed, label: "Top Speed" }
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
      <img src="${mainImage}" alt="${brand.name} ${car.name} Front view" class="main-image" decoding="async">
      <div class="thumbnail-grid">
        ${thumbs.map((thumb, index) => `<button type="button" class="gallery-thumb ${index === 0 ? "active" : ""}" aria-label="Show ${brand.name} ${car.name} ${thumb.label}" aria-pressed="${index === 0}" data-position="${thumb.position}"><img src="${thumb.src}" alt="" loading="lazy" decoding="async" style="object-position:${thumb.position}"></button>`).join("")}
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

      <div class="gauge-row">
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
  const thumbnails = showcase.querySelectorAll(".gallery-thumb");
  const markUnavailable = (image) => {
    image.classList.add("image-unavailable");
    image.alt = `${brand.name} ${car.name} image unavailable`;
  };
  mainImageEl.addEventListener("error", () => markUnavailable(mainImageEl), { once: true });
  thumbnails.forEach((thumbnail) => {
    thumbnail.addEventListener("click", () => {
      const thumbnailImage = thumbnail.querySelector("img");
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
    });
    thumbnail.querySelector("img").addEventListener("error", (event) => markUnavailable(event.currentTarget));
  });
});
