# FIRST CONTACT — Implementation Plan

**Document Version:** 1.0  
**Date:** 2026-11-28  
**Role:** Lead Software Engineer  
**Source PRD:** project.md (1113 lines, 16 sections + final instructions)

---

## A. PRD UNDERSTANDING SUMMARY

FIRST CONTACT is a **single-page web application** where users guide an alien named **Zori** through fundamental aspects of human civilization. It is built for the **Alien Onboarding** hackathon theme, which requires an interactive learning experience that introduces concepts from scratch—no assumed background knowledge.

**Core loop:** Zori encounters an unfamiliar human concept → asks a question → the user explains/demonstrates through interactive choices and simulations → Zori provides feedback → learning outcome is recorded.

**Scope:** 6 screens, 3 interactive missions (Economy, Communication, Daily Life), a reusable mission engine, local persistence, fully client-side.

**Key constraint:** Solo developer, must be demo-ready, must NOT be a quiz/slideshow/chatbot. Must be genuinely interactive with deterministic authored dialogue.

---

## B. HACKATHON COMPLIANCE CHECKLIST

Every item below is **mandatory** per PRD §2.

### B.1 Theme Requirements (§2.2)

| # | Requirement | Implementation Strategy |
|---|---|---|
| T1 | Unfamiliar learner perspective | Zori is the learner — every module opens with Zori's confusion |
| T2 | Introduction from fundamental principles | Concepts explained assuming zero knowledge; no jargon without definition |
| T3 | Interactive learning, not passive reading | Marketplace sim, communication decoder, traffic crossing — all require user action |
| T4 | Clear explanations of unfamiliar terminology | Inline concept definitions in dialogue + Knowledge Archive |
| T5 | Meaningful feedback after decisions | Correct/incorrect paths with contextual explanations |
| T6 | Demonstrable progression in understanding | Mission states (NOT_STARTED → COMPLETED), Knowledge Archive, Zori referencing past learning |

### B.2 Anti-Patterns to Avoid (§2.3)

| ❌ Must NOT be | ✅ How we avoid it |
|---|---|
| Conventional quiz app | Simulations with stateful interactions, not just Q&A |
| Static educational articles | Every module has interactive activities |
| Generic chatbot with alien avatar | Authored deterministic dialogue, no LLM calls |
| Static illustrations | Animated transitions, interactive elements, state changes |
| Slide presentation | Mission engine with branching feedback, not linear slides |

### B.3 Submission Deliverables (§2.5)

| # | Deliverable | Status |
|---|---|---|
| S1 | Project name & description | Will prepare |
| S2 | Selected theme declaration | Alien Onboarding |
| S3 | Problem statement + solution | Will prepare |
| S4 | Technical implementation explanation | Will prepare |
| S5 | GitHub repository | Will set up |
| S6 | README with install instructions | Will create |
| S7 | 2–5 minute demo video | Participant responsibility (plan for it) |
| S8 | Evidence of theme compliance | Built into every screen |
| S9 | AI + third-party disclosure | Will maintain ATTRIBUTION.md |
| S10 | Deployment link | Vercel/Netlify |

---

## C. TECHNICAL ARCHITECTURE

### C.1 Technology Stack (per PRD §9.1)

| Layer | Technology | Purpose |
|---|---|---|
| Framework | React 18+ | Component-based UI |
| Language | TypeScript (strict) | Type safety throughout |
| Build tool | Vite 5+ | Fast dev server + optimized builds |
| Styling | Tailwind CSS 3+ | Utility-first, PRD color tokens |
| Animation | Framer Motion 10+ | Screen transitions, character, dialogue |
| Icons | Lucide React | Consistent icon set |
| State | React Context + useReducer | App-wide mission/progress state |
| Persistence | localStorage | Versioned keys, safe parsing |
| Routing | React Router 6 | Client-side SPA routing |
| Deployment | Vercel | Zero-config, free tier |

### C.2 High-Level Architecture Diagram

