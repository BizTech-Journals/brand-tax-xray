# BizTech Journals — The Brand Tax X-Ray

> **What are you actually paying for when you buy a flagship product?**  
> An interactive Living ASCII unit-economics visualizer, Brand Tax calculator, and 24.7-second viral Instagram Reel engineered for **BizTech Journals** ([Instagram `@biz_tech_journals`](https://instagram.com/biz_tech_journals) · [YouTube `@Biz_Tech_Journals`](https://youtube.com/@Biz_Tech_Journals)).

---

## Overview

This repository houses a two-part creative-coding and growth-funnel workspace:

1. **Part A — Interactive Auto-DM Web App (`./web-app/`)**  
   A mobile-first **Vite + React + TypeScript + Tailwind CSS v4** application delivered to viewers who comment `BRAND` on Instagram. Features a **4,070-cell (`74 × 55`) Living ASCII Matrix** with touch/mouse radial ripple physics across iconic brand silhouettes, a **Your Brand Tax Calculator** with a `+20%` value-based pricing simulator, and a **3-Step MBA Pricing Formula Cheat Sheet** drawer.
2. **Part B — Viral 24.7s Instagram Reel (`./video-reel/`)**  
   A **Remotion** (`1080 × 1920`, `30 fps`, `741` frames / `24.70s`) video production replicating a 2am coding session on a 2.5D angled MacBook Pro, transitioning from VS Code into a live `localhost:5173` Living ASCII Brand Logo with real-time cursor ripple physics, a floating 4-layer pricing breakdown card, and a starry-night `comment BRAND` + `+ follow -> following` conversion sequence—scored by a synthesized **117.5 BPM F-major** instrumental track and 3 tactile UI sound effects (no voiceover).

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

## Viral Reel Timeline (`./video-reel/`)

Canvas: **`1080 × 1920` (9:16)** · **`30 fps`** · **`741` frames (`24.70s`)** · **No spoken voiceover**

| Shot | Time | Frames | Visual & Motion Mechanics |
| :--- | :--- | :--- | :--- |
| **Shot #1** | `0.00s – 4.30s` | `0 – 128` | Top hook: *"My brain at 2am / let's do something unnecessary.."* over angled 2.5D MacBook Pro running VS Code (`brand-tax-xray.tsx`). |
| **Shot #2** | `4.30s – 19.70s` | `129 – 590` | Top hook: *"And somehow / it turned interesting.."* Browser opens `localhost:5173`. `4,070` ASCII tokens swirl inward (`0–66`) into the bitten-apple emblem, shimmer (`66–366`), and ripple under a macOS pointer sweep (`366–461`), revealing the floating **4-Layer X-Ray Split** card (`28% / 15% / 22% / 35%`) and bottom CTA pill (`Interactive Tool: Test Your Own Product's Brand Tax ->`). |
| **Shot #3** | `19.70s – 22.60s` | `591 – 677` | `18`-frame cross-fade into a midnight starry-night scene with smiling moon, mountains, and taped cream card (`comment BRAND to get the link`) + typing dots snapping to `BRAND` with star sparkles. |
| **Shot #4** | `22.60s – 24.70s` | `678 – 740` | `3`-frame Gaussian blur snap (`10px -> 0px`) flipping the card to `follow for more`, simulated cursor tap converting coral `+ follow` into emerald `following` + `@biz_tech_journals` watermark. |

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

### 2. Preview & Render the Remotion Video Reel
```bash
cd video-reel
npm install
npm run studio
```

To render the final H.264 MP4 (`1080×1920`, `30fps`, `CRF 18`, `yuv420p`):
```bash
npx remotion render src/index.ts BrandTaxReel ../out/BizTech_BrandIllusion_ViralReel.mp4 --codec=h264 --crf=18 --pixel-format=yuv420p --concurrency=2
```
> **Tip for Windows / low-RAM machines:** Keep `--concurrency=2` to prevent headless Chrome from hitting screenshot memory limits during the 741-frame render.

### 3. Re-generate the Audio Track & UI SFX (Optional)
From the repository root:
```bash
node scripts/generate-audio.mjs
```
- If `./assets/bgm.mp3` exists, it normalizes it to `24.70s`. Otherwise, it synthesizes a lush **117.5 BPM F-major** ambient/lo-fi instrumental track (`video-reel/public/audio/bgm_118bpm.mp3`).
- Synthesizes `video-reel/public/audio/sfx_mix.wav` with 3 precisely timed UI effects (`4.30s` logo shimmer, `21.10s` `BRAND` bubble pop, `23.55s` `+ follow` click/chime).

---

## Deployment

### Option A: GitHub Pages (Automated CI/CD — Included)
This repo includes [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml) and `base: './'` in [`web-app/vite.config.ts`](web-app/vite.config.ts):

1. Push this repository to GitHub on the `main` branch:
   ```bash
   git add .
   git commit -m "Deploy Brand Tax X-Ray"
   git push -u origin main
   ```
2. In your GitHub repository, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
3. Your public page will automatically build and deploy to:  
   `https://<YOUR_USERNAME>.github.io/<YOUR_REPO>/`

### Option B: Vercel (One-Line Deploy)
[`web-app/vercel.json`](web-app/vercel.json) is pre-configured for zero-config Vite SPA hosting:
```bash
cd web-app && npx vercel --prod
```

---

## Instagram Auto-DM Automation Playbook (`BRAND`)

Use this setup with ManyChat / LinkDM / Instagram Automation when viewers comment **`BRAND`**:

- **Public Comment Reply (rotate randomly):**
  - `Sent the Brand Tax X-Ray + calculator straight to your DMs 👀🔥`
  - `Just dropped the interactive X-Ray + MBA pricing tool in your inbox ⚡`
  - `Check your DMs! Test your own product's Brand Tax inside 👇`
- **Auto-DM Message (after Follow Gate):**
  > Here's the **Brand Tax X-Ray** you asked for 👇  
  >  
  > 🔬 **Launch the Interactive Tool:** `https://<YOUR_LIVE_URL>/`  
  > - **Tab 1 (Brand X-Ray):** Drag across Apple, Starbucks & Rolex to inspect the 4-layer COGS vs. Moat vs. Brand Tax split.  
  > - **Tab 2 (Calculator):** Plug in your own product cost & price to see how much extra profit a `+20%` value-based price increase unlocks.  
  >  
  > Follow `@biz_tech_journals` on IG & subscribe to **BizTech Journals** on YouTube for more visual business breakdowns 🎥

---

## Brand Palette

| Token | Hex | Usage |
| :--- | :--- | :--- |
| Deep Navy | `#14233D` / `#212845` | Primary background & midnight starry sky |
| Warm Gold | `#F5C542` | Brand Tax layer, hooks, sparkles, primary CTAs |
| Cream | `#F4EBDD` | COGS layer, paper card, primary typography |
| Coral Red | `#e75131` | R&D/Ops layer, `BRAND` / `follow` accent, `+ follow` pill |
| Sky Cyan | `#67e8f9` | Ecosystem / Scarcity Moat layer |
| Emerald Green | `#589358` | `following` conversion pill & profit-lift highlights |

---

Built for **BizTech Journals** · Instagram [`@biz_tech_journals`](https://instagram.com/biz_tech_journals) · YouTube [`@Biz_Tech_Journals`](https://youtube.com/@Biz_Tech_Journals)
