# BizTech Journals — The Brand Tax X-Ray

> **What are you actually paying for when you buy a flagship product?**  
> An interactive Living ASCII unit-economics visualizer and Brand Tax calculator engineered for **BizTech Journals** ([Instagram `@biz_tech_journals`](https://instagram.com/biz_tech_journals) · [YouTube `@Biz_Tech_Journals`](https://youtube.com/@Biz_Tech_Journals)).

---

## Overview

This repository houses creative-coding and growth-funnel workspace:

1. **Part A — Interactive Auto-DM Web App (`./web-app/`)**  
   A mobile-first **Vite + React + TypeScript + Tailwind CSS v4** application delivered to viewers. Features a **4,070-cell (`74 × 55`) Living ASCII Matrix** with touch/mouse radial ripple physics across iconic brand silhouettes, a **Your Brand Tax Calculator** with a `+20%` value-based pricing simulator, and a **3-Step MBA Pricing Formula Cheat Sheet** drawer.

---

## Repository Structure

```text
asciiApp/
├── .github/
│   └── workflows/
│       └── deploy-pages.yml          # Automated GitHub Pages build & deploy workflow
├── .gitignore                        # Excludes node_modules, dist, build, .remotion, mp4s
├── scripts/
│   └── generate-audio.mjs            # Zero-dependency Node.js DSP audio & SFX synthesizer
├── video-reel/                       # Part B: Remotion 1080x1920 Viral Reel
│   ├── public/
│   │   └── audio/
│   │       ├── bgm_118bpm.mp3        # Synthesized 117.5 BPM F-major atmospheric track (24.70s)
│   │       └── sfx_mix.wav           # 3 UI SFX (4.30s shimmer, 21.10s pop, 23.55s follow chime)
│   ├── src/
│   │   ├── components/
│   │   │   ├── MacBookScene.tsx      # 2.5D/CSS-3D angled MacBook Pro + backlit keyboard + drift
│   │   │   ├── Shot1VsCode.tsx       # Rapidly scrolling syntax-highlighted TypeScript editor
│   │   │   ├── Shot2LivingAscii.tsx  # 4,070-cell Apple matrix, cursor ripple & 4-layer card
│   │   │   ├── Shot3CommentBrand.tsx # Starry-night taped card + typing-dots -> BRAND bubble
│   │   │   ├── Shot4FollowPill.tsx   # Blur snap + follow pill conversion (+ follow -> following)
│   │   │   ├── StarryNightBackdrop.tsx
│   │   │   └── TopHookCaption.tsx
│   │   ├── utils/
│   │   │   └── asciiMatrix.ts        # Deterministic SDF & 4-layer Apple ASCII generator
│   │   ├── BrandTaxReel.tsx          # Master 741-frame timeline & audio mix
│   │   ├── Root.tsx                  # Remotion composition registration
│   │   ├── index.ts
│   │   └── style.css
│   ├── package.json
│   ├── remotion.config.ts
│   └── tsconfig.json
└── web-app/                          # Part A: Standalone Auto-DM Web App (GitHub Pages / Vercel)
    ├── src/
    │   ├── components/
    │   │   ├── AsciiXRayCanvas.tsx   # Interactive HTML5 Canvas (touch & mouse radial physics)
    │   │   ├── BrandTaxCalculator.tsx# Interactive founder/PM calculator + MBA summary export
    │   │   └── CheatSheetDrawer.tsx  # 3-Step MBA Pricing Formula modal drawer
    │   ├── data/
    │   │   └── brandEconomics.ts     # 4-layer unit economics for Apple, Starbucks & Rolex
    │   ├── utils/
    │   │   └── asciiMatrix.ts        # SDF silhouettes (Apple, Starbucks cup, Rolex crown/bezel)
    │   ├── App.tsx
    │   ├── index.css
    │   └── main.tsx
    ├── index.html
    ├── package.json
    ├── tsconfig.json
    ├── vercel.json
    └── vite.config.ts                # Configured with base: './' for GitHub Pages + Vercel
```

---

## How to Use the Web App (`./web-app/`)

### Tab 1: Brand X-Ray
1. **Select a Case Study:** Switch between **Apple (iPhone Pro · `$999`)**, **Starbucks (Venti Latte · `$5.75`)**, and **Rolex (Submariner · `$10,250`)**.
2. **X-Ray the Living ASCII Matrix:** Drag your finger (mobile) or move/click your cursor (desktop) across the `4,070`-cell ASCII emblem to trigger a live radial physics ripple wave and reveal floating unit-economics cards.
3. **Inspect the 4-Layer Breakdown:** Tap any layer pill or stacked-bar segment to isolate it inside the ASCII matrix:

| Brand | Product | Retail | Layer 1: COGS | Layer 2: Ops / Craft | Layer 3: Moat / Lock-In | Layer 4: Pure Brand Tax |
| :--- | :--- | ---: | ---: | ---: | ---: | ---: |
| **Apple** | iPhone Pro | `$999` | `28%` (`$280`) | `15%` (`$150`) | `22%` (`$220`) | `35%` (`$349`) |
| **Starbucks** | Venti Latte | `$5.75` | `14%` (`$0.80`) | `54%` (`$3.10`) | `14%` (`$0.80`) | `18%` (`$1.05`) |
| **Rolex** | Submariner | `$10,250` | `12%` (`$1,230`) | `23%` (`$2,358`) | `27%` (`$2,767`) | `38%` (`$3,895`) |

### Tab 2: Your Brand Tax Calculator
Designed for founders, product managers, and MBA students to audit their own pricing power:
- **Inputs:** Enter your **Product / Offer Name**, **Product Cost / COGS (`$`)**, **Current Price (`$`)**, **Perceived Differentiation Score (`1–10`)**, and **Monthly Sales Volume**.
- **Outputs:**
  - **Current Brand Tax `%`** and per-unit margin wedge (`$`).
  - **`+20%` Value-Based Price Lift Simulator:** Shows exact extra profit per unit, profit lift `%`, and projected monthly & annual profit unlocked at **zero extra COGS**.
  - **Strategic Diagnosis:** Maps your differentiation score into 4 tiers (*Commodity Trap*, *Differentiated Challenger*, *Category Leader*, *Cult / Veblen Moat*) with target Brand Tax benchmarks.
  - **Copy 1-Page MBA Pricing Summary:** One-click clipboard export formatted for Notion, Slack, or pitch decks.

### 3-Step MBA Pricing Formula Drawer
Click **"View 3-Step MBA Pricing Formula & Cheat Sheet"** in the header at any time to review the core equation:
```text
Retail = COGS + R&D/Ops + Ecosystem/Scarcity Moat + Pure Brand Tax
```

---

## Local Development & Rendering

### Prerequisites
- **Node.js** `v20+` (tested on `v24.18.0`) & **npm**
- **FFmpeg** (only required if re-running `scripts/generate-audio.mjs`; Remotion bundles its own compositor/ffmpeg for rendering)

### 1. Run the Web App Locally
```bash
cd web-app
npm install
npm run dev
```
Open `http://localhost:5173` in your browser.

To type-check and build the production bundle (`./web-app/dist/`):
```bash
npm run build
npm run preview
```

Built for **BizTech Journals** · Instagram [`@biz_tech_journals`](https://instagram.com/biz_tech_journals) · YouTube [`@Biz_Tech_Journals`](https://youtube.com/@Biz_Tech_Journals)
