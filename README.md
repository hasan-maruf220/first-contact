# FIRST CONTACT — Understanding Humanity

> **An interactive civilization-learning web application built for the Alien Onboarding hackathon theme.**

![Tech Stack](https://img.shields.io/badge/React-18-6C8CFF?style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-36D9D0?style=flat-square)
![Vite](https://img.shields.io/badge/Vite-6-B78AFF?style=flat-square)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-6C8CFF?style=flat-square)

---

## What Is FIRST CONTACT?

**FIRST CONTACT** is an interactive educational web experience where **you play as the Human Civilization Guide** for **Zori** — a curious, friendly extraterrestrial explorer who has just arrived on Earth with **zero prior knowledge of human society**.

Zori does not understand money, idioms, greetings, traffic signals, school, work, or cooperation. Rather than presenting static articles or a multiple-choice quiz, FIRST CONTACT lets users **teach Zori from first principles** through authored interactive storytelling, contextual choices, helpful feedback, and hands-on simulations.

### Problem Statement & Solution

- **Problem:** Many educational tools assume background knowledge, rely on passive reading, or punish mistakes with a bare "Wrong" message.
- **Solution:** FIRST CONTACT introduces core concepts from scratch through an outsider's perspective. Every module opens with Zori encountering an unfamiliar human situation, asking a question, receiving explanations in plain language, running an interactive simulation, and recording newly discovered concepts in a persistent **Knowledge Archive**.

---

## Core Learning Modules & Interactive Simulations

All three modules can be explored in **any order** from the **Civilization Explorer**:

### 1. Economy — *How Humans Use Money*
- **Scenario:** Zori watches a human hand over rectangular paper in exchange for fruit.
- **Concepts Taught:** Money as a medium of exchange, prices and value, limited resources, budgeting, opportunity cost, and saving.
- **Interactive Simulation (`Earth Marketplace`):**
  - Start with **100 Earth Credits (EC)** (fictional educational currency).
  - Choose among Food (30 EC), Water (10 EC), Communication Device (45 EC), and Educational Book (25 EC) — total catalog cost is **110 EC**, forcing real trade-offs.
  - Prevents overspending, explains opportunity cost, tracks Zori's satchel, and generates a spending vs. saving summary.

### 2. Communication — *How Humans Understand Each Other*
- **Scenario:** Zori hears *"Could you give me a hand?"* and wonders why someone wants another person's hand.
- **Concepts Taught:** Verbal & nonverbal communication, context changing meaning, greetings, and politeness/gratitude.
- **Interactive Simulation (`Communication Decoder`):**
  - Inspect 3 real-world conversation snippets (*"Good morning!"*, *"Could you give me a hand?"*, *"Thank you for helping me."*).
  - Explain each meaning to Zori, view Zori's reaction, and retry incorrect interpretations with helpful clues.

### 3. Daily Life — *How Humans Live Together*
- **Scenario:** Zori visits a city and wonders why everyone stops and goes according to colored lights.
- **Concepts Taught:** Shared social rules, transportation safety, education, employment, and cooperation.
- **Interactive Simulation (`Crossing the Human City`):**
  - Live animated Red / Yellow / Green traffic light cycle with moving traffic.
  - Teaches that **Green alone does not guarantee safety** — the guide must click **Look Both Ways** to verify the road is clear before clicking **Cross Road Now**.

---

## Application Screens

| Screen | Route | Purpose |
|---|---|---|
| **Landing** | `/` | Space/Earth entrance, custom FIRST CONTACT logo, Zori introduction, and *How It Works* modal |
| **Introduction** | `/introduction` | Interactive narrative sequence introducing Zori and your guide role (with Skip option) |
| **Civilization Explorer** | `/explorer` | Hub displaying Economy, Communication, and Daily Life cards with live progress |
| **Interactive Mission** | `/mission/:id` | Reusable data-driven `MissionEngine` running dialogue, choices, feedback, and simulations |
| **Discovery Summary** | `/mission/:id/summary` | Completion celebration, acquired concepts, and Replay / Return actions |
| **Knowledge Archive** | `/archive` | Overall progress tracker, discovered concepts log, and confirmed progress reset |

---

## Tech Stack & Architecture

- **Frontend:** React 18, TypeScript, Vite 6
- **Styling:** Tailwind CSS 3 (deep navy `#080D1C`, cyan `#36D9D0`, accent blue `#6C8CFF`, glass-morphism panels)
- **Animations:** Framer Motion 11 (respects OS `prefers-reduced-motion` via `<MotionConfig reducedMotion="user">`)
- **Routing:** React Router v6
- **Icons & Graphics:** Lucide React + custom SVG Zori character & FIRST CONTACT emblem
- **State & Persistence:** React Context + `useReducer`, debounced persistence to browser `localStorage` (`first-contact-v1`) with safe fallback — **no backend or external APIs required**

```text
src/
├── app/            # Root App router & providers
├── components/
│   ├── character/  # ZoriCharacter SVG with 6 animated expressions
│   ├── common/     # FirstContactLogo, StarfieldBackground, NavHeader, Modals, ProgressBar
│   ├── dialogue/   # DialogueBubble & DialogueSequence
│   ├── mission/    # Reusable MissionEngine, ChoicePanel, FeedbackCard
│   ├── progress/   # ConceptCard
│   └── simulations/# MarketplaceSimulation, CommunicationDecoder, TrafficCrossing
├── context/        # GameContext & GameReducer
├── data/           # Typed mission steps, intro dialogue, and concept definitions
├── screens/        # Landing, Introduction, Explorer, Mission, Summary, Archive
├── services/       # Versioned localStorage persistence
└── types/          # TypeScript interfaces
```

---

## How to Start the Project Locally

### Prerequisites
- **Node.js** `v18+` (recommended `v20+`)
- **npm** `v9+`

### 1. Clone the Repository
```bash
git clone https://github.com/hasan-maruf220/first-contact.git
cd first-contact
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start the Development Server
```bash
npm run dev
```
Open the URL shown in your terminal (by default `http://localhost:5173/`).

### 4. Build & Preview Production Bundle
```bash
npm run build
npm run preview
```

---

## Deployment

Pre-configured SPA rewrite rules are included so refreshing nested routes works out of the box:

- **Vercel** (`vercel.json` included):
  ```bash
  npx vercel --prod
  ```
  Or import this GitHub repository on [vercel.com](https://vercel.com) (Framework: **Vite**, Build Command: `npm run build`, Output Directory: `dist`).

- **Netlify** (`netlify.toml` & `public/_redirects` included):
  ```bash
  npx netlify-cli deploy --prod --dir=dist
  ```
  Or connect the GitHub repository in Netlify.

---

## Acknowledgments & Disclosures

See [ATTRIBUTION.md](./ATTRIBUTION.md) for AI tool and third-party library/asset disclosures.
