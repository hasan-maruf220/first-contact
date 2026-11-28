# FIRST CONTACT
## Product Requirements Document (PRD)
### Antigravity Master Development Specification

**Product:** FIRST CONTACT — Understanding Humanity  
**Version:** 1.0  
**Project Type:** Interactive Web Application  
**Hackathon Theme:** Alien Onboarding  
**Development Model:** Individual / Solo  
**Primary Development Tool:** Google Antigravity

---

# 1. PRODUCT OVERVIEW

## 1.1 Product Vision

FIRST CONTACT is an interactive civilization-learning experience in which users help an extraterrestrial visitor understand fundamental aspects of human society.

The alien character, Zori, arrives on Earth with absolutely no understanding of human civilization.

Zori does not understand:
- Money and economic exchange.
- Human language and communication.
- Social relationships.
- Education and employment.
- Transportation and everyday rules.
- Cooperation and social responsibilities.

The user becomes Zori's Human Civilization Guide.

Through interactive storytelling, realistic scenarios, decision-making activities, and simulations, users introduce Zori to the fundamental concepts of human society.

The experience must be educational, entertaining, visually engaging, and accessible to someone with no prior knowledge of the concepts being taught.

## 1.2 Core Product Philosophy

**Do not simply tell users how humanity works. Let them experience how humanity works.**

The application must prioritize:
1. Learning through interaction.
2. Learning through practical scenarios.
3. Learning through mistakes and feedback.
4. Explanations that assume zero prior knowledge.
5. Storytelling that makes learning memorable.

## 1.3 Product Objectives

- Build a functioning interactive learning experience.
- Demonstrate the Alien Onboarding hackathon theme clearly.
- Teach fundamental concepts of human civilization.
- Introduce concepts without assuming background knowledge.
- Make learning entertaining through Zori's personality.
- Demonstrate meaningful technical implementation.
- Deliver a complete, polished, demonstrable MVP.

---

# 2. HACKATHON COMPLIANCE — MANDATORY REQUIREMENTS

This section has the highest priority.

Antigravity MUST follow these requirements throughout development.

## 2.1 Participation Requirements

The hackathon is strictly individual.

- This project must represent one participant's original contribution.
- Do not introduce team collaboration features or shared project submissions.
- AI-assisted development is permitted.
- The participant must understand and be able to explain the implementation.
- Significant AI usage and external resources must be disclosed.

## 2.2 Theme Requirement

Selected theme: **Alien Onboarding**

Official requirement:

Create an interactive learning experience that introduces a concept without relying on assumed background knowledge.

The implementation MUST demonstrate:

1. An unfamiliar learner perspective.
2. Introduction of concepts from fundamental principles.
3. Interactive learning rather than passive reading.
4. Clear explanations of unfamiliar terminology.
5. Meaningful feedback after user decisions.
6. Demonstrable progression in understanding.

## 2.3 Theme Compliance Rules

The application MUST NOT become:
- A conventional quiz application.
- A collection of static educational articles.
- A generic chatbot with an alien avatar.
- A static collection of illustrations.
- A slide presentation disguised as an application.

The alien must participate meaningfully in the learning experience.

Every major learning module must contain:
- An unfamiliar situation.
- A question from Zori.
- An explanation or discovery.
- An interactive activity.
- Feedback based on the user's decision.
- A clear learning outcome.

## 2.4 Development Requirements

- Substantial development must occur during the official hackathon period.
- A working implementation is mandatory.
- Previously developed components, if any, must be disclosed.
- Use only resources with appropriate usage rights.
- Do not misrepresent functionality.
- Maintain an accessible source-code repository.

## 2.5 Submission Requirements

Prepare the application to support these final deliverables:

1. Project name and description.
2. Selected theme.
3. Problem statement and proposed solution.
4. Technical implementation explanation.
5. Accessible source-code repository.
6. README with installation instructions.
7. 2–5 minute demonstration video.
8. Evidence of theme compliance.
9. AI tools and third-party resource acknowledgments.
10. Functional deployment link, if available.

The final project must be ready for Devpost submission.

IMPORTANT: Do not invent hackathon deadlines, eligibility requirements, or judging weights. The participant must verify these using the official Devpost event page.

---

# 3. TARGET USERS

