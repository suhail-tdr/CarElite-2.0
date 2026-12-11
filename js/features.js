// CarElite — features.js
// Adds: live cross-brand search, an animated homepage stats bar, and a
// spec comparison tool. Everything here checks for its target element (and
// for `cars` existing) before doing anything, so this file is safe to
// include on any page -- it simply does nothing where it doesn't apply.

document.addEventListener("DOMContentLoaded", () => {
  if (typeof cars === "undefined") return;

  const readRefList = (key) => {
    try {
      const list = JSON.parse(localStorage.getItem(key) || "[]");
      return Array.isArray(list)
        ? list.filter((ref) => typeof ref === "string" && ref.includes(":"))
        : [];
    } catch {
      return [];
    }
  };
  const resolveRef = (ref) => {
    const [brandId, modelId] = String(ref || "").split(":");
    const brand = cars[brandId];
    const car = brand && brand.models && brand.models[modelId];
    return brand && car ? { ref, brandId, brand, modelId, car } : null;
  };
  const refFromHref = (href) => {
    const query = new URLSearchParams(String(href || "").split("?")[1] || "");
    const brandId = query.get("brand");
    const modelId = query.get("model");
    return brandId && modelId ? `${brandId}:${modelId}` : "";
  };
  const getDetailActionRow = () => {
    const detail = document.querySelector(".car-details");
    if (!detail) return null;
    let row = detail.querySelector(".car-action-row");
    if (!row) {
      row = document.createElement("div");
      row.className = "car-action-row";
      detail.prepend(row);
    }
    return row;
  };

  /* =========================================================
     FAVORITES — saved cars across model, featured & detail views
     ========================================================= */
  (function initFavorites() {
    try {
      const storageKey = "carelite-favorites";
      let favorites = readRefList(storageKey);

      const isFavorite = (ref) => favorites.includes(ref);
      const save = () => {
        localStorage.setItem(storageKey, JSON.stringify(favorites));
        document.dispatchEvent(new CustomEvent("carelite:favorites-changed"));
      };
      const updateButton = (button, ref) => {
        const active = isFavorite(ref);
        button.classList.toggle("active", active);
        button.setAttribute("aria-pressed", String(active));
        button.textContent = active ? "Saved" : "Save";
        button.setAttribute("aria-label", `${button.dataset.label || "Car"} ${active ? "saved" : "not saved"}`);
      };
      const addButton = (parent, ref, label) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "favorite-toggle";
        button.dataset.ref = ref;
        button.dataset.label = label;
        button.addEventListener("click", (event) => {
          event.preventDefault();
          event.stopPropagation();
          favorites = readRefList(storageKey);
          const index = favorites.indexOf(ref);
          if (index === -1) favorites.push(ref);
          else favorites.splice(index, 1);
          save();
        });
        updateButton(button, ref);
        parent.appendChild(button);
      };

      const syncAllFavoriteButtons = () => {
        favorites = readRefList(storageKey);
        document.querySelectorAll(".favorite-toggle[data-ref]").forEach((btn) => {
          updateButton(btn, btn.dataset.ref);
        });
      };

      const decorateCards = () => {
        document.querySelectorAll(".model-card").forEach((card) => {
          if (card.querySelector(".favorite-toggle")) return;
          const ref = refFromHref(card.getAttribute("href"));
          if (ref && resolveRef(ref)) addButton(card, ref, "Model");
        });
        document.querySelectorAll(".featured-car").forEach((card) => {
          if (card.querySelector(".favorite-toggle")) return;
          const link = card.querySelector("a[href]");
          const ref = refFromHref(link && link.getAttribute("href"));
          if (ref && resolveRef(ref)) addButton(card, ref, "Featured car");
        });
      };
      decorateCards();
      document.addEventListener("carelite:models-rendered", decorateCards);
      document.addEventListener("carelite:favorites-changed", syncAllFavoriteButtons);

      const actionRow = getDetailActionRow();
      if (actionRow) {
        const ref = refFromHref(window.location.search);
        if (ref && resolveRef(ref)) addButton(actionRow, ref, "Car");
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
     COMPARE — select up to 3 models from any page + floating bar
     ========================================================= */
  (function initCompareButtons() {
    try {
      const storageKey = "carelite-compare-selection";
      const onComparePage = Boolean(document.getElementById("compare-container"));
      let selected = readRefList(storageKey);

      const bar = document.createElement("div");
      bar.className = "compare-bar";
      bar.innerHTML = `
        <span class="compare-bar-label">Compare: <span id="compare-count">0</span> selected</span>
        <button type="button" class="compare-bar-clear">Clear</button>
        <a href="#" class="compare-bar-go btn">Compare Now</a>
      `;
      if (!onComparePage) document.body.appendChild(bar);
      const countEl = bar.querySelector("#compare-count");
      const goBtn = bar.querySelector(".compare-bar-go");
      const clearBtn = bar.querySelector(".compare-bar-clear");

      const updateCompareButtonVisual = (toggle, ref) => {
        const isSelected = selected.includes(ref);
        toggle.classList.toggle("active", isSelected);
        toggle.setAttribute("aria-pressed", String(isSelected));
        if (toggle.classList.contains("car-detail-compare")) {
          toggle.textContent = isSelected ? "In Compare" : "+ Compare";
        } else {
          toggle.innerHTML = isSelected ? "&#10003;" : '<span class="compare-glyph" aria-hidden="true"><i></i><i></i></span>';
        }
      };

      function syncCompareUI() {
        selected = readRefList(storageKey);
        if (!onComparePage) {
          countEl.textContent = selected.length;
          bar.classList.toggle("show", selected.length >= 2);
          goBtn.setAttribute("href", `compare.html?items=${selected.map(encodeURIComponent).join(",")}`);
        }
        document.querySelectorAll(".compare-toggle[data-ref]").forEach((t) => {
          updateCompareButtonVisual(t, t.dataset.ref);
        });
      }

      const toggleCompareRef = (ref) => {
        selected = readRefList(storageKey);
        const idx = selected.indexOf(ref);
        if (idx > -1) {
          selected.splice(idx, 1);
        } else {
          if (selected.length >= 3) {
            window.careliteToast?.("You can compare up to 3 models at once.");
            return false;
          }
          selected.push(ref);
        }
        localStorage.setItem(storageKey, JSON.stringify(selected));
        document.dispatchEvent(new CustomEvent("carelite:compare-changed"));
        return true;
      };

      window.careliteToggleCompare = toggleCompareRef;

      const attachCompareToggle = (parent, ref, isDetail = false) => {
        const toggle = document.createElement("button");
        toggle.type = "button";
        toggle.className = isDetail ? "compare-toggle car-detail-compare" : "compare-toggle";
        toggle.dataset.ref = ref;
        toggle.setAttribute("aria-label", "Add to compare");
        updateCompareButtonVisual(toggle, ref);
        toggle.addEventListener("click", (e) => {
          e.preventDefault();
          e.stopPropagation();
          toggleCompareRef(ref);
        });
        if (!isDetail) parent.style.position = "relative";
        parent.appendChild(toggle);
      };

      const decorateCompareCards = () => {
        document.querySelectorAll(".model-card").forEach((card) => {
          if (card.querySelector(".compare-toggle")) return;
          const ref = refFromHref(card.getAttribute("href"));
          if (ref && resolveRef(ref)) attachCompareToggle(card, ref);
        });
        document.querySelectorAll(".featured-car").forEach((card) => {
          if (card.querySelector(".compare-toggle")) return;
          const link = card.querySelector("a[href]");
          const ref = refFromHref(link && link.getAttribute("href"));
          if (ref && resolveRef(ref)) attachCompareToggle(card, ref);
        });
      };

      decorateCompareCards();
      document.addEventListener("carelite:models-rendered", decorateCompareCards);
      document.addEventListener("carelite:compare-changed", syncCompareUI);

      const actionRow = getDetailActionRow();
      if (actionRow) {
        const ref = refFromHref(window.location.search);
        if (ref && resolveRef(ref) && !actionRow.querySelector(".compare-toggle")) {
          attachCompareToggle(actionRow, ref, true);
        }
      }

      clearBtn.addEventListener("click", () => {
        localStorage.removeItem(storageKey);
        document.dispatchEvent(new CustomEvent("carelite:compare-changed"));
      });

      syncCompareUI();
    } catch (err) {
      console.warn("CarElite: compare buttons skipped -", err);
    }
  })();

  /* =========================================================
     SAVED GARAGE — cross-brand drawer accessible from navbar
     ========================================================= */
  (function initGarageDrawer() {
    try {
      const navLinks = document.querySelector(".nav-links");
      if (!navLinks || document.getElementById("ce-garage-drawer")) return;

      const favKey = "carelite-favorites";
      const compareKey = "carelite-compare-selection";

      const li = document.createElement("li");
      li.className = "ce-garage-nav-item";
      li.innerHTML = `<button type="button" class="ce-garage-btn" aria-haspopup="dialog" aria-controls="ce-garage-drawer">Garage <span class="ce-garage-count" hidden>0</span></button>`;
      const searchLi = document.getElementById("ce-search-wrap");
      if (searchLi) navLinks.insertBefore(li, searchLi);
      else navLinks.appendChild(li);

      const backdrop = document.createElement("div");
      backdrop.className = "ce-garage-backdrop";
      backdrop.id = "ce-garage-backdrop";
      backdrop.hidden = true;

      const drawer = document.createElement("aside");
      drawer.className = "ce-garage-drawer";
      drawer.id = "ce-garage-drawer";
      drawer.hidden = true;
      drawer.setAttribute("role", "dialog");
      drawer.setAttribute("aria-modal", "true");
      drawer.setAttribute("aria-label", "Saved Garage");
      drawer.innerHTML = `
        <div class="ce-garage-head">
          <div>
            <span class="eyebrow">Personal Collection</span>
            <h2>Saved Garage</h2>
          </div>
          <button type="button" class="ce-garage-close" aria-label="Close Saved Garage">&times;</button>
        </div>
        <div class="ce-garage-body" id="ce-garage-body"></div>
        <div class="ce-garage-foot" id="ce-garage-foot"></div>
      `;

      document.body.appendChild(backdrop);
      document.body.appendChild(drawer);

      const trigger = li.querySelector(".ce-garage-btn");
      const badge = li.querySelector(".ce-garage-count");
      const bodyEl = drawer.querySelector("#ce-garage-body");
      const footEl = drawer.querySelector("#ce-garage-foot");
      const closeBtn = drawer.querySelector(".ce-garage-close");
      let openerEl = null;

      const renderGarage = () => {
        const saved = readRefList(favKey).map(resolveRef).filter(Boolean);
        const compareList = readRefList(compareKey);
        badge.textContent = String(saved.length);
        badge.hidden = saved.length === 0;

        if (!saved.length) {
          bodyEl.innerHTML = `
            <div class="ce-garage-empty">
              <p>Your Saved Garage is empty.</p>
              <span>Tap the heart on any model or featured car to build your personal shortlist.</span>
              <a href="index.html#brands" class="btn ce-garage-browse">Explore Brands</a>
            </div>`;
          footEl.innerHTML = "";
          return;
        }

        bodyEl.innerHTML = saved.map(({ ref, brandId, brand, modelId, car }) => {
          const hp = (car.specifications || {}).horsepower;
          const inCompare = compareList.includes(ref);
          return `
            <div class="ce-garage-item" data-ref="${ref}">
              <a href="car.html?brand=${encodeURIComponent(brandId)}&model=${encodeURIComponent(modelId)}" class="ce-garage-thumb">
                <img src="${car.image}" alt="${brand.name} ${car.name}" loading="lazy">
              </a>
              <div class="ce-garage-meta">
                <span class="ce-garage-brand">${brand.name}${hp ? ` &middot; ${hp} HP` : ""}</span>
                <a href="car.html?brand=${encodeURIComponent(brandId)}&model=${encodeURIComponent(modelId)}" class="ce-garage-name">${car.name}</a>
                <div class="ce-garage-actions">
                  <button type="button" class="ce-garage-compare ${inCompare ? "active" : ""}" data-ref="${ref}">${inCompare ? "In Compare" : "+ Compare"}</button>
                  <button type="button" class="ce-garage-remove" data-ref="${ref}" aria-label="Remove ${car.name} from Saved Garage">Remove</button>
                </div>
              </div>
            </div>`;
        }).join("");

        const compareRefs = saved.slice(0, 3).map((item) => item.ref);
        footEl.innerHTML = `
          ${compareRefs.length >= 2
            ? `<a href="compare.html?items=${compareRefs.map(encodeURIComponent).join(",")}" class="btn ce-garage-compare-all">Compare Top ${compareRefs.length}</a>`
            : `<span class="ce-garage-hint">Save 1 more car to compare side by side</span>`}
          <button type="button" class="compare-bar-clear ce-garage-clear">Clear Garage</button>
        `;

        bodyEl.querySelectorAll(".ce-garage-compare").forEach((btn) => {
          btn.addEventListener("click", () => {
            window.careliteToggleCompare?.(btn.dataset.ref);
          });
        });
        bodyEl.querySelectorAll(".ce-garage-remove").forEach((btn) => {
          btn.addEventListener("click", () => {
            const next = readRefList(favKey).filter((ref) => ref !== btn.dataset.ref);
            localStorage.setItem(favKey, JSON.stringify(next));
            document.dispatchEvent(new CustomEvent("carelite:favorites-changed"));
          });
        });
        footEl.querySelector(".ce-garage-clear")?.addEventListener("click", () => {
          localStorage.removeItem(favKey);
          document.dispatchEvent(new CustomEvent("carelite:favorites-changed"));
        });
      };

      const openGarage = () => {
        openerEl = document.activeElement;
        renderGarage();
        backdrop.hidden = false;
        drawer.hidden = false;
        requestAnimationFrame(() => {
          backdrop.classList.add("open");
          drawer.classList.add("open");
        });
        document.body.classList.add("ce-modal-open");
        closeBtn.focus();
      };

      const closeGarage = () => {
        if (drawer.hidden) return;
        backdrop.classList.remove("open");
        drawer.classList.remove("open");
        backdrop.hidden = true;
        drawer.hidden = true;
        document.body.classList.remove("ce-modal-open");
        if (openerEl && typeof openerEl.focus === "function") openerEl.focus();
      };

      trigger.addEventListener("click", openGarage);
      closeBtn.addEventListener("click", closeGarage);
      backdrop.addEventListener("click", closeGarage);
      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !drawer.hidden) closeGarage();
      });
      document.addEventListener("carelite:favorites-changed", renderGarage);
      document.addEventListener("carelite:compare-changed", renderGarage);

      renderGarage();
    } catch (err) {
      console.warn("CarElite: garage drawer skipped -", err);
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