```
┌─────────────────────────────────────────────────────────┐
│                        App Shell                        │
│  ┌─────────────┐  ┌──────────────┐  ┌───────────────┐  │
│  │   Router     │  │ GameProvider │  │ ThemeProvider  │  │
│  └──────┬──────┘  └──────┬───────┘  └───────────────┘  │
│         │                │                              │
│  ┌──────▼──────────────────────────────────────────┐    │
│  │                   Screens                        │    │
│  │  Landing │ Intro │ Explorer │ Mission │ Summary  │    │
│  │          │       │          │  Engine │ Archive  │    │
│  └──────────────────────┬──────────────────────────┘    │
│                         │                               │
│  ┌──────────────────────▼──────────────────────────┐    │
│  │               Shared Components                  │    │
│  │  Zori │ Dialogue │ ChoicePanel │ FeedbackCard   │    │
│  │  ProgressBar │ ConceptCard │ SimulationFrame    │    │
│  └──────────────────────┬──────────────────────────┘    │
│                         │                               │
│  ┌──────────────────────▼──────────────────────────┐    │
│  │                 Services Layer                   │    │
│  │  MissionEngine │ ProgressTracker │ StorageService│    │
│  └──────────────────────┬──────────────────────────┘    │
│                         │                               │
│  ┌──────────────────────▼──────────────────────────┐    │
│  │               Data Layer (Static)                │    │
│  │  missions/*.ts │ dialogue/*.ts │ concepts/*.ts   │    │
│  └─────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────┘
```

### C.3 State Architecture

```
GameState {
  currentScreen: Screen
  introCompleted: boolean
  missions: {
    [missionId]: {
      status: MissionStatus        // NOT_STARTED → ... → COMPLETED
      currentStep: number
      attempts: number
      discoveredConcepts: string[]
      simulationState: SimState    // Module-specific simulation data
      completedAt?: number
    }
  }
  knowledgeArchive: {
    concepts: ConceptRecord[]
    totalMissions: number
    completedMissions: number
  }
  preferences: {
    reducedMotion: boolean
  }
}
```

**State flow:** UI dispatches actions → GameReducer produces new state → Context propagates → Components re-render → StorageService persists on change.

### C.4 Routing Plan

| Path | Screen | Component |
|---|---|---|
| `/` | Landing (A) | `LandingScreen` |
| `/introduction` | Introduction (B) | `IntroductionScreen` |
| `/explorer` | Civilization Explorer (C) | `ExplorerScreen` |
| `/mission/:id` | Interactive Mission (D) | `MissionScreen` |
| `/mission/:id/summary` | Discovery Summary (E) | `SummaryScreen` |
| `/archive` | Knowledge Archive (F) | `ArchiveScreen` |

### C.5 LocalStorage Design

```
Key: "first-contact-v1"
Value: JSON string of GameState (versioned)

On load:
  1. Check key exists
  2. Parse JSON safely (try/catch)
  3. Validate version field
  4. If corrupt/missing → fresh state
  5. If version mismatch → migration or fresh state

On state change:
  1. Debounce writes (300ms)
  2. Serialize and store

Reset:
  1. Confirmation dialog
  2. Remove key
  3. Reset in-memory state
```

---

## D. SCREEN & COMPONENT BREAKDOWN

### D.1 Screens (6 total)

#### Screen A — Landing (`LandingScreen`)
- **Elements:** Logo, title "FIRST CONTACT", space/Earth background, Zori illustration, introductory text, "Begin First Contact" CTA, "How It Works" secondary link
- **Interactions:** CTA navigates to `/introduction` (or `/explorer` if intro already completed), modal/section for "How It Works"
- **Animations:** Entrance fade, parallax starfield, Zori float animation

#### Screen B — Introduction (`IntroductionScreen`)
- **Elements:** Zori character, dialogue interface with typed text, narrative sequence (3-4 steps), "Human Civilization Guide" role reveal, skip + continue buttons
- **Interactions:** Step through dialogue, skip to explorer
- **State:** Sets `introCompleted = true` on finish or skip

#### Screen C — Civilization Explorer (`ExplorerScreen`)
- **Elements:** 3 module cards (Economy, Communication, Daily Life), each with title, description, icon/illustration, progress indicator, start/continue button
- **Interactions:** Click card → navigate to `/mission/:id`
- **State:** Reads mission status for progress display
- **Navigation:** Link to Knowledge Archive

#### Screen D — Mission (`MissionScreen`)
- **Elements:** Mission engine renders current step — Zori dialogue, scenario content, interactive simulation, choices, feedback
- **Interactions:** Per-step interactions (choices, simulation actions, continue)
- **This is the core screen — detailed below in §E**