## 3.1 Primary User

A person who wants to understand human society through interactive exploration.

The learner may have no previous knowledge of the topic being introduced.

## 3.2 Learning Design Principles

- Use simple language.
- Explain unfamiliar words before relying on them.
- Use visual examples.
- Introduce one new concept at a time.
- Avoid unexplained technical terminology.
- Give contextual examples.
- Provide corrective feedback without humiliating the learner.
- Make all learning interactions understandable without external instructions.

## 3.3 Secondary Audience

Hackathon judges evaluating:
- Originality.
- Theme compliance.
- Interactive learning.
- Technical implementation.
- Product functionality.
- Presentation quality.

---

# 4. PRODUCT STORY AND CHARACTER

## 4.1 Main Character: Zori

Zori is an extraterrestrial explorer who has arrived on Earth to study human civilization.

Character personality:
- Curious.
- Friendly.
- Intelligent but unfamiliar with human culture.
- Occasionally humorous.
- Easily surprised by unusual human behavior.
- Interested in asking questions.

Zori must be visually recognizable throughout the application.

## 4.2 Character Behavior

Zori should:
- Ask questions about unfamiliar situations.
- React to the user's decisions.
- Express confusion when concepts are misunderstood.
- Celebrate discoveries.
- Reference previously learned concepts where appropriate.
- Gradually demonstrate improved understanding.

Zori must not behave like a generic AI assistant.

Use authored, contextual dialogue and deterministic reactions for the MVP.

## 4.3 Narrative

Opening narrative:

"An explorer from a distant civilization has arrived on Earth. The planet is full of strange behaviors, unfamiliar symbols, unusual objects, and mysterious social systems.

Zori has one mission: understand how humans live.

But there is a problem.

Zori does not understand anything about human civilization.

Fortunately, you are here to help."

---

# 5. APPLICATION STRUCTURE

Build a focused web application with the following main experiences.

## 5.1 Screen A — Landing / First Contact

Purpose: Introduce the product and establish the story.

Required elements:
- FIRST CONTACT logo and title.
- Cinematic Earth/space background.
- Zori character illustration or animation.
- Short introductory narrative.
- Primary CTA: "Begin First Contact".
- Secondary action: "How It Works".

Interactions:
- Begin First Contact opens the introduction experience.
- How It Works explains the learning concept.
- Smooth entrance animations.

Do not overcrowd the landing screen.

## 5.2 Screen B — Introduction

Purpose: Introduce Zori and the user's role.

Required elements:
- Zori character.
- Dialogue interface.
- Short narrative sequence.
- User role: Human Civilization Guide.
- Continue button.

The introduction should explain why Zori needs to learn about Earth.

The user must be able to skip the introduction after seeing it.

## 5.3 Screen C — Civilization Explorer

Purpose: Present the three main learning modules.

Display exactly three primary civilization categories:

1. ECONOMY
   Understanding money and exchange.

2. COMMUNICATION
   Understanding language and human interaction.

3. DAILY LIFE
   Understanding how humans live together.

Each module should display:
- Module title.
- Short description.
- Visual illustration.
- Progress status.
- Start/continue action.

The user may explore modules in any order.

Do not introduce unrelated primary modules in the MVP.

## 5.4 Screen D — Interactive Mission

This is the core product experience.

Every mission should support:
- Zori's dialogue.
- Scenario presentation.
- Contextual illustrations.
- Interactive choices or actions.
- Explanations.
- Immediate feedback.
- Continue/retry interaction.
- Mission completion.

The mission experience must be genuinely interactive.

Do not implement it as a series of static slides.

## 5.5 Screen E — Discovery Summary

Purpose: Reinforce learning.

Display:
- What Zori discovered.
- Key concepts explained.
- Knowledge acquired.
- Mission completion state.
- Option to replay.
- Option to return to civilization explorer.

## 5.6 Screen F — Knowledge Archive

Purpose: Provide a compact record of discovered knowledge.

Display:
- Completed missions.
- Learned concepts.
- Overall exploration progress.
- Previously discovered concepts.

This screen is a supporting feature, not a separate educational module.

---

# 6. CORE LEARNING MODULES

The MVP must contain three complete learning missions.

Each mission must be independently functional.

## MODULE 1: ECONOMY — HOW HUMANS USE MONEY

