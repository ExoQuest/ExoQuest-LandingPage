<div align="center">
  <img src="public/images/logo.png" alt="ExoQuest Logo" width="120" />
  <h1>ExoQuest — Landing Page</h1>
  <p><strong>Official Public Marketing Portal & Interactive Cyber Showcase for ExoQuest</strong></p>
  <p>
    <img src="https://img.shields.io/badge/Visibility-Private-red?style=for-the-badge&logo=github" alt="Private" />
    <img src="https://img.shields.io/badge/Org-ExoQuest-00D9FF?style=for-the-badge" alt="ExoQuest Org" />
    <img src="https://img.shields.io/badge/Next.js-16.4-000000?style=for-the-badge&logo=nextdotjs" alt="Next.js 16" />
    <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 19" />
    <img src="https://img.shields.io/badge/Tailwind-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
    <img src="https://img.shields.io/badge/Port-3000-brightgreen?style=for-the-badge" alt="Port 3000" />
    <img src="https://img.shields.io/badge/License-Private%20%28Org%20Only%29-critical?style=for-the-badge" alt="Private License" />
  </p>
</div>

---

## 📖 Overview & Key Role

**ExoQuest-LandingPage** is the public-facing entry point for the ExoQuest cyber simulation, attack-defense range, and CTF verification platform. It introduces universities, enterprises, and security operators to ExoQuest products, solutions, live events, and contact channels through interactive WebGL graphics and responsive views.

**Key Role in ExoQuest:**
- Serves as the primary front door (`:3000` / `exoquest.dev`) routing visitors to **Accounts SSO** (`:3005`), **Practices** (`:3001`), **Competitions** (`:3002`), and **WriteUps** (`:3003`).
- Presents legal policies (Terms, Privacy, Refund), event showcases, and inquiry forms without requiring backend authentication.

---

## 🗺️ System Visual

```mermaid
flowchart LR
    Visitor["Public Visitor"] --> Header["SiteHeader & SPA Hash Router"]
    Header --> Home["HomeView<br/>Hero, Stats, Vision, Events"]
    Header --> Products["ProductsView<br/>Practice, CTFaaS, Learn"]
    Header --> Solutions["SolutionsView<br/>Audience Cards (CardSwap)"]
    Header --> Contact["ContactView<br/>Channels & Inquiry Form"]

    Home --> Effects["WebGL & Canvas Effects<br/>DarkVeil, CircularGallery, FuzzyText, Terminal"]
    Home --> CTA["Platform CTAs"]
    CTA --> Accounts["ExoQuest-Accounts (:3005)"]
    CTA --> Practices["ExoQuest-CTF-Practices-Page (:3001)"]
    CTA --> Comps["ExoQuest-CTF-Competitions-Page (:3002)"]
```

---

## 🏗️ Architecture

```text
ExoQuest-LandingPage/
├── public/
│   ├── favicon.ico
│   └── images/
│       ├── into-the-void-2.jpg
│       ├── logo.png
│       └── operation-blackout.jpg
├── src/
│   ├── app/
│   │   ├── globals.css           # Global Tailwind v4 & style imports
│   │   ├── layout.tsx            # Root layout & Space Grotesk / JetBrains Mono fonts
│   │   └── page.tsx              # SPA view controller & hash route manager
│   ├── components/
│   │   ├── effects/              # DarkVeil WebGL shader & FuzzyText glitch canvas
│   │   ├── events/               # CircularGallery 3D WebGL event carousel
│   │   ├── layout/               # SiteHeader & 5-column Footer
│   │   ├── legal/                # Terms, Privacy & Refund policy modals
│   │   ├── sandbox/              # InteractiveTerminal exploit typing simulation
│   │   ├── solutions/            # CardSwap 3D spring-physics solution cards
│   │   └── views/                # HomeView, ProductsView, SolutionsView, ContactView
│   ├── config/                   # Site configuration & navigation links
│   ├── data/                     # Static event/product/solution datasets
│   ├── lib/                      # Shared utilities
│   └── styles/                   # CardSwap.css, CircularGallery.css, style.css
├── next.config.ts / .mjs
├── package.json
└── tsconfig.json
```

| Layer | Technology |
| :--- | :--- |
| Framework | Next.js `^16.4.6` (App Router, React `19.2.8`) |
| Language | TypeScript `^5` |
| Styling | Tailwind CSS v4 + custom design system CSS |
| Motion & Graphics | Framer Motion `^14.3.0`, WebGL GLSL shaders, Canvas 2D |
| Typography | Space Grotesk & JetBrains Mono |

---

## ⚙️ Setup

### Prerequisites
- **Node.js** `v20+`
- **npm** `v10+`

### Installation
```bash
git clone <repo-url>
cd ExoQuest-LandingPage
npm install
```

### Environment Variables
Create `.env.local` if you need to override sister-service redirect URLs (`NEXT_PUBLIC_*`) for local or staging environments.

---

## 🚀 Usage

```bash
# Start development server on http://localhost:3000 (webpack mode)
npm run dev

# Build production bundle
npm run build

# Start production server
npm run start

# Run lint checks
npm run lint
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🛣️ Roadmap

- [ ] Integrate live upcoming tournament feed from `ExoQuest-CTF-Competition-Backend`.
- [ ] Add automated Lighthouse / Core Web Vitals checks in CI for WebGL shader performance.
- [ ] Wire inquiry submission form directly to notification/email service.
- [ ] Expand accessible reduced-motion fallbacks for all Canvas/WebGL effects.

---

## 🤝 Contributing

### Pull Request Rules
- **PRs to the `dev` branch ONLY** — never open pull requests or push directly to `main`.
- Branch off `dev` using descriptive names (e.g., `feat/events-carousel`, `fix/mobile-drawer`).
- Verify `npm run build` and `npm run lint` pass locally before opening a PR.

### Commit Message Rules
- **Use manual, descriptive commit messages** (no auto-generated or vague messages like `update` or `wip`).
- Follow **Conventional Commits**:
  ```text
  <type>(<optional-scope>): <short imperative summary>
  ```
- Common types: `feat`, `fix`, `refactor`, `docs`, `style`, `test`, `perf`, `chore`, `ci`, `build`.

```bash
git commit -m "feat(events): add upcoming CTF banner card"
git commit -m "fix(header): close mobile menu on hash change"
git commit -m "docs(readme): standardize repository documentation"
```

---

## 🔒 License

**Private & Confidential — ExoQuest Organization Only.**

Proprietary property of the **ExoQuest** organization. Unauthorized copying, modification, distribution, or external use is strictly prohibited.
