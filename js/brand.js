// CarElite — brand.html logic
// Reads ?brand=<slug> from the URL, looks it up in `cars` (js/data.js),
// and renders the exact same brand-header / models-grid markup the site
// used to hand-author once per brand.

document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const brandId = params.get("brand");

  const headerEl = document.getElementById("brand-header");
  const gridEl = document.getElementById("models-grid");

  function showNotFound(message) {
    headerEl.innerHTML = `<h1>Brand Not Found</h1><p>${message}</p>`;
    gridEl.innerHTML = `<p style="text-align:center;color:var(--paper-dim, #cfc6b6);grid-column:1/-1;">
      <a href="index.html" style="color:var(--brass,#c9a24b);">&larr; Back to Home</a>
    </p>`;
  }

  if (!brandId) {
    showNotFound("No brand was specified in the link you followed.");
    return;
  }

  if (typeof cars === "undefined" || !cars[brandId]) {
    showNotFound(`We couldn't find a brand called "${brandId}".`);
    return;
  }

  const brand = cars[brandId];

  document.title = `${brand.name} Models - CarElite`;
  headerEl.innerHTML = `
    <a class="brand-back btn" href="index.html#brands">&larr; Back to Brands</a>
    <h1>${brand.name} Models</h1>
    <p>${brand.tagline || ""}</p>
  `;

  const modelEntries = Object.entries(brand.models || {});
  if (modelEntries.length === 0) {
    gridEl.innerHTML = `<p style="text-align:center;color:var(--paper-dim, #cfc6b6);grid-column:1/-1;">No models found for this brand yet.</p>`;
    return;
  }

  const toolbar = document.createElement("div");
  toolbar.className = "model-toolbar";
  toolbar.innerHTML = `
    <label class="model-filter">
      <span>Find a model</span>
      <input type="search" class="model-filter-input" placeholder="Search ${brand.name} models" aria-label="Search ${brand.name} models">
    </label>
    <label class="model-sort">
      <span>Sort by</span>
      <select class="model-sort-select" aria-label="Sort ${brand.name} models">
        <option value="featured">Featured</option>
        <option value="name">Name A-Z</option>
        <option value="power">Horsepower</option>
      </select>
    </label>
    <span class="model-count" aria-live="polite"></span>
  `;
  gridEl.parentNode.insertBefore(toolbar, gridEl);

  const renderModels = (entries) => {
    gridEl.innerHTML = entries.map(([modelId, model]) => `
      <a href="car.html?brand=${encodeURIComponent(brandId)}&model=${encodeURIComponent(modelId)}" class="model-card">
        <img src="${model.image}" alt="${brand.name} ${model.name}" loading="lazy" decoding="async">
        <div class="model-info">
          <h3>${model.name}</h3>
          <p>${model.description || ""}</p>
        </div>
      </a>
    `).join("") || `<p class="model-empty">No models match your search.</p>`;
    toolbar.querySelector(".model-count").textContent = `${entries.length} ${entries.length === 1 ? "model" : "models"}`;
  };

  const input = toolbar.querySelector(".model-filter-input");
  const sort = toolbar.querySelector(".model-sort-select");
  const updateModels = () => {
    const query = input.value.trim().toLowerCase();
    const filtered = modelEntries.filter(([, model]) =>
      `${model.name} ${model.description || ""}`.toLowerCase().includes(query)
    );
    if (sort.value === "name") {
      filtered.sort(([, a], [, b]) => a.name.localeCompare(b.name));
    } else if (sort.value === "power") {
      filtered.sort(([, a], [, b]) =>
        (parseInt(String((b.specifications || {}).horsepower || "").replace(/,/g, ""), 10) || 0) -
        (parseInt(String((a.specifications || {}).horsepower || "").replace(/,/g, ""), 10) || 0)
      );
    }
    renderModels(filtered);
  };

  input.addEventListener("input", updateModels);
  sort.addEventListener("change", updateModels);
  renderModels(modelEntries);
});
