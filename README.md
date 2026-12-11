# CarElite

CarElite is a static luxury-car showcase featuring a showroom interface, a
data-driven vehicle catalog, interactive performance gauges, a cross-brand Saved
Garage drawer, and side-by-side vehicle comparison.

Shared templates render brand and vehicle pages directly from JavaScript catalog
files (`js/data.js` plus modular extension scripts), so adding a brand or model
does not require creating extra HTML files.

## Highlights

- Browse **24 automotive brands** and **199 car models**, each backed by a
  4-view gallery (`Front`, `Back`, `Side`, `Interior`) and specification data.
- Explore full-bleed `16:10` brand, featured, and model cards with compact
  translucent name bars and hover tagline reveals.
- Use reusable [brand.html](brand.html) pages with live model search, sorting
  by featured/name/horsepower, and a `Saved only` filter.
- Inspect individual vehicles on [car.html](car.html) with:
  - 4-angle thumbnail gallery and a **full-screen lightbox** (`←`/`→`/`Esc`
    keyboard navigation).
  - Scroll-triggered & click-to-replay **horsepower gauge sweep** (`0` → full
    scale → target HP) with synchronized highlight animations.
  - Normalized performance metrics, overview specs, and feature checklists.
- Save favorite cars across any brand in the **Saved Garage** slide-over drawer
  accessible from the navigation bar, and compare up to **3 vehicles** side by
  side on [compare.html](compare.html) from featured cards, brand grids, the
  Garage drawer, or car detail pages.
- Search across all brands and models directly from the navigation bar.
- Sign in or create a local profile via [login.html](login.html) and
  [register.html](register.html), and submit enquiries on `#contact` for an
  instant reference confirmation card (stored client-side in browser storage;
  no backend server required).

## Project structure

```text
.
├── index.html                 Homepage, stats bar, brand directory, featured cars, contact form
├── brand.html                 Reusable brand catalog template (filter, sort, saved filter)
├── car.html                   Reusable vehicle detail template (gallery, lightbox, gauge, specs)
├── compare.html               Side-by-side specification comparison table (up to 3 models)
├── login.html                 Member sign-in form
├── register.html              Member registration form
├── css/
│   └── style.css              Design tokens, responsive layouts, overlays, lightbox, and drawer styles
└── js/
    ├── data.js                Base `cars` catalog (brands, models, specs, galleries)
    ├── more-models.js         Additional models merged into existing brands
    ├── even-more-models.js    Extended model lineup additions
    ├── more-brands.js         Additional automotive marques and models
    ├── brand.js               Brand page lookup, filtering, sorting, and model card rendering
    ├── car.js                 Vehicle detail rendering, gauge sweep animation, and lightbox
    ├── features.js            Nav search, stats bar, Saved Garage drawer, favorites & compare logic
    └── main.js                Mobile nav, tilt/scroll reveals, member auth state, enquiry summary, fallback images
```

## Run locally

The project has no build step and no package installation. Because pages load
JavaScript modules and remote images, serve it over a local HTTP server instead
of opening HTML files via `file://`.

From the project directory:

```powershell
# Python
py -m http.server 8000

# Node.js
npx serve .
```

Open `http://localhost:8000` (or the port printed by `serve`). Stop the server
with `Ctrl+C`.

## URL patterns

Brand, vehicle, and comparison pages use query parameters rather than static
per-model HTML files:

```text
brand.html?brand=bmw
car.html?brand=bmw&model=m5
compare.html?items=benz%3Aamg-gtr,bmw%3Am5
```

Slugs correspond to keys in the `cars` object. Unknown or missing slugs display a
friendly not-found state with navigation back to the catalog.

## Catalog data

`js/data.js` initializes `cars`, keyed by brand slug, and the companion scripts
(`js/more-models.js`, `js/even-more-models.js`, `js/more-brands.js`) append
additional brands and models. Each brand defines `name`, `tagline`, `logo`, and
`models`. Each model includes:

- `name`, `image`, and `gallery` (`[Front, Back, Side, Interior]`)
- `description` and `highlights`
- `specifications` (normalized fields such as `engine`, `horsepower`, `torque`,
  `transmission`, `drivetrain`, `topSpeed`, `acceleration`, `fuelType`, `seating`)
- Optional `keyFeatures` and `featuresList`

Example:

```js
cars.bmw.models.m3 = {
  name: "M3",
  image: "https://example.com/m3-front.jpg",
  gallery: [
    "https://example.com/m3-front.jpg",
    "https://example.com/m3-back.jpg",
    "https://example.com/m3-side.jpg",
    "https://example.com/m3-interior.jpg"
  ],
  description: "A high-performance sports sedan.",
  specifications: {
    engine: "3.0L twin-turbo inline-six",
    horsepower: "473",
    drivetrain: "Rear-wheel drive"
  },
  highlights: [
    "473 HP twin-turbo inline-six",
    "Driver-focused M chassis",
    "Performance-oriented interior"
  ]
};
```

## Client storage & data boundaries

CarElite runs entirely in the browser without a backend server:

- **Saved Garage**: `localStorage["carelite-favorites"]`
- **Compare Queue**: `localStorage["carelite-compare-selection"]`
- **Member Accounts & Session**: `localStorage["carelite-accounts"]` and
  `localStorage["carelite-user"]` (or `sessionStorage["carelite-user"]` when
  *Remember me* is unchecked)
- **Enquiry Form**: Validates and displays an inline confirmation summary with a
  generated reference ID without transmitting data to a remote server.

A real authentication API and mail/CRM backend should replace these client-side
flows before production deployment.

## Browser notes

Built with plain HTML, CSS, and vanilla JavaScript. A modern browser supporting
`URLSearchParams`, `IntersectionObserver`, CSS `aspect-ratio` / `backdrop-filter`,
and native lazy-loaded images is recommended. Remote image hosts enforce their
own availability/hotlink rules; `js/main.js` attaches an inline SVG fallback so
failed loads never show broken image icons.

## Maintenance checklist

When updating the catalog or UI:

1. Edit the relevant entry in `js/data.js` (or its companion data files) and
   provide 4 distinct gallery angles (`Front`, `Back`, `Side`, `Interior`).
2. Verify `index.html`, `brand.html?brand=<slug>`, `car.html?brand=<slug>&model=<slug>`,
   and `compare.html` in a browser.
3. Check the not-found fallback by passing an invalid `brand` or `model` query.
4. Test the lightbox, Saved Garage drawer, Compare bar, member login/register
   state, and responsive mobile navigation.

When adding a new page, include `css/style.css` alongside `js/features.js` and
`js/main.js` (plus the catalog scripts where `cars` data is needed) to preserve
shared navigation, theme tokens, and interactive state.