### Learning Objective

Teach the alien why humans use money to exchange goods and services.

### Starting Scenario

Zori enters a human marketplace.

Zori observes a person exchanging a rectangular piece of paper for food.

Zori asks:

"Why would someone exchange a perfectly good piece of paper for a fruit?"

### Concepts to Introduce

1. What money is.
2. Why people exchange goods and services.
3. Buying and selling.
4. Prices and value.
5. Limited resources and budgeting.
6. Saving money.

### Interactive Simulation: Earth Marketplace

The learner receives 100 Earth Credits.

Available items:

| Item | Price |
|---|---:|
| Food | 30 EC |
| Water | 10 EC |
| Communication device | 45 EC |
| Educational book | 25 EC |

The learner must choose what to purchase.

Requirements:
- Display starting balance.
- Display item prices.
- Allow purchases.
- Calculate remaining balance.
- Prevent purchases beyond available funds.
- Display a purchase summary.
- Explain the consequences of spending decisions.
- Allow the simulation to restart.

Use EC as fictional educational currency.

Do not present this fictional currency as real-world financial information.

### Example Dialogue

Zori:

"I have 100 Earth Credits. Can I purchase everything?"

System:

"Let's calculate the total cost."

If the learner attempts to purchase everything:

"Zori, your available money is limited. You cannot purchase everything with your current balance."

Explain budgeting and opportunity cost in simple language.

### Learning Outcome

The learner understands:
- Money is a commonly accepted medium of exchange.
- Goods and services have prices.
- Spending reduces available resources.
- Saving helps people prepare for future needs.

---

## MODULE 2: COMMUNICATION — HOW HUMANS UNDERSTAND EACH OTHER

### Learning Objective

Introduce human communication through language, meaning, context, and social interaction.

### Starting Scenario

Zori observes two humans speaking.

One human says:

"Could you give me a hand?"

Zori becomes confused.

Zori asks:

"Why does this human want another person's hand?"

### Concepts to Introduce

1. What communication means.
2. Spoken and written language.
3. Meaning and context.
4. Greetings and politeness.
5. Nonverbal communication.
6. Digital communication.

### Interactive Simulation: Decode Human Communication

Present short conversations and ask the learner to explain their meaning.

Example 1:

Human A: "Good morning!"

Human B: "Good morning! How are you?"

Zori asks:

"Are they exchanging information about the weather?"

The learner explains that this is a greeting used to begin a friendly interaction.

Example 2:

Human A: "Could you give me a hand?"

Possible interpretations:
- They need physical assistance.
- They want someone to help them.
- They are asking for a new hand.

The learner selects the contextual meaning.

Example 3:

Human A: "Thank you for helping me."

Zori asks:

"Why does this human say thank you?"

Explain gratitude and politeness.

### Interaction Requirements

- Display conversation bubbles.
- Allow the user to select interpretations.
- Show Zori's reaction.
- Explain the correct interpretation.
- Introduce the role of context.
- Provide additional examples.

### Learning Outcome

The learner understands:
- Communication transfers information and meaning.
- Words can have different meanings depending on context.
- Greetings help people interact.
- Politeness and gratitude influence social relationships.

---

## MODULE 3: DAILY LIFE — HOW HUMANS LIVE TOGETHER

### Learning Objective

Teach basic everyday social systems through an interactive city scenario.

### Starting Scenario

Zori explores a human city.

It observes:
- People crossing roads.
- Students attending school.
- People traveling to work.
- Shops and public places.
- Traffic signals.

Zori asks:

"Why do humans follow so many strange rules?"

### Concepts to Introduce

1. Public rules.
2. Transportation.
3. Education.
4. Employment.
5. Cooperation.
6. Social responsibility.

### Interactive Simulation: Crossing the Human City

The alien approaches a busy road.

There are three traffic-light states:
- Red.
- Yellow.
- Green.

The learner must teach Zori how to cross safely.

The simulation must explain:
- Red means stop.
- Yellow means prepare to stop or proceed cautiously according to local traffic rules.
- Green permits movement when it is safe and the crossing is clear.

Never imply that green guarantees safety without checking the surroundings.

### Simulation Requirements

