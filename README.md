# Vinay Nalavade — QA Engineer Portfolio

Personal professional portfolio website presenting my QA engineering experience, technical skills, selected QA case studies, education, and independent projects. Built as a multi-page static website using HTML, CSS, and vanilla JavaScript with no frontend frameworks or build tooling.

- **Portfolio:** https://vinaynalavade.netlify.app/
- **GitHub:** https://github.com/vinaynalavade
- **LinkedIn:** https://www.linkedin.com/in/vinaynalavade/

## About Me

I am a Quality Analyst with experience in manual testing, automation testing, API testing and data validation. My technical experience includes Java, Selenium WebDriver, TestNG, Postman, SQL and related QA tools.

## Portfolio Sections

All pages share a global header, navigation overlay, contact section, and footer.

| Section | Location | Description |
| :--- | :--- | :--- |
| Home | `index.html` | Minimal entry page showing my current role, concise introduction, portrait, overview strip, and direct links to each dedicated page. |
| Experience | `experience.html` | Chronological employment history across healthcare, banking, life insurance, and retail e-commerce. |
| Featured Work | `work.html` | Case studies covering the Loan Origination System (LOS), Commission Validation Automation, E-Commerce Order Management System (OMS), and my open-source Selenium Java Automation Framework, with a sticky jump index. |
| Technical Skills | `skills.html` | Categorized index of automation, API, manual testing, database/validation, tooling, and reporting skills without arbitrary proficiency scores. |
| Education & Certifications | `education.html` | Academic degrees (B.Tech in Computer Science & Engineering, Diploma in Computer Technology) and completed/ongoing training. |
| Independent Projects | `projects.html` | Personal software work kept separate from employer projects, featuring Leaf (an offline-first Android expense tracker built with AI-assisted implementation) and a link to the QA automation repository. |
| Contact | `#contact` on all main pages | Structured rows for Email (with independent copy button), LinkedIn, GitHub, Phone, Location, and Resume download. |

A styled fallback page (`404.html`) is included for missing paths and links back to Home and Featured Work.

## Technology Stack

### Website Development Technologies

- **HTML5:** Semantic landmarks, relative multi-page navigation, Open Graph and Twitter metadata, Schema.org `Person` JSON-LD on `index.html`, and ARIA attributes.
- **CSS3:** Custom properties for design tokens, unified `260px` editorial rail grid, responsive breakpoints down to mobile widths, native cross-document `@view-transition`, and `prefers-reduced-motion` support.
- **Vanilla JavaScript (`script.js`):** Theme persistence via `localStorage`, sticky header scroll state, accessible full-screen navigation overlay with focus trapping, `IntersectionObserver` scroll reveals (with a visibility fallback), case-study scroll spy, and clipboard copy feedback.
- **Fonts & Assets:** `Manrope` and `JetBrains Mono` loaded via Google Fonts, paired with theme-aware SVG favicons (`favicon-light.svg`, `favicon-dark.svg`) and a local profile image (`assets/vinay-profile.jpg`).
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

- **Responsive layouts:** Consistent container width, gutters, and vertical alignment across desktop, tablet, and mobile breakpoints with stacked layouts on narrow screens.
- **Minimal editorial design:** Warm neutral paper palette (`#f7f6f2`), deep charcoal typography (`#161614`), hairline dividers, and a restrained forest-green accent (`#1f4b3f`).
- **Accessible navigation overlay:** Stacked two-line `Vinay / Nalavade` wordmark paired with a minimal three-line menu trigger that transforms into a close icon across all viewports. Supports `Escape` dismissal, `Tab` / `Shift+Tab` focus trapping, `aria-expanded` / `aria-hidden` state updates, and `aria-current="page"` indicators.
- **Light and dark themes:** Defaults to light mode with an optional warm obsidian dark theme (`#11110f` with `#82baa7` accent). An inline script in `<head>` restores the saved `portfolio_theme` preference before paint.
- **Custom interaction states:** Removes Chrome/WebKit default blue tap highlights (`-webkit-tap-highlight-color: transparent`), explicitly styles `:link`, `:visited`, `:hover`, `:active`, and `:focus-visible` states across all anchors and buttons, and sets `color-scheme` per theme.
- **Structured contact section:** Separate hairline-divided rows for Email, LinkedIn, GitHub, Phone, and Location to prevent link crowding, with an independent email Copy button displaying inline `Copied` feedback.
- **Resume PDF access:** Direct download links to `VinayNalavade_Resume.pdf` inside the navigation overlay and every page's contact section.
- **SEO metadata and sitemap:** Canonical URLs, meta descriptions, Open Graph and Twitter tags on all six main pages, Schema.org structured data on `index.html`, `robots.txt`, and `sitemap.xml`.
- **Reduced-motion support:** Disables animations, transitions, and smooth scrolling when `prefers-reduced-motion: reduce` is enabled, and guarantees content remains visible if JavaScript is unavailable or delayed.

## Project Structure

```text
vinay-portfolio/
├── assets/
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

The repository contains static files meant to be served directly from the root directory with no build command or output folder.

- Canonical URLs, `robots.txt`, and `sitemap.xml` are configured for `https://vinaynalavade.netlify.app/`.
- No `netlify.toml`, `_redirects`, `CNAME`, or `.github/` workflow files are checked into this repository, so hosting and deployment triggers are managed externally through the hosting platform.

## Contact

- **Email:** [vinaynalavade0704@gmail.com](mailto:vinaynalavade0704@gmail.com)
- **LinkedIn:** https://www.linkedin.com/in/vinaynalavade/
- **GitHub:** https://github.com/vinaynalavade
- **Portfolio:** https://vinaynalavade.netlify.app/
