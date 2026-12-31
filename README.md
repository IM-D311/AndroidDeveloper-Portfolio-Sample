<div align="center">

# 📱 Android Developer Portfolio

**A polished, single-page portfolio for Android developers — plain HTML, CSS & JavaScript, zero dependencies.**

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-323330?style=for-the-badge&logo=javascript&logoColor=F7DF1E)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

![Dependencies: None](https://img.shields.io/badge/Dependencies-None-131813?style=for-the-badge&labelColor=1E7B4D)
![Build Step: None](https://img.shields.io/badge/Build_Step-None-131813?style=for-the-badge&labelColor=1E7B4D)
![Layout: Responsive](https://img.shields.io/badge/Layout-Responsive-131813?style=for-the-badge&labelColor=1E7B4D)
![Theme: Light & Dark](https://img.shields.io/badge/Theme-Light_%26_Dark-131813?style=for-the-badge&labelColor=1E7B4D)
![Accessibility: Keyboard + ARIA](https://img.shields.io/badge/Accessibility-Keyboard_%2B_ARIA-131813?style=for-the-badge&labelColor=1E7B4D)
![Fonts: Self-Hosted](https://img.shields.io/badge/Fonts-Self--Hosted-131813?style=for-the-badge&labelColor=1E7B4D)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/screenshots/hero-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="assets/screenshots/hero-light.webp">
  <img src="assets/screenshots/hero-light.webp" alt="Portfolio hero section in the light theme showing the headline 'Hi, I'm Alex. I build Android apps that feel effortless.' next to a CSS-built phone mockup of the Pulse habit tracker." width="100%">
</picture>

</div>

> [!IMPORTANT]
> **Placeholder content:** The identity **Alex Morgan**, brand `alex.dev`, email `hello@alexmorgan.dev`, social links, projects, metrics, ratings, and case studies are **sample placeholders**. Replace them with your own details before publishing — see [Customizing the Site](#-customizing-the-site).

---

## 📖 Table of Contents

- [✨ Highlights](#-highlights)
- [📸 Screenshots](#-screenshots)
- [⚡ Quick Start](#-quick-start)
- [🧩 What's Inside](#-whats-inside)
- [📂 Project Structure](#-project-structure)
- [🎨 Customizing the Site](#-customizing-the-site)
- [🌐 Browser Support](#-browser-support)
- [🚀 Deploying](#-deploying)
- [🙌 Credits](#-credits)
- [📄 License](#-license)

---

## ✨ Highlights

| | Highlight | What it does |
| :---: | :--- | :--- |
| 🎯 | **Hero** | Oversized editorial headline, availability badge, CSS-built Android phone mockup, floating Kotlin snippet, rating and "Jetpack Compose" chips, and key facts. |
| 🎞️ | **Tech marquee** | Infinite scrolling strip of tools (Coroutines & Flow, Clean Architecture, Material 3, Room, Hilt, Retrofit…). Pauses on hover and respects reduced motion. |
| 💼 | **Selected work** | Three sample project cards with CSS-crafted phone mockups: **Pulse** (habit tracker, featured), **Spendly** (expense tracker), and **Sift** (read-it-later). |
| 🔎 | **Category filters** | All / Jetpack Compose / Open source, with live counts, animated re-entry, and a screen-reader status message. |
| 🗂️ | **Case-study dialogs** | Native `<dialog>` modals populated from a single data object in `script.js`. Accessible focus handling, Escape / backdrop close, and "Discuss a project like this" jumps to the contact form. |
| 🧱 | **Skills bento** | Five-card grid: languages & UI, architecture flow, libraries, tooling & delivery, and a "currently exploring" card. |
| 👤 | **About** | Short bio, three highlight bullets, and a syntax-highlighted `Developer.kt` window. |
| ✉️ | **Contact** | Green panel with email link, copy-email button + toast, social buttons, and a validated message form that composes a `mailto:` email. |
| 🌗 | **Theme** | Light and dark themes, follows `prefers-color-scheme` by default, and remembers manual choice in `localStorage` (`portfolio-theme`). |
| 📐 | **Responsive** | Fluid layouts from small phones (~320 px) up to wide desktops, with a dropdown mobile menu below 880 px. |
| ♿ | **Accessibility** | Skip link, visible focus rings, semantic landmarks, ARIA labels and live regions, keyboard-friendly menu, dialog and filters, `prefers-reduced-motion` support, and content is never hidden when JavaScript is disabled. |
| ⚡ | **Performance** | No external requests, no images to download (all visuals are CSS/SVG), three small self-hosted font files, and tiny inline SVG icons. |

---

## 📸 Screenshots

*Click any preview to open it full size.*

| Selected work | Case-study dialog |
| :---: | :---: |
| [![Selected work section with Pulse project card and category filters in the light theme](assets/screenshots/work-light.webp)](assets/screenshots/work-light.webp) | [![Pulse case-study dialog open over a dimmed page in the light theme](assets/screenshots/casestudy-light.webp)](assets/screenshots/casestudy-light.webp) |
| *Filterable project cards with CSS-built phone mockups* | *Native dialog with challenge, approach, outcomes, and stack* |

| Skills & toolkit (dark theme) | Contact panel |
| :---: | :---: |
| [![Skills bento grid with architecture flow and tooling chips in the dark theme](assets/screenshots/skills-dark.webp)](assets/screenshots/skills-dark.webp) | [![Green contact panel with email copy button, social links, and validated message form](assets/screenshots/contact-light.webp)](assets/screenshots/contact-light.webp) |
| *Five-card skills bento with an architecture flow diagram* | *Copy-email button, social buttons, and a validated contact form* |

<div align="center">

  <a href="assets/screenshots/mobile-light.webp">
    <img src="assets/screenshots/mobile-light.webp" width="280" alt="Mobile hero view of the portfolio in the light theme">
  </a>

  <br>

  <sub><b>📱 Mobile-ready</b> — fluid layout with a dropdown menu below 880 px</sub>

</div>

---

## ⚡ Quick Start

No installation and no build step — pick whichever option you prefer.

### 🔧 Option A — Local server (recommended)

```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/<your-repo>.git
cd <your-repo>

# 2. Serve the site locally
python -m http.server 4173
```

Then open **http://localhost:4173** in your browser.

### 📄 Option B — Open the file directly

Double-click `index.html`. Everything works from the file system, including the self-hosted fonts, theme toggle, filters, case-study dialogs, and form validation.

> [!NOTE]
> On `file://`, copy-to-clipboard may fall back to a toast message depending on browser permissions; it works normally over `http://localhost` or HTTPS.

> [!TIP]
> Any static server works — `npx serve`, VS Code Live Server, etc.

---

## 🧩 What's Inside

| Feature | Details |
| :--- | :--- |
| 🎯 **Hero** | Oversized editorial headline, availability badge, CSS-built Android phone mockup, floating Kotlin snippet, rating and "Jetpack Compose" chips, key facts. |
| 🎞️ **Tech marquee** | Infinite scrolling strip of tools (Coroutines & Flow, Clean Architecture, Material 3, Room, Hilt, Retrofit…). Pauses on hover and respects reduced-motion. |
| 💼 **Selected work** | Three sample project cards with CSS-crafted phone mockups: **Pulse** (habit tracker, featured), **Spendly** (expense tracker), **Sift** (read-it-later). |
| 🔎 **Category filters** | All / Jetpack Compose / Open source, with live counts, an animated re-entry, and a screen-reader status message. |
| 🗂️ **Case-study dialogs** | Native `<dialog>` modals populated from a single data object in `script.js`. Accessible focus handling, Escape / backdrop close, "Discuss a project like this" jumps to the contact form. |
| 🧱 **Skills bento** | Five-card grid: languages & UI, architecture flow, libraries, tooling & delivery, and a "currently exploring" card. |
| 👤 **About** | Short bio, three highlight bullets, and a syntax-highlighted `Developer.kt` window. |
| ✉️ **Contact** | Green panel with email link, copy-email button + toast, social buttons, and a validated message form that composes a `mailto:` email. |
| 🌗 **Theme** | Light and dark themes, follows `prefers-color-scheme` by default, remembers manual choice in `localStorage` (`portfolio-theme`). |
| 📐 **Responsive** | Fluid layouts from small phones (~320 px) up to wide desktops, with a dropdown mobile menu below 880 px. |
| ♿ **Accessibility** | Skip link, visible focus rings, semantic landmarks, ARIA labels and live regions, keyboard-friendly menu, dialog and filters, `prefers-reduced-motion` support, and content is never hidden when JavaScript is disabled. |
| ⚡ **Performance** | No external requests, no images to download (all visuals are CSS/SVG), three small self-hosted font files, tiny inline SVG icons. |

---

## 📂 Project Structure

```text
.
├── index.html                  # All page content, inline theme boot script, dialog shell
├── styles.css                  # Design tokens, layout, components, responsive rules, motion preferences
├── script.js                   # Theme, navigation, reveal animations, filters, dialogs, form, copy email
├── favicon.svg                 # Green rounded-square code mark
├── README.md                   # This file
├── .gitignore                  # Ignores OS, editor, log, and dependency clutter
├── .gitattributes              # Normalizes text line endings for Git
└── assets/
    ├── fonts/
    │   ├── bricolage-grotesque-latin.woff2   # Display font (self-hosted)
    │   ├── dm-sans-latin.woff2               # Body font (self-hosted)
    │   ├── jetbrains-mono-latin.woff2        # Mono font (self-hosted)
    │   ├── OFL-BricolageGrotesque.txt        # Font license (SIL OFL 1.1)
    │   ├── OFL-DMSans.txt                    # Font license (SIL OFL 1.1)
    │   └── OFL-JetBrainsMono.txt             # Font license (SIL OFL 1.1)
    └── screenshots/                          # README preview images (not used by the site itself)
        ├── hero-light.webp                   # Hero — light theme
        ├── hero-dark.webp                    # Hero — dark theme
        ├── work-light.webp                   # Selected work section
        ├── casestudy-light.webp              # Pulse case-study dialog
        ├── skills-dark.webp                  # Skills bento — dark theme
        ├── contact-light.webp                # Contact panel
        └── mobile-light.webp                 # Mobile hero view
```

---

## 🎨 Customizing the Site

Everything is plain text and well commented — open the files in any editor.

### 1. 🧑‍💻 Identity, brand & contact details

Search for these placeholder strings across `index.html` and `script.js` and replace them:

| Placeholder | Where it appears |
| :--- | :--- |
| `Alex Morgan` | Page title, meta/OG tags, brand `aria-label`, hero intro, skills/about copy, code window, contact panel, footer, dialog data, README, and README screenshots. |
| `alex.dev` | Header and footer wordmark (`alex<span>.dev</span>`). |
| `hello@alexmorgan.dev` | Contact email link, copy button `data-email`, contact form's `mailto:` in `script.js`, README, and README screenshots. |
| `https://github.com/` | Header/footer social links, project card "Source code" links, and `link` fields in `projectDetails` in `script.js`. |
| `https://www.linkedin.com/` | Contact social buttons. |
| `favicon.svg` | Standalone favicon file — edit its colors and code glyph directly. |

**Important:** the contact form builds a `mailto:` address in `script.js` (search for `mailto:hello@alexmorgan.dev`), so update it there too. Also update the "Alex" greeting and `Developer.kt` code window if you change your name.

> [!TIP]
> The previews in `assets/screenshots/` were captured from the sample content. After personalizing the site, replace them with fresh screenshots (keeping the same file names works best) or remove the Screenshots section from this README.

### 2. 🔖 Meta tags & sharing

In `index.html`, update:

- `<title>` and `<meta name="description">`
- `meta name="author"`
- Open Graph tags (`og:title`, `og:description`, `og:locale`)
- `meta name="theme-color"` — the inline boot script in `<head>` overwrites this at runtime for dark mode; keep `#0D120F` (dark) / `#F3F1E9` (light) in sync if you change the theme colors.

Optional: add an `og:image` (1200×630 PNG/JPG) and `og:url` once you have a live domain and preview image.

### 3. 📁 Projects & case studies

- **Cards and filters** live in `index.html` inside `<article class="project-card" data-project-card data-categories="...">`. Use space-separated category keys that match the filter buttons (`compose`, `opensource`). Update the filter button counts (`.filter-count`) and `#filter-status` fallback text to match.
- **Case-study dialogs** are stored in the `projectDetails` object near the top of the dialog section in `script.js`. Each key (`pulse`, `spendly`, `sift`) must match the `data-project` attribute on the card's "View case study" button. Edit the summary, challenge, approach, outcomes, stack, and source-code link there.
- **Filter labels** are mapped in `filterNames` in `script.js`. If you add a new category, add its button in `index.html` with a matching `data-filter`, add the category key to the card's `data-categories`, and add a label in `filterNames`.
- The phone mockups inside the project visuals are decorative HTML/CSS in `index.html`; keep their `aria-hidden="true"` wrappers so screen readers skip them.

### 4. 🎨 Colors, fonts & spacing

All global design tokens live at the top of `styles.css`:

```css
:root {
  --bg: #f3f1e9;           /* warm cream page background */
  --surface: #fbfaf5;      /* cards */
  --ink: #131813;          /* headline / body text */
  --accent: #3ddc84;       /* Android green */
  --font-display: "Bricolage Grotesque", ...;
  --font-body: "DM Sans", ...;
  --font-mono: "JetBrains Mono", ...;
}
[data-theme="dark"] {
  --bg: #0d120f;
  ...
}
```

Change the accent by editing `--accent`, `--accent-deep`, `--accent-soft`, and the literal `#3ddc84` values (safe-area highlights, chips, status dots, and the contact panel background). The butter (`#f5d36c`) and periwinkle (`#c4ceff`) card accents are defined alongside the components that use them.

To swap fonts, replace the `.woff2` files in `assets/fonts/` and update the `@font-face` rules at the top of `styles.css`.

### 5. 📝 Copy & stats

Edit the text directly in `index.html`: hero headline and facts, project metrics, skills chips, about bio and code sample, contact panel copy, and footer note. The footer year is filled in automatically by `script.js`.

### 6. 📬 Contact form behavior

The form does **not** send data anywhere by itself. On submit it validates the fields in the browser and opens the visitor's default email app with a pre-filled message to your address. If you prefer a real form backend, replace the `contactForm.addEventListener('submit', ...)` handler in `script.js` with a `fetch()` call to your provider (Formspree, Basin, Netlify Forms, etc.). Remember to update the privacy/expectation note under the button if the behavior changes.

---

## 🌐 Browser Support

- ✅ **Tested** in current Chromium-based browsers at viewports from **320 px to 1920 px**.
- 🧱 **Modern CSS:** custom properties, `clamp()`, `color-scheme`, and logical properties.
- 🪟 **Native APIs:** `<dialog>` and `IntersectionObserver`. In browsers without `<dialog>` support, the case-study buttons do nothing; all other content remains usable.
- 🛟 **Graceful degradation:** without JavaScript (or without `IntersectionObserver`), content is shown immediately without reveal animations, and a `<noscript>` fallback keeps the header and section links usable.

---

## 🚀 Deploying

The site is fully static, so any of these work without a build command:

| Host | Build command | Output / publish directory |
| :--- | :---: | :---: |
| 🐙 **GitHub Pages** | — | `/ (root)` |
| 🟢 **Netlify** | *leave empty* | `.` |
| ▲ **Vercel** | *leave empty* | `.` (Other preset) |
| ☁️ **Any static host** | — | upload folder contents |

### 🐙 GitHub Pages

1. Create a repository (for example `yourname.github.io`, or any repo name for a project site).
2. Push the contents of this folder (`index.html` at the repository root).
3. In GitHub: **Settings → Pages → Build and deployment → Deploy from a branch**, choose `main` and `/ (root)`, then save.
4. Your site is published at `https://<username>.github.io/` or `https://<username>.github.io/<repo>/`.

### 🟢 Netlify

- Drag and drop this folder onto the Netlify dashboard, or connect the Git repository with **Build command: (leave empty)** and **Publish directory: `.`**.

### ▲ Vercel

- Import the Git repository, choose the **Other** framework preset, leave build/output settings empty (or output directory `.`), and deploy.

### 🌍 Any static host

- Upload the folder to Cloudflare Pages, Firebase Hosting, S3 + CloudFront, or traditional shared hosting. No server-side runtime is required.

> [!WARNING]
> Before going live, double-check that you have replaced every placeholder, updated the meta/OG tags, and set your real email and social URLs.

---

## 🙌 Credits

- 🔤 **Fonts:** Bricolage Grotesque, DM Sans, and JetBrains Mono via Google Fonts, redistributed under the SIL Open Font License (self-hosted `.woff2` files).
- 🎨 **Design and code:** Written from scratch for this portfolio. All phone mockups, icons, and illustrations are original CSS/SVG — no external images, icon packs, or UI libraries.
- 🖼️ **README previews:** Captured from the live site in headless Chrome.

---

## 📄 License

Personalize and use freely for your own portfolio. Replace the sample content before publishing.

---

<div align="center">

<sub><a href="#-android-developer-portfolio">⬆ Back to top</a></sub>

</div>