#### Screen E — Discovery Summary (`SummaryScreen`)
- **Elements:** "What Zori Discovered" header, concept list, learning outcomes, completion badge, replay button, return to explorer button
- **Interactions:** Replay resets mission state and navigates to `/mission/:id`, return goes to `/explorer`

#### Screen F — Knowledge Archive (`ArchiveScreen`)
- **Elements:** Overall progress bar, completed missions list, all discovered concepts grouped by module, timestamps
- **Interactions:** Click mission → replay, visual progress display
- **This is a summary view, not an educational module**

### D.2 Shared Components

| Component | Purpose | Used By |
|---|---|---|
| `ZoriCharacter` | Renders Zori with expression states (curious, confused, happy, surprised, thinking) | All screens |
| `DialogueBubble` | Speech bubble with typed text animation | Intro, Mission |
| `DialogueSequence` | Steps through a series of DialogueBubbles | Intro, Mission |
| `ChoicePanel` | Presents 2-4 choices as interactive cards/buttons | Mission |
| `FeedbackCard` | Shows correct/incorrect feedback with explanation | Mission |
| `ConceptCard` | Displays a learned concept with icon and description | Summary, Archive |
| `ProgressBar` | Visual progress indicator (mission or overall) | Explorer, Archive |
| `SimulationFrame` | Container for module-specific simulation UI | Mission |
| `ScreenTransition` | Framer Motion wrapper for page transitions | All screens |
| `GlassPanel` | Reusable glass-morphism card per design spec | All screens |
| `StarfieldBackground` | Animated space background | Landing, Explorer |
| `HowItWorksModal` | Explains the learning concept | Landing |
| `ResetConfirmDialog` | Confirmation before clearing progress | Archive/Settings |
| `NavHeader` | Minimal top navigation bar | Explorer, Archive, Mission |

### D.3 Component Hierarchy

```
App
├── ThemeProvider (Tailwind + design tokens)
├── GameProvider (Context + Reducer)
├── AnimatePresence (Framer Motion)
└── Routes
    ├── LandingScreen
    │   ├── StarfieldBackground
    │   ├── ZoriCharacter (floating)
    │   ├── GlassPanel (title + narrative)
    │   └── HowItWorksModal
    ├── IntroductionScreen
    │   ├── ZoriCharacter (expressive)
    │   └── DialogueSequence
    ├── ExplorerScreen
    │   ├── NavHeader
    │   ├── ModuleCard × 3
    │   │   ├── ProgressBar
    │   │   └── ZoriCharacter (mini)
    │   └── ArchiveLink
    ├── MissionScreen
    │   ├── NavHeader
    │   ├── MissionEngine
    │   │   ├── DialogueBubble / DialogueSequence
    │   │   ├── ZoriCharacter (reactive)
    │   │   ├── SimulationFrame
    │   │   │   ├── MarketplaceSimulation (economy)
    │   │   │   ├── CommunicationDecoder (communication)
    │   │   │   └── TrafficCrossing (daily-life)
    │   │   ├── ChoicePanel
    │   │   └── FeedbackCard
    │   └── MissionProgress
    ├── SummaryScreen
    │   ├── ZoriCharacter (celebrating)
    │   ├── ConceptCard × n
    │   └── ActionButtons
    └── ArchiveScreen
        ├── NavHeader
        ├── OverallProgress
        ├── MissionList
        └── ConceptGrid
```

---

## E. MISSION ENGINE & SIMULATION ARCHITECTURE

### E.1 Mission Engine Design

The mission engine is a **data-driven state machine**. Each mission is defined as structured data, and the engine renders the appropriate UI for each step.