- Display a road-crossing scenario.
- Show traffic-light states.
- Let the learner choose an action.
- Animate the result.
- Explain the decision.
- Provide corrective feedback.

### Additional Learning Content

Introduce short, simple explanations:

Education:
"Humans go to school to learn knowledge and develop skills."

Employment:
"People perform work to provide useful services or create products, often receiving money in return."

Cooperation:
"People work together because some tasks are easier and more successful when shared."

Social rules:
"Shared rules help people live together safely and fairly."

### Learning Outcome

The learner understands:
- Why communities have shared rules.
- Why people study and work.
- How transportation systems operate.
- Why cooperation is important.

---

# 7. LEARNING ENGINE

The learning engine is a central technical requirement.

Create a reusable mission framework rather than writing three completely separate applications.

## 7.1 Mission Structure

Each mission should contain:

- Mission ID.
- Mission title.
- Learning objective.
- Starting scenario.
- Zori dialogue.
- Concept explanation.
- Interactive activity.
- Possible user decisions.
- Correct and incorrect feedback.
- Learning summary.
- Completion state.

## 7.2 Mission Progression

Use the following state progression:

NOT_STARTED
→ INTRODUCTION
→ EXPLORATION
→ INTERACTION
→ FEEDBACK
→ DISCOVERY
→ COMPLETED

The learner must not be forced to complete all missions in a fixed order.

## 7.3 Feedback System

Feedback must be educational.

Correct answer:
- Acknowledge the discovery.
- Explain why it is correct.
- Let Zori express understanding.

Incorrect answer:
- Do not simply display "Wrong".
- Explain the misconception.
- Give a useful clue.
- Allow another attempt.

## 7.4 Knowledge Tracking

Track:
- Completed missions.
- Discovered concepts.
- Number of attempts.
- Mission progress.
- Completion timestamps.

Use progress tracking to demonstrate learning, not to claim scientifically measured knowledge or intelligence.

---

# 8. USER INTERFACE AND VISUAL DESIGN

## 8.1 Visual Direction

Design style:

**Cinematic futuristic science-fiction meets friendly interactive education.**

The application should look like a polished indie game rather than a conventional school learning management system.

Visual characteristics:
- Deep navy backgrounds.
- Subtle purple and cyan lighting.
- Glass-like panels.
- Soft glowing highlights.
- Carefully controlled gradients.
- Rounded cards.
- Smooth transitions.
- High-quality illustrations.
- Clear typography.
- Consistent spacing.

Suggested colors:

| Purpose | Color |
|---|---|
| Primary background | #080D1C |
| Secondary background | #111A30 |
| Primary accent | #6C8CFF |
| Secondary accent | #36D9D0 |
| Highlight | #B78AFF |
| Main text | #F4F6FF |
| Secondary text | #A5AEC4 |
| Success | #55D6A2 |
| Warning | #FFCA75 |

## 8.2 Typography

Use:
- Inter for body text.
- Space Grotesk for headings.

Maintain readability.

## 8.3 Character Design

Zori should be:
- Friendly.
- Small and recognizable.
- Visually expressive.
- Consistent across all screens.
- Appropriate for a general audience.

Use a consistent character design across dialogue, landing, and mission-completion experiences.

## 8.4 Animation

Use Framer Motion for:
- Screen transitions.
- Character entrance.
- Dialogue appearance.
- Button feedback.
- Mission progress.
- Simulation state changes.
- Completion celebrations.

Animations must be smooth and purposeful.

Respect reduced-motion preferences.

## 8.5 Responsive Design

The application must support:
- Desktop.
- Laptop.
- Tablet.
- Mobile browsers.

Prioritize desktop and laptop while ensuring that the interactive simulations remain usable on mobile.

## 8.6 Accessibility

- Readable text sizes.
- Sufficient color contrast.
- Keyboard navigation.
- Clear focus indicators.
- Buttons with understandable labels.
- No color-only communication.
- Reduced-motion support.
- Clear feedback for interactive choices.

---

# 9. TECHNICAL ARCHITECTURE

## 9.1 Technology Stack

Frontend:
- React.
- TypeScript.
- Vite.

Styling:
- Tailwind CSS.
- Custom reusable components.

Animation:
- Framer Motion.

Icons:
- Lucide React.

State management:
- React state and Context where appropriate.

