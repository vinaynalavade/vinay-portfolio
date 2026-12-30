# Vinay Nalavade — QA Engineer Portfolio

Personal professional portfolio website presenting my QA engineering experience, technical skills, selected QA case studies, education, and independent projects. Built as a multi-page static website using HTML, CSS, and vanilla JavaScript with no frontend frameworks or build tooling.

- **Portfolio:** https://vinaynalavade.netlify.app/
- **GitHub:** https://github.com/vinaynalavade
- **LinkedIn:** https://www.linkedin.com/in/vinaynalavade/

## About Me

I am a Quality Analyst with experience in manual testing, automation testing, API testing and data validation. My technical experience includes Java, Selenium WebDriver, TestNG, Postman, SQL and related QA tools.

## Portfolio Sections

All pages share a global sticky horizontal navigation bar (horizontally scrollable on narrow mobile screens), an understated `← Back` link on internal pages, a structured contact section, and a minimal footer referencing Leaf.

| Section | Location | Description |
| :--- | :--- | :--- |
| Home | `index.html` | Minimal entry page showing my current role, concise introduction, studio portrait, compact overview strip, and direct links to each dedicated page. |
| Experience | `experience.html` | Chronological employment history across healthcare, banking, life insurance, and retail e-commerce with a scroll-linked career timeline spine. |
| Featured Work | `work.html` | Case studies led by the open-source Selenium Java Automation Framework, followed by the Loan Origination System (LOS), Commission Validation Automation, and E-Commerce Order Management System (OMS), with a sticky jump index and sliding active indicator. |
| Technical Skills | `skills.html` | Categorized index of automation, API, manual testing, database/validation, tooling, and reporting skills without arbitrary proficiency scores. |
| Education & Certifications | `education.html` | Academic degrees (B.Tech in Computer Science & Engineering, Diploma in Computer Technology) and completed/ongoing training. |
| Independent Projects | `projects.html` | Personal software work kept separate from employer projects, featuring [Leaf](https://vinaynalavade.github.io/Leaf/) (a free, open-source, offline-first personal expense tracker built with AI-assisted implementation) alongside a candid portrait and a link to the QA automation repository. |
| Contact | `#contact` on all main pages | Structured rows for Email (with independent copy button), LinkedIn, GitHub, Phone, Location, and Resume download. |

A styled fallback page (`404.html`) is included for missing paths and links back to Home and Featured Work.

## Technology Stack

### Website Development Technologies

- **HTML5:** Semantic landmarks, relative multi-page navigation, Open Graph and Twitter metadata, Schema.org `Person` JSON-LD on `index.html`, theme-color sync, and ARIA attributes including polite live announcements.
- **CSS3:** Custom properties for design tokens and motion curves, unified `260px` editorial rail grid, responsive breakpoints, `text-wrap: balance/pretty`, `tabular-nums`, native cross-document `@view-transition`, print stylesheet, and `prefers-reduced-motion` support.
- **Vanilla JavaScript (`script.js`):** Theme persistence via `localStorage`, single `rAF`-throttled scroll engine (header state, reading-progress bar, back-to-top, subtle desktop hero depth, career timeline spine), safe same-origin `← Back` navigation, mobile nav scroll edge fade, `IntersectionObserver` reveals, case-study scroll spy + count-up metrics, clipboard copy feedback, and keyboard shortcuts (`?`, `T`, `G`-chords).
- **Fonts & Assets:** `Newsreader` (editorial serif display & headings) and `Source Sans 3` (humanist sans body, navigation & UI) via Google Fonts — open-source SIL-OFL alternatives matching the requested Anthropic Serif & Anthropic Sans pairing (which are proprietary brand fonts), light/dark SVG favicons (`favicon-light.svg`, `favicon-dark.svg`), studio headshot (`assets/vinay-headshot.jpg`), and candid outdoor portrait (`assets/vinay-profile.jpg`).
- **Build / Runtime Dependencies:** None.

### Professional QA Tools & Technologies

These are the professional skills documented within the portfolio content (not dependencies of this website):

- **Automation:** Core Java, Selenium WebDriver, TestNG, Maven, Page Object Model (POM), Extent Reports, Fireflink
- **API Testing:** Postman, REST API Testing
- **Manual Testing & Process:** Functional, Regression, Smoke, Integration Testing, UAT, Test Planning, Test Strategy, Test Case Design, Defect Management, Agile/Scrum
- **Database & Validation:** SQL, Data Validation, Python (Basic — data validation and automation), JSON Test Data
- **Tools & Platforms:** Jira, Git, GitHub, Jenkins (job execution), Eclipse, VS Code
- **Reporting & Data Analysis:** SAP BusinessObjects (SAP BO), Advanced Excel, Pivot Tables, Life Asia

## Key Features

- **Permanent responsive navigation:** Stacked `Vinay / Nalavade` wordmark paired with `Home`, `Experience`, `Work`, `Skills`, `Education`, `Projects`, `Contact`, and `Resume ↓`, plus a theme toggle. On narrow screens (`<= 900px`), links sit inside a clean horizontally scrollable row with a dynamic right-edge fade cue.
- **Internal back navigation:** Understated `← Back` link on every internal page using same-origin browser history with a safe fallback to `index.html`.
- **Dual editorial photography:** Studio suit headshot (`assets/vinay-headshot.jpg`) anchors the homepage hero, while the candid outdoor portrait (`assets/vinay-profile.jpg`) accompanies Independent Projects.
- **Motion choreography:** Masked typographic hero reveals, synchronized curtain portrait unveil, scroll-linked hero depth (desktop only), progressive career timeline spine, case-study staggered reveals and tabular metric count-up, reading-progress bar, and cross-document View Transitions.
- **Light and dark themes:** Warm neutral paper default (`#f7f6f2`, `#161614` ink, `#1f4b3f` forest accent) with an optional warm obsidian dark theme (`#11110f`, `#82baa7` accent), synced with `<meta name="theme-color">` and restored before paint.
- **Interaction polish & accessibility:** Removed default blue tap highlights, explicit `:link`/`:visited`/`:hover`/`:active`/`:focus-visible` states, hover-safe touch guards, polite `aria-live` status announcements, keyboard shortcuts popover (`?`), focus management, print stylesheet, and full `prefers-reduced-motion` support.
- **Structured contact & resume:** Hairline-divided contact rows for Email (with inline `Copied ✓` button), LinkedIn, GitHub, Phone, Location, and direct PDF download (`VinayNalavade_Resume.pdf`).
- **SEO & discoverability:** Canonical URLs, meta descriptions, Open Graph and Twitter metadata, Schema.org `Person` JSON-LD, `robots.txt`, and `sitemap.xml`.

## Project Structure

```text
vinay-portfolio/
├── assets/
│   ├── vinay-headshot.jpg
│   └── vinay-profile.jpg
├── .gitignore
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

## Run Locally

Because all internal links and asset paths are relative and there is no build step, you can open `index.html` directly in a browser.

If you prefer serving the files over HTTP (useful for testing direct routes and cross-document transitions):

```bash
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## Deployment

The repository contains static files served directly from the root directory with no build command or output folder.

- Canonical URLs, `robots.txt`, and `sitemap.xml` are configured for `https://vinaynalavade.netlify.app/`.
- No `netlify.toml`, `_redirects`, `CNAME`, or `.github/` workflow files are checked into this repository, so hosting and deployment triggers are managed externally through the hosting platform.

## Contact

- **Email:** [vinaynalavade0704@gmail.com](mailto:vinaynalavade0704@gmail.com)
- **LinkedIn:** https://www.linkedin.com/in/vinaynalavade/
- **GitHub:** https://github.com/vinaynalavade
- **Portfolio:** https://vinaynalavade.netlify.app/