```typescript
// Core types

type MissionStatus =
  | 'NOT_STARTED'
  | 'INTRODUCTION'
  | 'EXPLORATION'
  | 'INTERACTION'
  | 'FEEDBACK'
  | 'DISCOVERY'
  | 'COMPLETED';

interface MissionDefinition {
  id: string;                    // 'economy' | 'communication' | 'daily-life'
  title: string;
  description: string;
  learningObjective: string;
  icon: string;                  // Lucide icon name
  steps: MissionStep[];
  concepts: ConceptDefinition[];
}

interface MissionStep {
  id: string;
  phase: MissionStatus;         // Which phase this step belongs to
  type: StepType;
  content: StepContent;
}

type StepType =
  | 'dialogue'                   // Zori speaks, user reads
  | 'scenario'                   // Narrative scene description
  | 'choice'                     // User picks from options
  | 'simulation'                 // Interactive simulation component
  | 'feedback'                   // Response to user action
  | 'explanation'                // Concept explanation
  | 'summary';                   // Learning wrap-up

interface StepContent {
  zoriExpression?: ZoriExpression;
  dialogue?: string;
  narrative?: string;
  choices?: Choice[];
  simulationId?: string;         // Links to a simulation component
  feedback?: FeedbackContent;
  concept?: ConceptDefinition;
}

interface Choice {
  id: string;
  text: string;
  isCorrect?: boolean;           // For simple choices
  feedback: FeedbackContent;
  nextStepId?: string;           // Optional branching
}

interface FeedbackContent {
  type: 'correct' | 'incorrect' | 'partial';
  title: string;
  explanation: string;
  zoriReaction: string;
  zoriExpression: ZoriExpression;
  hint?: string;                 // For incorrect answers
}

type ZoriExpression = 'curious' | 'confused' | 'happy' | 'surprised' | 'thinking' | 'celebrating';
```

### E.2 Mission Engine Flow

```
MissionScreen receives missionId from route params
        │
        ▼
Load MissionDefinition from data/missions/{id}.ts
        │
        ▼
Initialize or restore MissionRunState from GameContext
        │
        ▼
┌───────────────────────────────────────┐
│          MissionEngine Component      │
│                                       │
│  currentStep = steps[currentIndex]    │
│                                       │
│  switch(currentStep.type):            │
│    'dialogue'   → DialogueStep        │
│    'scenario'   → ScenarioStep        │
│    'choice'     → ChoiceStep          │
│    'simulation' → SimulationStep      │
│    'feedback'   → FeedbackStep        │
│    'explanation'→ ExplanationStep      │
│    'summary'    → SummaryStep         │
│                                       │
│  On step complete → advance index     │
│  On mission complete → navigate to    │
│    /mission/{id}/summary              │
└───────────────────────────────────────┘
```

### E.3 Module-Specific Simulations

Each module has one primary interactive simulation component rendered inside the `SimulationFrame` when the step type is `'simulation'`.

#### Simulation 1: Earth Marketplace (Economy)

```
State:
  balance: 100
  inventory: []
  items: [
    { name: "Food",                  price: 30 },
    { name: "Water",                 price: 10 },
    { name: "Communication Device",  price: 45 },
    { name: "Educational Book",      price: 25 }
  ]
  purchaseHistory: []
  phase: 'shopping' | 'review' | 'summary'

Actions:
  BUY_ITEM    → deduct price, add to inventory, record purchase
  RESET       → restore initial state
  FINISH      → move to review phase

Rules:
  - Cannot buy if balance < item price
  - Total of all items = 110 EC > 100 EC (intentional — forces budgeting)
  - After shopping, Zori comments on choices
  - Overspend attempt triggers explanation dialogue

UI Elements:
  - Balance display (prominent, updates on purchase)
  - Item cards with price, buy button, owned indicator
  - Purchase history sidebar/section
  - "Done Shopping" button
  - Review: what you bought, what you couldn't, why
```

#### Simulation 2: Communication Decoder (Communication)

```
State:
  conversations: [
    { id: 1, dialogue, zoriQuestion, choices, correctId, explanation },
    { id: 2, ... },
    { id: 3, ... }
  ]
  currentConversation: 0
  answers: []
  phase: 'conversation' | 'reflection'

Flow per conversation:
  1. Display human conversation in chat bubbles
  2. Zori asks "What does this mean?"
  3. User selects interpretation from 3 choices
  4. Feedback: correct → explain why; incorrect → explain misconception + retry
  5. Advance to next conversation

Conversations (from PRD):
  1. "Good morning!" → Greeting (not weather report)
  2. "Could you give me a hand?" → Help (not literal hand)
  3. "Thank you for helping me." → Gratitude and politeness

UI Elements:
  - Chat bubble display (Human A / Human B)
  - Zori's question bubble
  - 3 interpretation choices as cards
  - Feedback panel with explanation
  - Conversation progress dots
```

