# PERSONA — Discover the You Within.

**PERSONA** is a modern, interactive personality discovery and self-reflection web application built with React and Vite. Through 16 thoughtfully crafted scenarios, PERSONA explores four original personality dimensions and maps your responses to one of 16 distinct personality archetypes—complete with visual trait breakdowns, deep profile insights, clipboard/native sharing, `localStorage` persistence, and high-DPI PNG result card export.

> **Disclaimer:** PERSONA is designed purely for entertainment and personal self-reflection. It is not a clinical, medical, diagnostic, or scientifically validated psychological assessment.

---

## Project Objectives

- Deliver an engaging, calm, and visually refined self-discovery experience with zero sign-up barriers.
- Run 100% client-side in the browser with no backend, no database, no paid APIs, and no environment variables.
- Provide a transparent, deterministic scoring engine across four balanced personality dimensions.
- Ensure full responsiveness across mobile, tablet, and desktop viewports with keyboard accessibility and reduced-motion support.

---

## Features

- **Modern Landing Experience**: Dark glassmorphic design (`#09090F`, `#FF3D9A`, `#9B5CFF`, `#C8A6FF`) with custom vector crystal illustration, responsive navigation bar + mobile drawer, feature highlights, and step-by-step overview.
- **Interactive 16-Question Quiz**: One-question-at-a-time flow with smooth transitions, real-time progress bar & completion percentage, explicit Next/Previous navigation, answer preservation when going backward, automatic progress saving, and a completion screen.
- **Deterministic Personality Engine**: Evaluates four independent dimensions (4 questions each) with a deterministic neutral tie-breaker and maps every combination to 1 of 16 original archetypes.
- **Personalized Results Dashboard**:
  - Archetype name, signature code (`SK-LG-EX-VN`, etc.), tagline, and summary.
  - Dynamic SVG Trait Composition diamond built from your scores.
  - Four dimension score cards with dual-pole percentage bars.
  - Seven rich profile sections: *Who You Are*, *Your Natural Strengths*, *Your Unique Characteristics*, *Your Communication Style*, *Your Decision-Making Style*, *Your Growth Opportunities*, and *Your Personal Development Tips*.
- **PNG Result Card Export**: Exports a clean, off-screen rendered `PERSONA-[CODE]-Result.png` card using `html-to-image` (no UI buttons or navbars included).
- **Share & Copy Fallback**: Uses the native Web Share API where supported, plus one-click clipboard copy with toast notifications.
- **Local History Controls**: Automatically saves your most recent result in `localStorage` so you can revisit it anytime, retake the quiz, or clear saved data with one click.

---

## Technologies Used

- **React 19** (functional components & Hooks)
- **Vite 6** (fast dev server & optimized production build)
- **React Router DOM 7** (client-side routing across `/`, `/quiz`, `/results`)
- **Framer Motion** (smooth page/card transitions with `MotionConfig reducedMotion="user"`)
- **Lucide React** (consistent vector iconography)
- **html-to-image** (client-side PNG export)
- **Node.js `node:test`** (automated scoring engine and storage tests)

---

## Project Folder Structure

```text
PERSONA/
├── public/
│   ├── favicon.svg
│   └── assets/
│       └── og-preview.svg
├── src/
│   ├── components/
│   │   ├── ArchetypeVisual.jsx
│   │   ├── BrandMark.jsx
│   │   ├── FeatureCard.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProgressBar.jsx
│   │   ├── QuizQuestion.jsx
│   │   ├── ResultCard.jsx
│   │   └── ScoreCard.jsx
│   ├── data/
│   │   ├── personalities.js
│   │   └── questions.js
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Quiz.jsx
│   │   └── Results.jsx
│   ├── utils/
│   │   ├── downloadCard.js
│   │   ├── personalityCalculator.js
│   │   └── storage.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── tests/
│   └── personalityEngine.test.js
├── .gitignore
├── index.html
├── package.json
├── vercel.json
├── vite.config.js
└── README.md
```

---

## Installation & Local Development

### Prerequisites

- **Node.js** 18+ (tested on Node v26)
- **npm** 9+

### Install Dependencies

```bash
npm install
```

### Start Local Development Server

```bash
npm run dev
```

Open the URL printed in your terminal (typically `http://localhost:5173`).

---

## Production Build

Create an optimized static production bundle in `dist/`:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

---

## Testing

Run the automated test suite covering question bank balance, all 16 archetype definitions, deterministic scoring across all 16 combinations, percentage calculations, tie-breaking, and `localStorage` validation:

```bash
npm test
```

---

## Vercel Deployment Guide

PERSONA is pre-configured for zero-config static deployment on Vercel, including SPA route rewrites in `vercel.json` so `/quiz` and `/results` load cleanly on direct visits or browser refreshes.

1. Push the project folder to a GitHub repository.
2. Sign in to [Vercel](https://vercel.com/) and click **Add New → Project**.
3. Import your GitHub repository.
4. Confirm settings (auto-detected by Vercel):
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Click **Deploy**. No environment variables are required.

---

## Personality Scoring System

PERSONA evaluates **16 questions** divided evenly across **4 independent dimensions** (4 questions per dimension):

| Dimension | Pole A | Pole B |
| :--- | :--- | :--- |
| **Social Energy** | **Spark (`SK`)** — Energized by interaction & shared momentum | **Still (`SL`)** — Energized by quiet reflection & personal space |
| **Decision Style** | **Heart (`HT`)** — Guided by empathy & personal values | **Logic (`LG`)** — Guided by reasoning & objective clarity |
| **Approach to Life** | **Explore (`EX`)** — Thrives on flexibility & curiosity | **Plan (`PL`)** — Thrives on preparation & structure |
| **Attention Style** | **Vision (`VN`)** — Drawn to patterns & big-picture ideas | **Detail (`DT`)** — Drawn to concrete facts & specifics |

- Each answer adds **1 point** to its corresponding preference.
- Scores for each dimension are compared independently and converted into exact percentages (`0%`–`100%`).
- **Deterministic Tie-Breaking:** If a dimension scores `2 vs 2` (`50% / 50%`), the calculator deterministically selects the primary pole (`Spark`, `Heart`, `Explore`, or `Vision`) without randomness and flags the dimension as **Balanced 50/50** in the UI.
- The four resulting preference codes combine (for example, `SK-LG-EX-VN`) to map deterministically to one of **16 unique archetypes**.

---

## Privacy & `localStorage`

- PERSONA does **not** collect your name, email address, phone number, or any personal identifiers.
- No quiz answers or results are ever transmitted to external servers.
- Your completed result (`persona_latest_result_v1`) and in-progress quiz state (`persona_quiz_progress_v1`) are stored strictly in your browser's `localStorage` so you can revisit your profile after refreshing.
- You can clear your saved data anytime using the **Clear Saved Result** button on the Results page.

---

© 2026 PERSONA. All rights reserved.
