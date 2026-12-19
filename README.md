![Bootstrap v6](https://img.shields.io/badge/Bootstrap-v6.0.0--alpha.1-7952B3)
![Responsive](https://img.shields.io/badge/Responsive-Desktop%20%7C%20Tablet%20%7C%20Mobile-bd5a28)
![Accessibility](https://img.shields.io/badge/WCAG-AA%20%2F%20AAA-197a4b)

# Cawfy Roasters — Landing Page

A warm, editorial coffee roaster & café landing page built on **Bootstrap v6 (`v6.0.0-alpha.1`)**, native `<dialog>` drawers and modals, modern CSS custom properties, and zero-dependency ES module JavaScript.

## Live Demo

- **[Visit demo on GitHub Pages](https://adhir2099.github.io/cawfy-bootstrap5-landingpage/)**

## Highlights

- **Bootstrap v6 Native Architecture**: Uses Bootstrap v6 prefix breakpoints (`md:col-*`, `lg:col-*`, `xl:col-*`), container-query responsive navigation (`lg:navbar-expand`), offcanvas `<dialog class="drawer drawer-end">`, and modal `<dialog class="dialog">` components.
- **Fast First Paint & Crisp Assets**: Inline SVG icon sprite (zero icon-font requests or FOIT), optimized WebP editorial photography matched to intrinsic aspect ratios, instant above-the-fold Hero LCP rendering, and zero-FOUC light/dark theme initialization.
- **Interactive Flows**: Full seasonal menu modal with pickup-order handoff, interactive journal reader modal for brewing guides and origin notes, and accessible form validation.
- **Accessible Light & Dark Themes**: Synchronized `data-theme` and `data-bs-theme` attributes, `prefers-color-scheme` support, `prefers-reduced-motion` safeguards, and WCAG AA/AAA contrast ratios.

## Project Structure

```text
├── index.html                      # Semantic markup, SVG sprite, Drawer & Dialogs
└── assets/
    ├── css/
    │   ├── bootstrap.min.css       # Bootstrap v6.0.0-alpha.1 stylesheet
    │   └── custom.css              # Design tokens, editorial layout & responsive rules
    ├── img/                        # Optimized WebP photography + SVG/PNG favicons
    └── js/
        ├── bootstrap.bundle.min.js # Bootstrap v6.0.0-alpha.1 ES module bundle
        └── scripts.js              # ES module controller (theme, drawer, dialogs, form)
```

## Running Locally

Because Bootstrap v6 uses native ES modules (`<script type="module">`), serve the folder over a local HTTP server rather than opening `index.html` via `file://`:

```bash
python -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feat/your-feature`
3. Commit your changes: `git commit -m "Add your feature"`
4. Push to your branch: `git push origin feat/your-feature`
5. Open a Pull Request

---

Created with ☕❤️ by [Adhir2099](https://github.com/adhir2099)