Data:
- Structured TypeScript objects or JSON.

Persistence:
- Browser LocalStorage.

Deployment:
- Vercel or Netlify.

Source control:
- GitHub.

## 9.2 Storage Requirements

No external backend is required for the MVP.

Persist:
- First-visit status.
- Introduction completion.
- Mission progress.
- Completed concepts.
- Simulation progress.
- Basic user preferences.

Use versioned local storage keys and safe parsing.

Handle unavailable or corrupted storage gracefully.

Provide a reset-progress option with confirmation.

Do not collect unnecessary personal information.

## 9.3 Suggested Folder Structure

src/
- app/
  - App.tsx
  - routes.tsx
- components/
  - common/
  - character/
  - dialogue/
  - navigation/
  - progress/
  - simulations/
- features/
  - introduction/
  - explorer/
  - economy/
  - communication/
  - daily-life/
  - archive/
- data/
  - missions/
  - dialogue/
  - concepts/
- hooks/
- context/
- services/
  - storage/
  - progress/
- types/
- styles/
- assets/

Keep business logic separate from presentation components.

## 9.4 Architecture Requirements

- Reusable mission engine.
- Reusable dialogue component.
- Reusable choice and feedback components.
- Separate simulation logic.
- Centralized progress tracking.
- Typed mission data.
- Error handling.
- No unnecessary dependencies.
- No unnecessary external APIs.

---

# 10. FUNCTIONAL REQUIREMENTS

The following requirements are mandatory.

| ID | Requirement | Priority |
|---|---|---|
| FR-01 | Display the landing experience | Must |
| FR-02 | Introduce Zori | Must |
| FR-03 | Display three civilization modules | Must |
| FR-04 | Open and complete each mission | Must |
| FR-05 | Support interactive dialogue | Must |
| FR-06 | Support contextual user choices | Must |
| FR-07 | Provide explanatory feedback | Must |
| FR-08 | Implement the marketplace simulation | Must |
| FR-09 | Implement the communication simulation | Must |
| FR-10 | Implement the road-crossing simulation | Must |
| FR-11 | Track mission progress | Must |
| FR-12 | Save progress locally | Must |
| FR-13 | Display mission completion | Must |
| FR-14 | Display discovered concepts | Must |
| FR-15 | Allow replaying completed missions | Must |
| FR-16 | Support responsive layouts | Must |
| FR-17 | Support resetting saved progress | Must |
| FR-18 | Provide a functioning demo-ready experience | Must |

---

# 11. NON-FUNCTIONAL REQUIREMENTS

## Performance
- Fast initial loading.
- Avoid unnecessary libraries.
- Optimize image assets.
- Avoid unnecessary re-renders.
- Keep animations smooth.

## Reliability
- No broken navigation.
- No dead buttons.
- No incomplete mission states.
- No invalid simulation calculations.
- No progress loss during ordinary navigation or refresh.

## Security and Privacy
- No unnecessary collection of personal information.
- No exposed API keys.
- No insecure handling of user data.
- No unauthorized external data transmission.

## Maintainability
- TypeScript throughout the application.
- Reusable components.
- Clear naming conventions.
- Modular architecture.
- Documented important logic.

---

# 12. TESTING AND ACCEPTANCE CRITERIA

Antigravity must test the actual running application.

## 12.1 Landing Tests
- Application loads.
- Start button works.
- Introduction opens.
- Navigation works.

## 12.2 Economy Tests
- Starting balance is correct.
- Item prices are displayed.
- Purchases update the balance.
- Overspending is prevented.
- Results are calculated correctly.
- Reset works.

## 12.3 Communication Tests
- Conversations display correctly.
- Choices are selectable.
- Feedback corresponds to the selected choice.
- Explanations are understandable.
- Users can retry.

## 12.4 Daily Life Tests
- Traffic states display correctly.
- User decisions trigger appropriate responses.
- Unsafe decisions receive explanations.
- Safe crossing requires checking the road is clear.

## 12.5 Progress Tests
- Completed missions are recorded.
- Progress survives page refresh.
- Replaying a mission works.
- Reset clears the appropriate stored data.

## 12.6 Accessibility Tests
- Buttons are keyboard accessible.
- Text remains readable.
- Responsive layouts work.
- Reduced-motion preference is respected.

