# AkbarD Portfolio

[![React](https://img.shields.io/badge/React-19.x-61DAFB?style=flat&logo=react&logoColor=white)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-7.x-646CFF?style=flat&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.x-06B6D4?style=flat&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

A dual-version personal portfolio for **Akbar Dhia**, Android & Full-Stack Developer.

- **2026 — Motion Studio** (default): typographic maximalist portfolio with pure black canvas, project case studies, and scroll-driven motion.
- **2025 — IDE / Web**: two interactive modes, including an Android Studio (Darcula) IDE imitation with a functional terminal and resizable panels.

![Portfolio Preview](public/websitephoto.webp)

## Live Demo

- Website: [akbardhia.me](https://akbardhia.me/)

## Routes

| Route | Description |
|-------|-------------|
| `/` | Redirects to `/2026` |
| `/2026` | Motion Studio homepage: hero + project mosaic |
| `/2026/about` | About, skills, journey, and experience |
| `/2026/projects` | All projects with search and category filters |
| `/2026/project/:projectId` | Project case study |
| `/2025` | Version 2025 mode selection |
| `/2025/web` | Classic web mode |
| `/2025/ide` | Android Studio IDE imitation |

The 2026 contact button opens a contact sheet overlay (not a separate route). `VersionSwitcher` is mounted globally to switch between versions.

## Features

### 2026 — Motion Studio

- **Typographic hero** — oversized lowercase headline with portrait and location metadata.
- **Project mosaic** — curated asymmetric project grid on the homepage.
- **Projects index** — searchable, filterable project list.
- **Case studies** — problem, role, process, outcome metrics, and learnings per project.
- **Flexible project media** — images live in `public/projects`; projects can be marked `nda` or `unavailable` to render a synthetic blur placeholder with an overlay instead of private screenshots. Missing media renders nothing rather than a broken frame.
- **About** — hero, skills constellation, journey, and a scroll-driven experience list where the sticky preview and section aura follow the active company.
- **Contact sheet** — Formspree-backed contact form with a hold-to-send interaction.
- **Motion** — Lenis smooth scroll, Framer Motion reveals, GSAP timelines, and animated gradient shimmer while images load.
- **SEO** — react-helmet-async metadata plus static Open Graph / JSON-LD tags in `index.html`.

### 2025 — Web & IDE Modes

- **Mode selection** — choose between Classic Web and IDE Mode.
- **Android Studio imitation** — Darcula theme, file tree, multi-tab editor, Kotlin syntax highlighting, auto-typing animation, minimap, status bar, breadcrumbs, and toast notifications.
- **Resizable panels** — drag the sidebar and terminal edges.
- **Functional terminal** — command history and built-in commands.
- **Build simulation** — fake Gradle build with realistic output.
- **Classic web mode** — loading screen, custom cursor, hero, marquee, about, skills, projects, experience, and contact sections.

## Tech Stack

- **React 19** + **Vite 7**
- **React Router 7** (version-prefixed routing)
- **Tailwind CSS 4** for 2026; CSS-in-JS style objects for 2025
- **Framer Motion**, **GSAP**, **Lenis** for motion and scroll
- **Lucide React** for icons
- **React Helmet Async** for SEO
- **Formspree** (`@formspree/react`) for the contact form
- Plain JavaScript / JSX (no TypeScript)

## Getting Started

### Prerequisites

- Node.js `^20.19.0` or `>=22.12.0` (required by Vite 7)
- npm

### Installation

```bash
git clone https://github.com/akbrdhia/AkbarD_Porto.git
cd AkbarD_Porto
npm install
cp .env.example .env
```

Set the contact form endpoint in `.env`:

```env
VITE_FORMSPREE_ID=your_formspree_form_id
```

`VITE_API_BASE_URL` is present in `.env.example` as a placeholder for API-backed integrations.

### Scripts

```bash
npm run dev       # Start Vite dev server (default: http://localhost:5173)
npm run build     # Production build to dist/
npm run preview   # Preview production build locally
npm run lint      # Run ESLint
npm test          # Run terminal command logic tests (Node script)
```

## Project Structure

```text
src/
├── main.jsx                    # Entry: BrowserRouter + HelmetProvider
├── App.jsx                     # Top-level router (/2025/*, /2026/*, VersionSwitcher)
├── index.css                   # Global styles, Tailwind, shimmer keyframes
├── components/
│   └── VersionSwitcher.jsx     # Floating version toggle
├── constants/
│   └── projects.js             # Shared project list and case studies
├── 2025/
│   ├── pages/                  # ModeSelectionPage, WebModePage, IDEModePage, Portofolio
│   ├── components/             # IDE components + web/ sections
│   ├── constants/              # portfolioData.js (PERSONAL_INFO source of truth)
│   ├── context/                # PortfolioContext.jsx
│   ├── styles/                 # globalStyles.js
│   └── utils/                  # terminalCommands.js, highlightSyntax.js + test
└── 2026/
    ├── Portfolio2026.jsx       # 2026 router and contact sheet state
    ├── layout/                 # MainLayout, Navbar, Footer, SmoothScroll, FloatingIsland
    ├── features/
    │   ├── hero/               # Hero, Mascot
    │   ├── mosaic/             # MosaicGrid
    │   ├── projects/           # ProjectsPage, ProjectDetail, ProjectMedia
    │   ├── about/              # About hero, skills, journey, experience
    │   ├── contact/            # ContactSheet
    │   └── directory/          # DirectorySection
    ├── components/             # ImageShimmer, useImageLoading
    └── constants/              # config.js (skills, experience, nav), motion.js

public/
├── projects/                   # Project preview images (WebP, 16:9)
├── companies/                  # Company logos for experience
├── CV_Akbardhia_EN.pdf
├── robots.txt / sitemap.xml / llms.txt
└── websitephoto.webp           # Open Graph preview

DESIGN.md                       # 2026 visual and motion guidelines
PRODUCT.md                      # Product purpose and design principles
vercel.json                     # SPA rewrite for Vercel
```

## Customization

### Personal Information

Edit `src/2025/constants/portfolioData.js`. `PERSONAL_INFO` is the source of truth and is also imported by `src/2026/constants/config.js`.

### Projects

Edit `src/constants/projects.js`. Each project supports:

```js
{
  id: "ods-form",
  name: "ODS Form",
  brand: "KEMENKOP (Ministry Of Cooperatives)",
  roles: "Full Stack Development",
  year: "2025",
  category: ["Web", "Backend"],
  tech: ["React", "Tailwind", "Laravel"],
  preview: "/projects/odsform.webp",
  // optional overlays for non-public projects:
  // nda: true,
  // unavailable: true,
  link: "odsform.kop.go.id",
  caseStudy: {
    tagline,
    problem,
    contribution: [...],
    process: [...],
    metrics: [...],
    learnings,
  },
}
```

Add preview images to `public/projects/` (recommended 1200×675 WebP).

### 2026 Content

Edit `src/2026/constants/config.js` for social links, navigation, skills graph, and experience entries. Company logos live in `public/companies/`.

### Design Rules

- `DESIGN.md` — 2026 visual system (pure black canvas, bold typography, motion rules).
- `PRODUCT.md` — product purpose, audience, and design principles.

## Terminal Commands (2025 IDE Mode)

| Command | Description |
|---------|-------------|
| `help` | Show all available commands |
| `ls` | List files |
| `cd <file>` | Open a file (e.g., `cd about`, `cd projects`) |
| `clear` | Clear terminal and command history |
| `whoami` | Display user information |
| `pwd` | Print working directory |
| `contact` | Show contact information |
| `projects` | List featured projects |
| `build` | Run the simulated Gradle build |
| `matrix` | Easter egg |
| `coffee` | Easter egg |

Use ↑/↓ to navigate command history.

## Deployment

The site is a static Vite SPA deployed on Vercel with an SPA rewrite (`vercel.json`) so version-prefixed routes resolve on refresh.

```bash
npm run build
```

Deploy the generated `dist/` directory, or connect the repository to Vercel with:

- Build command: `npm run build`
- Output directory: `dist`
- Environment variable: `VITE_FORMSPREE_ID`

## Browser Support

- Modern evergreen browsers (Chrome, Edge, Firefox, Safari)
- Desktop and mobile for 2026 and 2025 Web mode
- 2025 IDE mode intentionally shows a mobile blocker

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes
4. Push and open a Pull Request

## License

[MIT](LICENSE)

## Links

- **Live**: [akbardhia.me](https://akbardhia.me/)
- **GitHub**: [akbrdhia/AkbarD_Porto](https://github.com/akbrdhia/AkbarD_Porto)
- **Blog**: [blog.akbardhia.me](https://blog.akbardhia.me)
- **LinkedIn**: [linkedin.com/in/akbardhia](https://linkedin.com/in/akbardhia)

## Contact

**Akbar Dhia** — [akbardhia19@gmail.com](mailto:akbardhia19@gmail.com)

---

<div align="center">

**>_ Akbar D**

</div>
