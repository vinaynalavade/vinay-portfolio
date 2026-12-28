# Vinay Nalavade — QA Engineer Portfolio

Multi-page personal portfolio website built with vanilla HTML, CSS, and JavaScript. Designed in a minimal, editorial layout with warm neutral paper tones, deep charcoal typography, and a single forest-green accent.

- **Live Website:** [https://vinaynalavade.netlify.app/](https://vinaynalavade.netlify.app/)
- **GitHub Pages Mirror:** [https://vinaynalavade.github.io/vinay-portfolio/](https://vinaynalavade.github.io/vinay-portfolio/)
- **Repository:** [https://github.com/vinaynalavade/vinay-portfolio](https://github.com/vinaynalavade/vinay-portfolio)

---

## About Me

I am a **Quality Analyst at Simplify Healthcare** (joined 21 December 2026) with nearly 4 years of QA engineering experience across banking, insurance, and retail e-commerce web applications. My work combines manual testing, Selenium WebDriver automation with Java, REST API checks in Postman, SQL data validation, and Python-based data reconciliation.

---

## Site Architecture

This portfolio is organized into six dedicated pages sharing a single global navigation bar, footer, stylesheet, and lightweight JavaScript file:

| Page | File | Purpose |
| :--- | :--- | :--- |
| Home | `index.html` | Minimal overview, current role at Simplify Healthcare, and previews of each section |
| Experience | `experience.html` | Complete career timeline starting with Simplify Healthcare |
| Work | `work.html` | Detailed case studies (LOS, Commission Validation, E-Commerce OMS, Selenium Framework) |
| Skills | `skills.html` | Structured typographic index of verified tools and capabilities |
| Education | `education.html` | Academic degrees (B.Tech, Diploma) and testing certifications |
| Independent Projects | `projects.html` | Personal software work outside employment (Leaf Android expense tracker) |
| 404 | `404.html` | Custom fallback page matching the global layout |

---

## Technical Details

- **HTML5:** Semantic landmarks, Open Graph / Twitter metadata, Schema.org `Person` JSON-LD, canonical URLs, `sitemap.xml`, and `robots.txt`.
- **CSS3:** Custom properties for warm light (default) and optional obsidian dark themes, responsive 12-column editorial grid, `@view-transition` cross-document fade support, and `prefers-reduced-motion` handling.
- **Typography:** `Manrope` (display, UI, body) and `JetBrains Mono` (indices, dates, micro-labels).
- **JavaScript:** Sticky scroll header state, accessible mobile drawer with Escape/Tab focus handling, theme persistence via `localStorage`, subtle `IntersectionObserver` scroll reveals, case-study index scroll spy, and one-click copy-email feedback.
- **Dependencies:** None (no build step, bundler, or frontend framework).

---

## Repository Structure

```text
vinay-portfolio/
├── assets/
│   └── vinay-profile.jpg
├── 404.html
├── education.html
├── experience.html
├── favicon-dark.svg
├── favicon-light.svg
├── index.html
├── projects.html
├── README.md
├── robots.txt
├── script.js
├── sitemap.xml
├── skills.html
├── style.css
├── VinayNalavade_Resume.pdf
└── work.html
```

---

## Running Locally

Open `index.html` directly in a browser, or run a simple local static server:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

---

## Contact

- **Email:** [vinaynalavade0704@gmail.com](mailto:vinaynalavade0704@gmail.com)
- **LinkedIn:** [linkedin.com/in/vinaynalavade](https://www.linkedin.com/in/vinaynalavade/)
- **GitHub:** [github.com/vinaynalavade](https://github.com/vinaynalavade)
- **Phone:** +91 93593 45433
- **Location:** Pune, Maharashtra, India

&copy; 2026 Vinay Nalavade.