#### Simulation 3: Traffic Crossing (Daily Life)

```
State:
  trafficLight: 'red' | 'yellow' | 'green'
  lightCycle: automated interval (red → green → yellow → red)
  crossingState: 'waiting' | 'crossing' | 'arrived' | 'danger'
  hasCheckedRoad: boolean
  phase: 'observe' | 'learn' | 'practice'

Flow:
  1. OBSERVE: Zori sees the road. Traffic light cycles. Zori asks why colors change.
  2. LEARN: Explain red/yellow/green meanings via choices.
  3. PRACTICE: 
     - Light cycles automatically
     - User chooses action: "Cross now" or "Wait" or "Look both ways then cross"
     - Red + Cross → danger feedback (Zori almost hit, explain why)
     - Green + Cross (without looking) → partial feedback (green ≠ guaranteed safe)
     - Green + Look + Cross → correct!
     - Yellow → contextual feedback

Rules:
  - NEVER imply green = unconditionally safe (PRD §6, Module 3)
  - Safe crossing requires: green light AND checking road is clear
  - Incorrect choices get explanatory feedback + retry

Additional content (after simulation):
  - Short explanation cards for Education, Employment, Cooperation, Social Rules
  - Each is a dialogue step, not a separate simulation

UI Elements:
  - Road scene illustration (CSS-based or SVG)
  - Animated traffic light (3 circles, active state glows)
  - Zori on one side of road
  - Action buttons contextual to current state
  - Result animation (Zori crosses or steps back)
```

### E.4 Knowledge Tracking Schema

```typescript
interface ConceptDefinition {
  id: string;
  moduleId: string;
  title: string;
  description: string;
  icon: string;
}

interface ConceptRecord {
  conceptId: string;
  discoveredAt: number;      // timestamp
  missionId: string;
}

// Tracked per mission:
interface MissionProgress {
  status: MissionStatus;
  currentStepIndex: number;
  attempts: number;           // total attempts across all choices
  discoveredConcepts: string[];
  simulationState: unknown;   // module-specific, serializable
  startedAt?: number;
  completedAt?: number;
}
```

---

## F. ASSET REQUIREMENTS

### F.1 Visual Assets Needed