## 12.7 Educational Testing

Test with people unfamiliar with the concepts being introduced.

Record:
- What they understood.
- Where they became confused.
- Which explanations were unclear.
- What changes were made.

Do not fabricate user testing or learning results.

## Definition of Done

A feature is complete only when:
1. It is implemented.
2. It is usable.
3. Its main interactions work.
4. It has been tested.
5. It does not break existing features.

---

# 13. MVP SCOPE AND DEVELOPMENT PRIORITIES

## Phase 1 — Foundation
- Project setup.
- Routing.
- Design system.
- Landing page.
- Character components.

## Phase 2 — Learning Framework
- Introduction.
- Dialogue engine.
- Mission framework.
- Feedback components.
- Progress management.

## Phase 3 — Learning Modules
- Economy.
- Communication.
- Daily Life.

## Phase 4 — Integration
- Civilization Explorer.
- Knowledge Archive.
- Local persistence.
- Responsive design.

## Phase 5 — Quality Assurance
- Functional testing.
- Educational testing.
- Bug fixing.
- Accessibility.
- Performance.

## Phase 6 — Submission Preparation
- Deployment.
- GitHub repository.
- README.
- Screenshots.
- Demo video.
- Devpost description.
- AI and resource disclosure.

---

# 14. STRICT SCOPE CONTROL

The MVP must remain focused.

DO NOT implement these unless the core product is already complete:

- Multiplayer.
- User accounts.
- Social networking.
- Leaderboards.
- Complex RPG mechanics.
- Payment systems.
- External AI chatbot.
- Subscription systems.
- Administrative dashboards.
- Unrelated educational modules.
- Unnecessary backend services.

Do not sacrifice core functionality for extra features.

A complete three-mission experience is better than ten incomplete missions.

---

# 15. AI AND THIRD-PARTY RESOURCE DISCLOSURE

Maintain an accurate development record containing:

- AI coding assistants used.
- AI-generated assets.
- Third-party libraries.
- External visual assets.
- Relevant licenses.
- Pre-existing components, if any.

Do not claim all work was manually written if AI-assisted development was used.

The final Devpost description must accurately disclose significant AI and external resource usage.

---

# 16. FINAL PRODUCT QUALITY STANDARD

The completed application must feel like a coherent, polished product.

It must not feel like:
- A generic AI-generated template.
- A static educational website.
- An unfinished student dashboard.
- A basic multiple-choice quiz.

It should feel like an interactive journey through human civilization.

The story, character, interface, simulations, feedback, and learning progression must work together.

The primary judging demonstration should make the Alien Onboarding requirement immediately obvious.

---

# 17. FINAL INSTRUCTIONS TO ANTIGRAVITY

You are acting as the lead software engineer and implementation agent for FIRST CONTACT.

Follow these instructions:

1. Read and understand this entire PRD before implementation.
2. Treat the Hackathon Compliance section as mandatory.
3. Create a short implementation plan before coding.
4. Inspect the existing workspace before creating or modifying files.
5. Build the application incrementally.
6. Use React, TypeScript, and the specified stack unless a genuine technical limitation requires a change.
7. Do not replace required functionality with static mockups.
8. Do not add unrelated features.
9. Do not use placeholder buttons for required interactions.
10. Use original or appropriately licensed visual assets.
11. Keep the character and visual identity consistent.
12. Test each completed feature.
13. Run the application and verify the actual user experience.
14. Fix discovered bugs before moving to final delivery.
15. Keep the implementation understandable so the participant can explain it.
16. Maintain a development log of implemented features, testing, and external resources.
17. Do not falsely claim a feature is complete when it has not been tested.
18. Do not invent user-testing results.

## Required First Response

Before writing application code, provide:

A. PRD understanding summary.  
B. Hackathon compliance checklist.  
C. Proposed application architecture.  
D. Screen and component breakdown.  
E. Implementation milestones.  
F. Potential technical risks.  
G. Initial asset requirements.

Then begin implementation after presenting the plan.

**FINAL MISSION:**

Build FIRST CONTACT as a complete, functional, visually polished, interactive educational experience that genuinely satisfies the official Alien Onboarding theme.

Remember:

**The goal is not to make an alien look at human civilization. The goal is to make an alien understand human civilization.**