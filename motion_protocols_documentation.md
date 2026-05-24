# ARCHITECT_OS // MOTION_PROTOCOLS.md

This document outlines the animation systems and visual interaction protocols implemented across the **Cyber-Industrial** portfolio.

## 1. CORE ANIMATION PHILOSOPHY
The motion system follows a "System Initialization" aesthetic—precise, rhythmic, and intentional. It balances high-tech visual feedback with professional readability.

## 2. GLOBAL ENTRANCE EFFECTS (JS + CSS)
All major sections utilize an `IntersectionObserver` to trigger entrance animations upon scroll.

- **Trigger:** Element enters viewport (threshold: 0.1).
- **Execution:** 
    - `opacity: 0` to `1`.
    - `transform: translateY(20px)` to `0`.
    - **Duration:** 600ms - 800ms.
    - **Easing:** `cubic-bezier(0.16, 1, 0.3, 1)` (Quart Out).
    - **Staggering:** Children (cards, list items) apply a 100ms incremental delay for a sequential "loading" effect.

## 3. COMPONENT-SPECIFIC PROTOCOLS

### A. System Narrative (Home)
- **Typographic Reveal:** The main headline uses a subtle tracking expansion (letter-spacing) on load to simulate data decryption.
- **Ambient Pulse:** The center "KB" node and status indicators feature a rhythmic opacity pulse (1s duration, ease-in-out) to represent "System Heartbeat."

### B. Service Logs (Experience)
- **Timeline Progression:** The vertical connector line "draws" itself as the user scrolls down, connecting experience nodes.
- **Verification Micro-interactions:** Checkmark icons use a scale-up pop (200ms) when their parent card becomes active in the viewport.

### C. Gallery Log (Projects)
- **Card Elevation:** On hover, project cards subtly translate -4px on the Y-axis and increase shadow spread to create "Physical System Depth."
- **CTAs:** "VIEW_PROJECT" buttons use a background-slide effect (left-to-right) on hover with a color shift to primary neon cyan.

### D. Credentials Log (Certifications)
- **Data Scanning:** Certification cards feature a high-frequency shimmer effect across the "Validated Competencies" badges during entrance.
- **Arrow Interaction:** The redirect arrow rotates 45 degrees or translates slightly to the top-right on hover to indicate external uplink.

### E. Academic Path (Education)
- **Path Highlight:** Coursework badges use a staggered fade-in to lead the eye through the academic progression.

## 4. INTERACTIVE FEEDBACK
- **Navigation Links:** Hover triggers a 2px underline expansion from the center and a 10% brightness increase.
- **Button Press:** Active state triggers a `scale(0.98)` transform for tactile feedback.

## 5. TECHNICAL SPECIFICATIONS
- **Frame Rate Target:** 60fps.
- **Accessibility:** 
    - Supports `prefers-reduced-motion`. 
    - If enabled, all transforms are disabled, and only simple `opacity` fades are applied.
- **Implementation:** Native CSS Transitions and Keyframes, orchestrated by a lightweight Vanilla JS observer.

---
**STATUS: OPTIMAL // END_DOCUMENT**
