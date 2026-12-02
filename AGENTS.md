# Stay Scheduled — Project Rules

**Product promise:** “Plan your day. Build your habits. Reach your goals.”

These rules apply to every future change to Stay Scheduled.

## Product and audience

- Build a mobile-first productivity, routine, and goal app for school pupils, students, and adults.
- Keep the experience modern, professional, calm, and mature. It must not feel childish.
- The entire user interface—including navigation, buttons, labels, and notifications—must use consistent English.

## Layout and visual identity

- Design mobile-first and keep the main interface compact and centered, with a maximum width of approximately **520px** on larger screens.
- Use rounded cards, generous whitespace, clear hierarchy, and large, comfortable touch targets on phones.
- Use deep navy as the calm foundation, mint for positive actions and progress, and orange sparingly as a secondary accent.
- Keep the panda recognizable, friendly, and subtly supportive (for example, on Home or at milestones). Do not let it take up too much space or interrupt the user.
- Preserve the five connected main navigation destinations: **Progress**, **Routines**, **Home** (the central starting point), **Focus**, and **Goals**. Keep Home visually central in the navigation.

## Product behavior

- **Routines** are user-created sequences of multiple activities in a fixed order. Each activity can have its own automatic timer. Routine execution must provide **Pause, Resume, Skip, Previous, and End** controls.
- **Focus** is a standalone concentration session for one specific task with a configurable timer. It is not a routine.
- Keep **Progress** retrospective: completed activities, history, and statistics. Keep **Goals** forward-looking: longer-term objectives, targets, and milestones.
- Do not conflate routine completion, focus sessions, historical progress, or future goals; connect them only where the product behavior calls for it.

## Technical conventions

- Use clean HTML, CSS, and JavaScript. Keep the existing approach unless the codebase grows enough to justify splitting styles or scripts into modules.
- Implement timers from an absolute start/end time or monotonic elapsed time (for example, `Date.now()` or `performance.now()`), not by relying only on a `setInterval` countdown. Reconcile elapsed time after background-tab throttling, reloads, or pauses so timers remain accurate.
- Store user data in `localStorage` with a clear, consistent structure, and keep persisted state and rendered UI in sync.
- Keep the five destinations and their shared navigation consistent across pages.

## Project layout

- Keep the five app pages in the project root: `index.html`, `routines.html`, `focus.html`, `progress.html`, and `goals.html`.
- Keep the shared app styles and behavior in the root-level `style.css` and `script.js`.
- Keep all app images, including navigation icons and the panda, in the root-level `foto's/` directory. Reference them with paths relative to the HTML page, such as `./foto's/panda.png`.
- Keep project specifications and reference notes in the root-level `docs/` directory.
- Preserve these locations when adding or updating pages and assets so existing relative links remain valid.

## Monetization

- Do not add external ads, disruptive pop-ups, or aggressive upgrade prompts.
- Keep the free version fully useful for the core product.
- Leave room for an optional **Stay Scheduled Plus** upgrade without making core functionality dependent on it.

## Change and verification rules

- Preserve existing functionality; do not remove or rename assets in `foto's/`.
- Check mobile layouts and touch interactions for UI changes.
- Keep interface copy in English and follow the visual identity above in new or revised UI.
