// CarElite — features.js
// Adds: live cross-brand search, an animated homepage stats bar, and a
// spec comparison tool. Everything here checks for its target element (and
// for `cars` existing) before doing anything, so this file is safe to
// include on any page -- it simply does nothing where it doesn't apply.

document.addEventListener("DOMContentLoaded", () => {
  if (typeof cars === "undefined") return;

  /* =========================================================
     FAVORITES — lightweight saved cars without requiring an account
     ========================================================= */
  (function initFavorites() {
    try {
      const storageKey = "carelite-favorites";
      let favorites = JSON.parse(localStorage.getItem(storageKey) || "[]");
      if (!Array.isArray(favorites)) favorites = [];

      const isFavorite = ref => favorites.includes(ref);
      const save = () => localStorage.setItem(storageKey, JSON.stringify(favorites));
      const updateButton = (button, ref) => {
        const active = isFavorite(ref);
        button.classList.toggle("active", active);
        button.setAttribute("aria-pressed", String(active));
        button.textContent = active ? "Saved" : "Save";
      };
      const addButton = (parent, ref, label) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "favorite-toggle";
        button.setAttribute("aria-label", `${label} ${isFavorite(ref) ? "saved" : "not saved"}`);
        button.addEventListener("click", event => {
          event.preventDefault();
          event.stopPropagation();
          const index = favorites.indexOf(ref);
          if (index === -1) favorites.push(ref);
          else favorites.splice(index, 1);
          save();
          updateButton(button, ref);
          button.setAttribute("aria-label", `${label} ${isFavorite(ref) ? "saved" : "not saved"}`);
        });
        updateButton(button, ref);
        parent.appendChild(button);
      };

      const decorateModelCards = () => {
        document.querySelectorAll(".model-card").forEach(card => {
          if (card.querySelector(".favorite-toggle")) return;
          const href = card.getAttribute("href") || "";
          const query = new URLSearchParams(href.split("?")[1] || "");
          const brandId = query.get("brand");
          const modelId = query.get("model");
          if (brandId && modelId) addButton(card, `${brandId}:${modelId}`, "Model");
        });
      };
      decorateModelCards();
      document.addEventListener("carelite:models-rendered", decorateModelCards);

      const detail = document.querySelector(".car-details");
      if (detail) {
        const query = new URLSearchParams(window.location.search);
        const brandId = query.get("brand");
        const modelId = query.get("model");
        if (brandId && modelId) addButton(detail, `${brandId}:${modelId}`, "Car");
      }
    } catch (err) {
      console.warn("CarElite: favorites skipped -", err);
    }
  })();

  /* =========================================================
     SEARCH — a live, cross-brand search box injected into the nav
     ========================================================= */
  (function initSearch() {
    try {
      const navLinks = document.querySelector(".nav-links");
      if (!navLinks || document.getElementById("ce-search-wrap")) return;

      // Flatten every brand and model into one searchable list.
      const index = [];
      Object.entries(cars).forEach(([brandId, brand]) => {
        index.push({
          brandId,
          modelId: "",
          brandName: "Brand",
          modelName: `${brand.name} — All Models`,
          label: brand.name,
          href: `brand.html?brand=${encodeURIComponent(brandId)}`,
        });
        Object.entries(brand.models || {}).forEach(([modelId, model]) => {
          index.push({
            brandId, modelId,
            brandName: brand.name,
            modelName: model.name,
            label: `${brand.name} ${model.name}`,
            href: `car.html?brand=${encodeURIComponent(brandId)}&model=${encodeURIComponent(modelId)}`,
          });
        });
      });

      const li = document.createElement("li");
      li.id = "ce-search-wrap";
      li.className = "ce-search-wrap";
      li.innerHTML = `
        <input type="text" id="ce-search-input" class="ce-search-input" placeholder="Search models&hellip;" autocomplete="off" aria-label="Search cars" aria-expanded="false" aria-controls="ce-search-results">
        <div class="ce-search-results" id="ce-search-results" role="listbox" hidden></div>
      `;
      navLinks.appendChild(li);

      const input = li.querySelector("#ce-search-input");
      const results = li.querySelector("#ce-search-results");
      let activeIdx = -1;

      const setOpen = (open) => {
        results.hidden = !open;
        input.setAttribute("aria-expanded", String(open));
        if (!open) activeIdx = -1;
      };

      const highlightActive = () => {
        const items = results.querySelectorAll(".ce-search-result");
        items.forEach((el, i) => el.classList.toggle("active", i === activeIdx));
        if (activeIdx >= 0 && items[activeIdx]) {
          items[activeIdx].scrollIntoView({ block: "nearest" });
        }
      };

      function render(matches, query) {
        if (!matches.length) {
          results.innerHTML = `<div class="ce-search-empty">No models match &ldquo;${query}&rdquo;</div>`;
        } else {
          results.innerHTML = matches.slice(0, 8).map(m => `
            <a href="${m.href}" class="ce-search-result" role="option">
              <span class="ce-search-result-name">${m.modelName}</span>
              <span class="ce-search-result-brand">${m.brandName}</span>
            </a>
          `).join("");
        }
        activeIdx = -1;
        setOpen(true);
      }

      input.addEventListener("input", () => {
        const q = input.value.trim().toLowerCase();
        if (!q) { setOpen(false); return; }
        const matches = index.filter(e => e.label.toLowerCase().includes(q));
        render(matches, input.value.trim());
      });

      input.addEventListener("keydown", (e) => {
        const items = results.querySelectorAll(".ce-search-result");
        if (e.key === "ArrowDown" && !results.hidden && items.length) {
          e.preventDefault();
          activeIdx = (activeIdx + 1) % items.length;
          highlightActive();
        } else if (e.key === "ArrowUp" && !results.hidden && items.length) {
          e.preventDefault();
          activeIdx = (activeIdx - 1 + items.length) % items.length;
          highlightActive();
        } else if (e.key === "Enter") {
          const target = (activeIdx >= 0 && items[activeIdx]) || items[0];
          if (target) window.location.href = target.getAttribute("href");
        } else if (e.key === "Escape") {
          setOpen(false);
          input.blur();
        }
      });

      document.addEventListener("click", (e) => {
        if (!li.contains(e.target)) setOpen(false);
      });
    } catch (err) {
      console.warn("CarElite: search skipped -", err);
    }
  })();

  /* =========================================================
     STATS BAR — animated counts, computed live from real data
     ========================================================= */
  (function initStatsBar() {
    try {
      const bar = document.getElementById("stats-bar");
      if (!bar) return;

      const brandCount = Object.keys(cars).length;
      let modelCount = 0;
      let maxHp = 0, maxHpCar = null;
      let fastestAccel = null, fastestAccelCar = null;

      Object.values(cars).forEach(brand => {
        Object.values(brand.models || {}).forEach(model => {
          modelCount++;
          const hp = parseInt(String((model.specifications || {}).horsepower || "").replace(/,/g, ""), 10);
          if (!isNaN(hp) && hp > maxHp) { maxHp = hp; maxHpCar = model.name; }
          const accelStr = (model.specifications || {}).acceleration || "";
          const accelMatch = accelStr.match(/([\d.]+)\s*seconds?/i);
          if (accelMatch) {
            const secs = parseFloat(accelMatch[1]);
            if (fastestAccel === null || secs < fastestAccel) { fastestAccel = secs; fastestAccelCar = model.name; }
          }
        });
      });

      const stats = [
        { value: brandCount, suffix: "", label: "Brands" },
        { value: modelCount, suffix: "", label: "Models" },
        { value: maxHp, suffix: " HP", label: maxHpCar ? `Most Powerful — ${maxHpCar}` : "Peak Horsepower" },
      ];
      if (fastestAccel !== null) {
        stats.push({ value: fastestAccel, suffix: "s", label: fastestAccelCar ? `Quickest 0&ndash;60 — ${fastestAccelCar}` : "Quickest 0-60", decimal: true });
      }

      bar.innerHTML = stats.map((s, i) => `
        <div class="stat-item">
          <span class="stat-value" data-target="${s.value}" data-decimal="${s.decimal ? '1' : '0'}" data-suffix="${s.suffix}">0${s.suffix}</span>
          <span class="stat-label">${s.label}</span>
        </div>
      `).join("");

      const io = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          io.unobserve(entry.target);
          bar.querySelectorAll(".stat-value").forEach(el => {
            const target = parseFloat(el.dataset.target);
            const decimal = el.dataset.decimal === "1";
            const suffix = el.dataset.suffix;
            const duration = 1400;
            const start = performance.now();
            function tick(now) {
              const p = Math.min(1, (now - start) / duration);
              const eased = 1 - Math.pow(1 - p, 3);
              const current = target * eased;
              el.textContent = (decimal ? current.toFixed(1) : Math.round(current)) + suffix;
              if (p < 1) requestAnimationFrame(tick);
            }
            requestAnimationFrame(tick);
          });
        });
      }, { threshold: 0.4 });
      io.observe(bar);
    } catch (err) {
      console.warn("CarElite: stats bar skipped -", err);
    }
  })();

  /* =========================================================
     COMPARE — select up to 3 models across brand pages
     ========================================================= */
  (function initCompareButtons() {
    try {
      const grid = document.getElementById("models-grid");
      if (!grid) return;

      const params = new URLSearchParams(window.location.search);
      const brandId = params.get("brand");
      if (!brandId || !cars[brandId]) return;

      const storageKey = "carelite-compare-selection";
      let selected = JSON.parse(localStorage.getItem(storageKey) || "[]");
      if (!Array.isArray(selected)) selected = [];
      selected = selected.filter(ref => typeof ref === "string" && ref.includes(":"));

      const bar = document.createElement("div");
      bar.className = "compare-bar";
      bar.innerHTML = `
        <span class="compare-bar-label">Compare: <span id="compare-count">0</span> selected</span>
        <button type="button" class="compare-bar-clear">Clear</button>
        <a href="#" class="compare-bar-go btn">Compare Now</a>
      `;
      document.body.appendChild(bar);
      const countEl = bar.querySelector("#compare-count");
      const goBtn = bar.querySelector(".compare-bar-go");
      const clearBtn = bar.querySelector(".compare-bar-clear");

      function updateBar() {
        countEl.textContent = selected.length;
        bar.classList.toggle("show", selected.length >= 2);
        localStorage.setItem(storageKey, JSON.stringify(selected));
        goBtn.setAttribute("href", `compare.html?items=${selected.map(encodeURIComponent).join(",")}`);
      }

      const decorateCompareCards = () => {
        grid.querySelectorAll(".model-card").forEach(card => {
          if (card.querySelector(".compare-toggle")) return;
          const href = card.getAttribute("href") || "";
          const modelId = new URLSearchParams(href.split("?")[1] || "").get("model");
          if (!modelId) return;
          const ref = `${brandId}:${modelId}`;

          const toggle = document.createElement("button");
          toggle.type = "button";
          toggle.className = "compare-toggle";
          toggle.setAttribute("aria-label", "Add to compare");
          const isSelected = selected.includes(ref);
          toggle.innerHTML = isSelected ? "&#10003;" : '<span class="compare-glyph" aria-hidden="true"><i></i><i></i></span>';
          toggle.classList.toggle("active", isSelected);
          toggle.addEventListener("click", (e) => {
            e.preventDefault();
            e.stopPropagation();
            const idx = selected.indexOf(ref);
            if (idx > -1) {
              selected.splice(idx, 1);
              toggle.classList.remove("active");
              toggle.innerHTML = '<span class="compare-glyph" aria-hidden="true"><i></i><i></i></span>';
            } else {
              if (selected.length >= 3) {
                window.careliteToast?.("You can compare up to 3 models at once.");
                return;
              }
              selected.push(ref);
              toggle.classList.add("active");
              toggle.innerHTML = "&#10003;";
            }
            updateBar();
          });
          card.style.position = "relative";
          card.appendChild(toggle);
        });
      };

      decorateCompareCards();
      document.addEventListener("carelite:models-rendered", decorateCompareCards);

      clearBtn.addEventListener("click", () => {
        selected.length = 0;
        localStorage.removeItem(storageKey);
        grid.querySelectorAll(".compare-toggle.active").forEach(t => { t.classList.remove("active"); t.innerHTML = '<span class="compare-glyph" aria-hidden="true"><i></i><i></i></span>'; });
        updateBar();
      });
      updateBar();
    } catch (err) {
      console.warn("CarElite: compare buttons skipped -", err);
    }
  })();

  /* =========================================================
     COMPARE PAGE — renders the side-by-side table on compare.html
     ========================================================= */
  (function initComparePage() {
    try {
      const container = document.getElementById("compare-container");
      if (!container) return;

      const params = new URLSearchParams(window.location.search);
      const itemsParam = params.get("items") || "";
      const storedItems = JSON.parse(localStorage.getItem("carelite-compare-selection") || "[]");
      const refs = (itemsParam
        ? itemsParam.split(",").map(decodeURIComponent)
        : (Array.isArray(storedItems) ? storedItems : [])
      ).map(s => s.trim()).filter(Boolean);

      const resolved = [];
      const skipped = [];
      refs.forEach(ref => {
        const [brandId, modelId] = ref.split(":");
        const brand = cars[brandId];
        const car = brand && brand.models && brand.models[modelId];
        if (brand && car) {
          resolved.push({ brandId, brand, modelId, car });
        } else {
          skipped.push(ref);
        }
      });

      if (resolved.length < 2) {
        container.innerHTML = `
          <div style="text-align:center;padding:3rem 1rem;">
            <h1 style="font-family:var(--f-display);font-style:italic;color:var(--paper);">Nothing to Compare Yet</h1>
            <p style="color:var(--paper-dim);margin:1rem 0 2rem;">
              Pick at least two models from any brand page and select "Compare Now".
            </p>
            <a href="index.html" class="explore-btn">&larr; Back to Home</a>
          </div>`;
        return;
      }

      document.title = `Compare: ${resolved.map(r => r.car.name).join(" vs ")} — CarElite`;

      const specLabels = [
        ["engine", "Engine"], ["horsepower", "Horsepower"], ["torque", "Torque"],
        ["transmission", "Transmission"], ["drivetrain", "Drivetrain"],
        ["topSpeed", "Top Speed"], ["acceleration", "Acceleration"],
        ["fuelType", "Fuel Type"], ["seating", "Seating"],
      ];

      function numericValue(v) {
        if (!v) return null;
        const m = String(v).match(/[\d.]+/);
        return m ? parseFloat(m[0]) : null;
      }

      const cols = resolved.map(r => r.car);
      const specRowsHtml = specLabels.map(([key, label]) => {
        const values = cols.map(c => (c.specifications || {})[key]);
        if (values.every(v => !v)) return ""; // skip rows nobody has data for
        // Higher-is-better for horsepower/topSpeed; lower-is-better for acceleration.
        let bestIdx = -1;
        if (key === "horsepower" || key === "topSpeed") {
          let best = -Infinity;
          values.forEach((v, i) => { const n = numericValue(v); if (n !== null && n > best) { best = n; bestIdx = i; } });
        } else if (key === "acceleration") {
          let best = Infinity;
          values.forEach((v, i) => { const n = numericValue(v); if (n !== null && n < best) { best = n; bestIdx = i; } });
        }
        return `
          <tr>
            <th>${label}</th>
            ${values.map((v, i) => `<td class="${i === bestIdx ? 'compare-best' : ''}">${v || "&mdash;"}</td>`).join("")}
          </tr>`;
      }).filter(Boolean).join("");

      const skippedNote = skipped.length
        ? `<p style="color:var(--steel);font-size:.85rem;text-align:center;margin-top:1rem;">Couldn't find: ${skipped.join(", ")}</p>`
        : "";

      container.innerHTML = `
        <div class="compare-header">
          <h1>${cols.map(c => c.name).join(" vs ")}</h1>
          <p>Side-by-side specification comparison</p>
        </div>
        <div class="compare-cards">
          ${resolved.map(r => `
            <div class="compare-card">
              <button type="button" class="compare-remove" data-ref="${r.brandId}:${r.modelId}" aria-label="Remove ${r.brand.name} ${r.car.name} from comparison">&times;</button>
              <img src="${r.car.image}" alt="${r.brand.name} ${r.car.name}">
              <span class="brand-tag">${r.brand.name}</span>
              <h3>${r.car.name}</h3>
              <a href="car.html?brand=${encodeURIComponent(r.brandId)}&model=${encodeURIComponent(r.modelId)}" class="view-details">View Full Details</a>
            </div>
          `).join("")}
        </div>
        <div class="compare-table-wrap">
          <table class="compare-table">
            <thead><tr><th>Specification</th>${cols.map(c => `<th>${c.name}</th>`).join("")}</tr></thead>
            <tbody>${specRowsHtml}</tbody>
          </table>
        </div>
        ${skippedNote}
        <div class="compare-actions">
          <a href="index.html#brands" class="explore-btn">&larr; Browse Brands</a>
          <button type="button" class="compare-bar-clear" id="compare-clear-all">Clear Comparison</button>
        </div>
      `;

      container.querySelectorAll(".compare-remove").forEach(btn => {
        btn.addEventListener("click", () => {
          const remaining = resolved
            .map(r => `${r.brandId}:${r.modelId}`)
            .filter(ref => ref !== btn.dataset.ref);
          localStorage.setItem("carelite-compare-selection", JSON.stringify(remaining));
          if (remaining.length >= 2) {
            window.location.href = `compare.html?items=${remaining.map(encodeURIComponent).join(",")}`;
          } else {
            window.location.href = "compare.html";
          }
        });
      });

      const clearAll = container.querySelector("#compare-clear-all");
      if (clearAll) {
        clearAll.addEventListener("click", () => {
          localStorage.removeItem("carelite-compare-selection");
          window.location.href = "compare.html";
        });
      }
    } catch (err) {
      console.warn("CarElite: compare page render failed -", err);
      const container = document.getElementById("compare-container");
      if (container) {
        container.innerHTML = `<p style="text-align:center;color:var(--paper-dim);padding:3rem 1rem;">Something went wrong loading the comparison. <a href="index.html" style="color:var(--brass);">Back to Home</a></p>`;
      }
    }
  })();
});