| Asset | Type | Description | Approach |
|---|---|---|---|
| Zori character | SVG / PNG | 6 expression states (curious, confused, happy, surprised, thinking, celebrating) | SVG illustration, hand-crafted or AI-generated with disclosure |
| Space background | CSS + SVG | Starfield with Earth, deep navy (#080D1C) | CSS gradient + animated dots (pure CSS/JS) |
| FIRST CONTACT logo | SVG | Stylized title treatment | SVG text with custom styling |
| Module icons | SVG | Economy (coins), Communication (speech), Daily Life (city) | Lucide icons or simple custom SVGs |
| Marketplace items | SVG/emoji | Food, Water, Device, Book | Simple illustrated icons or Lucide |
| Traffic light | SVG/CSS | 3-state traffic light | CSS-only component with animated glows |
| Road scene | SVG/CSS | Simple road crossing illustration | CSS/SVG layout |
| Chat bubbles | CSS | Human conversation display | Styled CSS components |

### F.2 Fonts

| Font | Source | Usage |
|---|---|---|
| Space Grotesk | Google Fonts (OFL) | Headings, titles |
| Inter | Google Fonts (OFL) | Body text, dialogue, UI |

### F.3 Asset Strategy

> **Priority: Minimize external dependencies.**

- **Zori character:** Create as a React SVG component with props for expression changes. This keeps it inline, animatable, and avoids image loading issues. If time-constrained, use a well-designed emoji/icon placeholder initially, then upgrade.
- **Backgrounds:** Pure CSS gradients + canvas/CSS animated starfield. No heavy image files.
- **Icons:** Lucide React (already in stack) for all UI icons.
- **Illustrations:** CSS-based compositions where possible. Any AI-generated images must be disclosed.
- **Sound:** Not required by PRD. Skip for MVP.

---

## G. PHASED DEVELOPMENT PLAN

### Phase 1 — Foundation (Est. ~2 hours)

| Task | Details |
|---|---|
| 1.1 | Initialize Vite + React + TypeScript project |
| 1.2 | Install dependencies: tailwindcss, framer-motion, react-router-dom, lucide-react |
| 1.3 | Configure Tailwind with PRD color tokens and fonts |
| 1.4 | Set up folder structure per PRD §9.3 |
| 1.5 | Set up React Router with all 6 routes |
| 1.6 | Create design system: GlassPanel, buttons, typography classes |
| 1.7 | Create ZoriCharacter component (SVG, 6 expressions) |
| 1.8 | Create StarfieldBackground component |
| 1.9 | Build LandingScreen (Screen A) with all required elements |
| 1.10 | Test: app loads, landing displays correctly, CTA navigates |

**Deliverable:** Working app shell with landing page, routing, and design system.

### Phase 2 — Core Engine & State (Est. ~2 hours)

| Task | Details |
|---|---|
| 2.1 | Define all TypeScript types (types/) |
| 2.2 | Implement GameContext + GameReducer |
| 2.3 | Implement StorageService (versioned localStorage) |
| 2.4 | Build DialogueBubble and DialogueSequence components |
| 2.5 | Build ChoicePanel component |
| 2.6 | Build FeedbackCard component |
| 2.7 | Build MissionEngine component (step state machine) |
| 2.8 | Build IntroductionScreen (Screen B) with dialogue sequence |
| 2.9 | Test: intro plays through, can skip, state persists |

**Deliverable:** Working dialogue system, mission engine skeleton, introduction flow.

### Phase 3 — Economy Mission (Est. ~2.5 hours)

| Task | Details |
|---|---|
| 3.1 | Author economy mission data (steps, dialogue, concepts) |
| 3.2 | Build MarketplaceSimulation component |
| 3.3 | Implement buy/budget/reset logic |
| 3.4 | Add Zori reactions to spending decisions |
| 3.5 | Build mission summary for economy |
| 3.6 | Wire into MissionEngine |
| 3.7 | Test: full economy mission flow, balance math, feedback, completion |

**Deliverable:** Complete, playable Economy mission.

### Phase 4 — Communication Mission (Est. ~2 hours)

| Task | Details |
|---|---|
| 4.1 | Author communication mission data (3 conversations, choices, feedback) |
| 4.2 | Build CommunicationDecoder simulation component |
| 4.3 | Build chat bubble display for human conversations |
| 4.4 | Implement choice → feedback → retry flow |
| 4.5 | Test: all 3 conversations, correct/incorrect paths, Zori reactions |

**Deliverable:** Complete, playable Communication mission.

### Phase 5 — Daily Life Mission (Est. ~2.5 hours)

| Task | Details |
|---|---|
| 5.1 | Author daily life mission data (steps, dialogue, concepts) |
| 5.2 | Build TrafficCrossing simulation component |
| 5.3 | Implement traffic light state cycling (animated) |
| 5.4 | Implement crossing logic (red/yellow/green × action choices) |
| 5.5 | Add additional content steps (education, employment, cooperation, social rules) |
| 5.6 | Test: all traffic states, safe/unsafe outcomes, additional content |

**Deliverable:** Complete, playable Daily Life mission.

### Phase 6 — Integration & Polish (Est. ~2 hours)

| Task | Details |
|---|---|
| 6.1 | Build ExplorerScreen (Screen C) with 3 module cards + progress |
| 6.2 | Build SummaryScreen (Screen E) with concept display + replay/return |
| 6.3 | Build ArchiveScreen (Screen F) with overall progress + concept grid |
| 6.4 | Add NavHeader with navigation links |
| 6.5 | Add ScreenTransition animations (Framer Motion AnimatePresence) |
| 6.6 | Add reduced-motion support (prefers-reduced-motion media query) |
| 6.7 | Implement reset progress with confirmation |
| 6.8 | Add "How It Works" modal to landing |
| 6.9 | Responsive design pass (desktop → tablet → mobile) |
| 6.10 | Test: full user journey through all 3 missions |

**Deliverable:** Complete, integrated application.

### Phase 7 — QA & Submission Prep (Est. ~1.5 hours)

| Task | Details |
|---|---|
| 7.1 | End-to-end testing of all flows |
| 7.2 | Accessibility audit (keyboard nav, focus indicators, contrast, reduced motion) |
| 7.3 | Performance check (bundle size, load time, animation smoothness) |
| 7.4 | Bug fixes |
| 7.5 | Create README.md with install/run/deploy instructions |
| 7.6 | Create ATTRIBUTION.md (AI tools, libraries, assets) |
| 7.7 | Deploy to Vercel |
| 7.8 | Verify deployment works |

**Deliverable:** Deployed, tested, submission-ready application.

---

## H. FUNCTIONAL REQUIREMENTS TRACEABILITY

Every FR from PRD §10 mapped to implementation:

| FR | Requirement | Phase | Component(s) |
|---|---|---|---|
| FR-01 | Landing experience | 1 | LandingScreen |
| FR-02 | Introduce Zori | 2 | IntroductionScreen, DialogueSequence |
| FR-03 | Three civilization modules | 6 | ExplorerScreen, ModuleCard |
| FR-04 | Open and complete each mission | 3,4,5 | MissionEngine, MissionScreen |
| FR-05 | Interactive dialogue | 2 | DialogueBubble, DialogueSequence |
| FR-06 | Contextual user choices | 2 | ChoicePanel |
| FR-07 | Explanatory feedback | 2 | FeedbackCard |
| FR-08 | Marketplace simulation | 3 | MarketplaceSimulation |
| FR-09 | Communication simulation | 4 | CommunicationDecoder |
| FR-10 | Road-crossing simulation | 5 | TrafficCrossing |
| FR-11 | Track mission progress | 2 | GameContext, MissionProgress |
| FR-12 | Save progress locally | 2 | StorageService |
| FR-13 | Display mission completion | 6 | SummaryScreen |
| FR-14 | Display discovered concepts | 6 | ArchiveScreen, ConceptCard |
| FR-15 | Allow replaying missions | 6 | SummaryScreen replay action |
| FR-16 | Responsive layouts | 6 | Tailwind responsive utilities |
| FR-17 | Reset saved progress | 6 | ResetConfirmDialog |
| FR-18 | Functioning demo-ready experience | 7 | Full integration test |

---

## I. RISKS & MITIGATIONS

### I.1 Technical Risks

| Risk | Impact | Likelihood | Mitigation |
|---|---|---|---|
| Zori SVG character complexity | Delays Phase 1 | Medium | Start with a simple but appealing design; expression changes via CSS class toggling on facial features, not 6 separate illustrations |
| Traffic light animation timing | Incorrect simulation behavior | Low | Use deterministic intervals with clear state, not real-time physics |
| localStorage quota exceeded | Progress loss | Very Low | GameState is small (<10KB); add try/catch on writes |
| Bundle size bloat | Slow loading | Low | Framer Motion is the heaviest dep (~30KB gzip); no other large libs |
| Mobile simulation usability | Poor touch experience | Medium | Design simulation buttons large enough for touch; test on mobile viewport early |

### I.2 Scope Risks

| Risk | Mitigation |
|---|---|
| Feature creep beyond 3 modules | PRD §14 explicitly prohibits; enforce scope boundary |
| Overly complex animations delaying core work | Implement functionality first, add polish in Phase 6 |
| Attempting AI-generated dialogue at runtime | PRD requires authored, deterministic dialogue; no LLM calls |

### I.3 Missing / Ambiguous Requirements

| Item | PRD Gap | Recommendation |
|---|---|---|
| Zori's exact visual design | PRD says "friendly, small, recognizable" but no specific design | Create a simple alien character: round head, large eyes, small body, antenna — distinctive but simple to implement as SVG |
| "How It Works" content | PRD mentions the button but not the content | Write 3-4 short paragraphs explaining the learning concept: "You are Zori's guide. Explore 3 areas of human life. Make choices. Help Zori understand." |
| Navigation between screens | No explicit nav bar spec | Add minimal top nav (logo + back + archive link) on interior screens; landing has no nav bar |
| Skip intro behavior | "User must be able to skip after seeing it" — first visit only, or always? | Show skip button always; if intro completed, landing CTA goes straight to explorer |
| Module ordering | "User may explore in any order" — are there soft recommendations? | Display in order (Economy → Communication → Daily Life) but all unlocked from start |
| Error states | No spec for what happens on broken localStorage | Degrade gracefully: show fresh state, log warning, never crash |
| Demo video | Listed as deliverable but participant responsibility | Include a note in README about recording; not an implementation task |
| Communication module — retry limit | "Allow another attempt" but no max retries specified | Allow unlimited retries per conversation; track attempt count for analytics |
| Traffic simulation — crossing animation | "Animate the result" — how elaborate? | Simple CSS transition: Zori slides across road or steps back. Keep it functional, not cinematic |

---

## J. DEVELOPMENT PRINCIPLES

1. **Functionality before polish.** Every screen works before any screen is beautiful.
2. **Data-driven missions.** Mission content lives in TypeScript data files, not hardcoded in components.
3. **One reusable engine.** The MissionEngine renders any mission from its definition — no per-mission component trees.
4. **Simulations are pluggable.** Each simulation is its own component, registered by ID, and rendered within the standard MissionEngine flow.
5. **Deterministic behavior.** No randomness, no external API calls, no AI generation at runtime. Every response is authored.
6. **Progressive enhancement.** Core functionality works without animations. Animations enhance but never gate progress.
7. **Test as you go.** Each phase ends with a test checkpoint. No blind "it should work" assumptions.

---

## K. FILE STRUCTURE (Planned)

```
src/
├── app/
│   ├── App.tsx                    # Root component with providers
│   └── routes.tsx                 # Route definitions
├── components/
│   ├── common/
│   │   ├── GlassPanel.tsx
│   │   ├── Button.tsx
│   │   ├── ProgressBar.tsx
│   │   ├── ScreenTransition.tsx
│   │   ├── NavHeader.tsx
│   │   ├── HowItWorksModal.tsx
│   │   └── ResetConfirmDialog.tsx
│   ├── character/
│   │   └── ZoriCharacter.tsx      # SVG with expression props
│   ├── dialogue/
│   │   ├── DialogueBubble.tsx
│   │   └── DialogueSequence.tsx
│   ├── mission/
│   │   ├── MissionEngine.tsx      # Core state machine renderer
│   │   ├── steps/
│   │   │   ├── DialogueStep.tsx
│   │   │   ├── ScenarioStep.tsx
│   │   │   ├── ChoiceStep.tsx
│   │   │   ├── SimulationStep.tsx
│   │   │   ├── FeedbackStep.tsx
│   │   │   ├── ExplanationStep.tsx
│   │   │   └── SummaryStep.tsx
│   │   ├── ChoicePanel.tsx
│   │   └── FeedbackCard.tsx
│   ├── simulations/
│   │   ├── MarketplaceSimulation.tsx
│   │   ├── CommunicationDecoder.tsx
│   │   └── TrafficCrossing.tsx
│   └── progress/
│       └── ConceptCard.tsx
├── screens/
│   ├── LandingScreen.tsx
│   ├── IntroductionScreen.tsx
│   ├── ExplorerScreen.tsx
│   ├── MissionScreen.tsx
│   ├── SummaryScreen.tsx
│   └── ArchiveScreen.tsx
├── data/
│   ├── missions/
│   │   ├── economy.ts
│   │   ├── communication.ts
│   │   └── daily-life.ts
│   ├── dialogue/
│   │   └── introduction.ts
│   └── concepts/
│       └── all-concepts.ts
├── context/
│   ├── GameContext.tsx
│   └── GameReducer.ts
├── services/
│   ├── storage.ts
│   └── progress.ts
├── hooks/
│   ├── useGame.ts
│   ├── useMission.ts
│   ├── useReducedMotion.ts
│   └── useStorage.ts
├── types/
│   ├── mission.ts
│   ├── game.ts
│   ├── simulation.ts
│   └── concept.ts
├── styles/
│   └── globals.css                # Tailwind directives + custom styles
└── assets/
    └── (fonts loaded via Google Fonts CDN)
```

---

## L. SUMMARY

| Metric | Value |
|---|---|
| Total screens | 6 |
| Total missions | 3 |
| Total interactive simulations | 3 |
| Shared components | ~15 |
| Development phases | 7 |
| External APIs | 0 |
| Backend required | No |
| Estimated total effort | ~14.5 hours |

The plan preserves every mandatory requirement from the PRD, introduces no unrelated features, and uses no mockups for required interactions. The architecture is modular enough to maintain and explain, yet complete enough for a polished demo.

**Ready for implementation upon approval.**
