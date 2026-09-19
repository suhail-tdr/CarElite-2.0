# CarElite

CarElite is a static luxury-car showcase. It presents automotive brands,
model collections, detailed vehicle pages, and a small demo authentication
flow in a responsive showroom-style interface.

The catalog is data-driven: shared templates render brand and model pages from
one JavaScript data file, so adding a vehicle does not require creating another
HTML page.

## Highlights

- Browse a catalog of 21 brands and 126 models.
- Open reusable brand pages with model search and sorting by name or horsepower.
- Explore individual car pages with galleries, highlights, specifications, and
  feature lists.
- Use responsive navigation, scroll reveals, scroll progress, and image
  fallbacks on supported browsers.
- Shareable query-string URLs work on any static host.
- Login, registration, and contact forms are front-end demos and do not send
  data to a server.

## Project structure

```text
.
├── index.html                 Homepage, brand directory, and featured models
├── brand.html                 Reusable brand listing template
├── car.html                   Reusable vehicle details template
├── login.html                 Demo login form
├── register.html              Demo registration form
├── compare.html               Comparison page
├── css/
│   └── style.css              Shared styles and responsive layout rules
└── js/
    ├── data.js                Brand and model catalog
    ├── main.js                Shared interactions and progressive enhancement
    ├── brand.js               Brand lookup, filtering, and sorting
    ├── car.js                 Vehicle lookup and detail rendering
    ├── features.js            Additional catalog/page behavior
    ├── more-brands.js         Additional brand data or page behavior
    ├── more-models.js         Additional model data or page behavior
    └── even-more-models.js    Additional model data or page behavior
```

## Run locally

The project has no build step and no dependency installation. Because the
pages load JavaScript and remote images, use a local HTTP server instead of
opening the files directly from `file://`.

From the project directory, run one of these commands:

```powershell
# Python
py -m http.server 8000

# Node.js, if installed
npx serve .
```

Then open `http://localhost:8000` (or the URL printed by `serve`). Stop the
server with `Ctrl+C`.

## URL patterns

Brand and vehicle pages use query parameters rather than one HTML file per
entry:

```text
brand.html?brand=bmw
car.html?brand=bmw&model=m5
```

The values are slugs defined as keys in `js/data.js`. Unknown or missing
values render a friendly not-found state with a link back to the catalog.

## Catalog data

`js/data.js` exposes a `cars` object keyed by brand slug. Each brand contains a
name, tagline, logo, and a `models` object. A model normally contains an image,
optional gallery images, a description, normalized specifications, and
highlights. Optional `keyFeatures` and `featuresList` fields provide richer
content for models that have it.

Example:

```js
cars.bmw.models.m3 = {
  name: "M3",
  image: "https://example.com/m3.jpg",
  gallery: ["https://example.com/m3.jpg"],
  description: "A high-performance sports sedan.",
  specifications: {
    engine: "3.0L inline-six turbo",
    horsepower: "473",
    drivetrain: "Rear-wheel drive"
  },
  highlights: [
    "473 HP inline-six engine",
    "Driver-focused chassis",
    "Performance-oriented interior"
  ]
};
```

Add a brand under `cars` and a model under that brand's `models` object. The
existing templates will pick them up automatically. Keep image URLs reachable
from the browser; the catalog currently references externally hosted images
instead of a local image directory.

## Forms and data boundaries

The login and registration forms intentionally prevent submission and display
a demo message. The contact form resets after displaying a confirmation. No
accounts, credentials, messages, or other form data are persisted. A backend
or form service must be connected before using these flows in production.

## Browser notes

The site is plain HTML, CSS, and JavaScript with no framework or bundler. The
core catalog works without a build tool. Modern browser support is recommended
for `URLSearchParams`, `IntersectionObserver`, responsive CSS, and native
lazy-loaded images. External image hosts may apply their own availability,
hotlinking, or rate-limit policies; the shared image fallback prevents broken
image icons when a source cannot be loaded.

## Maintenance checklist

When changing the catalog:

1. Update the relevant entry in `js/data.js`.
2. Verify its brand and vehicle URLs in a browser.
3. Check the not-found state by removing or misspelling a query parameter.
4. Test the homepage, brand filter, vehicle gallery, and mobile navigation.

When adding a new page, include `css/style.css` and `js/main.js` so it keeps
the shared visual system and baseline interactions.
