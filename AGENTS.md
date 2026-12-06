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
- Use a calm, matte palette: deep navy (`#0b1320`) for the page and dark blue (`#111c2d` / `#132033`) for cards.
- Give information cards one subtle border (`1px solid rgba(255, 255, 255, 0.07)`). Do not use neon outlines, colored card borders, or glowing card shadows.
- Reserve mint for primary actions and active progress. Use orange sparingly for streaks or a single important accent.
- Give each of the five bottom-navigation icons its own clear accent color; mark the active destination with a separate, clean mint indicator.
- Integrate the panda into the Home header or a card with soft edges and no prominent glow; keep it supportive and compact.
- Preserve the five connected main navigation destinations: **Progress**, **Routines**, **Home** (the central starting point), **Focus**, and **Goals**. Keep Home visually central in the navigation.

## Panda Mascot (auto-reactive + Panda Studio)

- The panda on Home and next to the Focus timer automatically switches style based on user activity — no manual outfit buttons on Home.
- **Sport / Fitness mode** (Sport/Fitness routine scheduled or active today): sixpack abs, mint sweatband, dumbbell with bicep curls.
- **Focus / Study mode** (Focus timer running or School/Study routine scheduled today): mint headphones and study glasses.
- **Cozy / Low Energy mode** (Daily Check-in set to Low today): soft blanket and warm tea mug.
- **Sleepy mode** (after 21:00 or Evening routine scheduled today): nightcap and sleepy eyes.
- **Streak King / Freeze Shield**: golden crown at 7+ day streak, ice-blue shield when Streak Freezes are available.
- Accessories are drawn as part of the panda SVG and never overlap text.
- **Pop-up celebrations** (`window.pandaMascot.showPopup` / `triggerCelebration`) appear at the bottom of the screen when: a routine is fully completed ("Routine complete!"), a task is checked off (short bounce), a streak milestone is reached (3, 7, 14, 30 days), or a Focus session is completed.
- **Panda Studio** (Style & Panda in Profile): live preview with customizable Eyes (Classic, Sparkle, Chill), Ears (Classic, Fluffy, Pink inside), Top (None, Mint Hoodie, Varsity Jacket, Sport Tank), Bottom (Standard, Joggers, Shorts, Denim). Active routine styles always remain clearly visible on top of studio clothes.
- Panda Studio customization is stored in `pandaStudioLook` localStorage key; applies across all pages via `window.pandaMascot.updateAppearance()`.

## Streak Danger Alerts

- If the user has a streak (streak >= 1), has no activity today in `activityDates`, and it is after 19:00 (or when the Preview Streak Danger toggle is on in Panda Studio), the panda enters a **danger mood** with worried eyebrows, nervous eyes, an animated sweat droplet, and a wobble animation.
- A compact warning card **Streak at risk! 🔥** appears below the Panda card on Home, only when danger is active.
- The **Save Streak** button shows the first pending task or a quick mini-task; checking it off makes the panda cheer immediately with "Streak saved! 🔥".
- The danger mood clears as soon as the user completes any task or focus session that day.

## Bamboo Coins & Panda Shop

- Every user starts with **50 Bamboo Coins** (`bambooCoins` in `appData`).
- Earn coins automatically on completions: **+5 Bamboo Coins** per task completed, **+15** per fully completed routine, and **+20** per finished Focus session.
- The current **Bamboo Coin balance** (`🎋 [X]`) is displayed in Panda Studio and subtly on Home.
- In Panda Studio (Style & Panda in Profile), a **Panda Shop** is available where users can unlock backgrounds (Mint Arena, Cozy Cabin, Starlight Night) and Emotes (Backflip, Victory Dance) using Bamboo Coins.
- Free users can earn coins and freely preview/activate items without paying; this is a fun way to earn extra items. Plus users do not double-pay — coins are shared and items are permanently unlocked for the account.

## Weekly "Panda Recap" on Progress

- A sleek **Weekly Panda Recap** card is added to `progress.html` that automatically shows the stats from the past 7 days:
  • Completed Tasks & Routines this week
  • Focus Time this week (in minutes/hours)
  • Bamboo Coins Earned this week
  • Top Panda Persona of this week (e.g. "Athlete Mode 💪", "Deep Focus 🎧", "Cozy Mode 🍵" or "Streak King 👑" with the corresponding SVG panda next to it!).
- The panda persona is determined by the most common auto-mood during the week.

## Interface writing

- Write concise, natural, practical English for labels, empty states, and notifications.
- Avoid generic motivational slogans, vague encouragement, and AI-sounding copy. Prefer direct wording that describes the next useful action or the information shown.

## Product behavior

- **Routines** are user-created sequences of multiple activities in a fixed order. Each activity can have its own automatic timer. Routine execution must provide **Pause, Resume, Skip, Previous, and End** controls.
- Let users schedule routines for any combination of Monday through Sunday, with **Every day** and **Weekdays** shortcuts. New routines default to all seven days; older saved routines without days also remain scheduled every day.
- Show only routines scheduled for the user's current local weekday in Home's **Today's Schedule**. Display each routine's scheduled days on the Routines page.
- Each routine's options menu must provide working **Edit Routine** and **Delete Routine** actions. Editing supports the routine name, category, time, scheduled days, and ordered tasks; preserve completion state for tasks that remain.
- In both new-routine and edit-routine forms, put **+ Create Custom** and a ready-to-use custom task name/duration input before **Or pick from Quick Library**. The routine library has horizontally selectable main categories (**Sport & Fitness**, **Morning**, **School & Study**, **Self Care**, **Evening**, **Productivity**), subcategories, and clickable task chips with default minutes. Search live across all categories and subcategories, independent of the selected category; selected chips append editable tasks in order. When there are no matches, point users back to the custom task input.
- Let each routine optionally enable a local reminder with a required `HH:MM` time. Show its bell and time on routine cards, and only notify on days that routine is scheduled.
- Provide **Routine Notifications** in Profile's **Notifications & Sound** section with browser permission status, an enable action, a test notification, and an optional daily Streak reminder (default time 19:30). The Streak reminder must not fire once a routine task or completed Focus session has been recorded that day.
- Check reminder times against the local clock at a short interval and deduplicate each reminder by date in `localStorage`. Show an in-app banner when system notifications are unavailable or not allowed.
- Treat these as local, foreground reminders: a browser timer cannot reliably run after the app is closed. Do not promise closed-app delivery; true scheduled push notifications require a Push API subscription and a server.
- The Routine Runner shows the current and next activity, step count, and remaining time. Store its active step and timestamp-based timer state in `localStorage` so it can recover after reloads.
- New routine activities default to **5 minutes**; older activities without a saved duration use the same fallback. Keep activity durations between 1 and 1440 minutes.
- **Focus** is a standalone concentration session for one specific task with a configurable timer. It is not a routine.
- Let a Focus session optionally link to one active Goals target. On completion, add the exact focused minutes to minute-based goals, add minutes divided by 60 (rounded to two decimals) to hour-based goals, and add one to other unit-based goals. Persist the session date, duration, task, and linked goal, then refresh Home and Progress totals.
- Offer **Off** and **Soft Rain** to everyone, with **Brown Noise**, **Gentle Clock**, and **Forest** as Plus sounds. Generate sounds locally with the Web Audio API; do not require external audio files. Keep sound off by default, provide a volume control, play sound only while the Focus timer runs, and pause it while the page is hidden or the timer is paused. Stop sound when the timer completes or the page is left.
- Provide an optional **Timer Chime** setting under Profile's **Notifications & Sound** category. Keep it off by default, synthesize it locally with Web Audio, and play it when a Focus or Pomodoro timer finishes.
- Place a compact **Daily Check-in** directly below the Home greeting. Let users choose **Low**, **Steady**, or **High** energy, save the choice by local calendar date, allow changes during that date, and use concise practical copy that reflects the selected energy.
- Track unique active calendar dates from completed routine tasks, fully completed Focus sessions, and Daily Check-ins. Calculate streaks from those dates and preserve the history in `localStorage`.
- Award every user one Streak Freeze for each newly reached 7-day streak milestone (days 7, 14, 21, and so on). Plus users also receive five bonus Freezes once per calendar month. Automatically spend one only to bridge exactly one missed calendar day between active days, and persist the protected date and Freeze balance. Show the available balance and any save/reward notice on Home and Progress.
- Make the Home streak badge open a compact, theme-aware **Streak & Freezes** dialog. Show the current and best streak, a month-navigable calendar, completed/frozen/inactive/today states with a legend, and the available Freeze balance.
- Show the same streak calendar, current/best streak, Freeze balance, legend, and brief English usage guidance in a **Streak Calendar & Freezes** section on Progress. Derive the best streak from recorded active and Freeze-protected dates; do not keep a separate unsynchronized total.
- Explain the streak in concise English: daily activity can keep a streak going, a Streak Freeze protects an eligible missed day, every 7-day streak earns one Freeze, and Plus adds five monthly bonus Freezes.
- Keep **Progress** retrospective: completed activities, history, and statistics. Keep **Goals** forward-looking: longer-term objectives, targets, and milestones.
- In both new-goal and edit-goal forms, put **+ Create Custom Goal** and editable title, target, unit, and description fields before **Or pick a Goal Preset**. Provide a live search across the entire preset library grouped into **Sport & Fitness**, **Study & Skills**, and **Health & Habits**, with subcategories and clickable presets that fill their title, target, unit, and goal category. When there are no matches, point users back to custom entry. Make goal editing available from the Goals page and preserve current progress and completion state where applicable.
- Do not conflate routine completion, focus sessions, historical progress, or future goals; connect them only where the product behavior calls for it.
- The Home profile button opens a compact **Profile Hub** showing the user's name and Free/Plus plan, followed by five separate destinations: **Account & Sync**, **Style & Panda**, **Stay Scheduled Plus**, **Notifications & Sound**, and **Help & Backup**. Each destination is a short screen with a clear **← Back to Profile** button; do not return to one long settings list.
- Keep cloud login, sync status, manual sync, logout, and display-name editing inside **Account & Sync**. Put all theme choices and Panda Studio accessories in **Style & Panda**. Put the Plus page link and clearly marked demo plan switch in **Stay Scheduled Plus**.
- Keep routine notification permission, test notification, Daily Streak Reminder, and Timer Chime settings together in **Notifications & Sound**. Keep **Replay App Guide**, **What's New**, and backup actions in **Help & Backup**.
- Provide **Export Backup** and **Import Backup** in **Help & Backup**. Export only the app's local state as a versioned JSON file; validate the backup format and required data before replacing local state, ask for confirmation, and report errors clearly. Backups remain free for all accounts.
- Link to the root-level `privacy.html` from the Profile Hub and `plus.html`. Keep the policy mobile-first, theme-aware, and clear about local storage, optional Supabase sync, data use, and deletion.
- Put **Delete Account & Data** at the bottom of **Account & Sync** behind an explicit confirmation. Stop pending cloud writes, delete the signed-in user's `user_app_state` row, sign out, remove only Stay Scheduled-owned `localStorage` keys, then return to a clean app. If deletion fails, preserve local data and show an error. Browser-only code must not claim to delete the Supabase Auth identity; that requires a secure server-side deletion service.
- Persist the profile name and selected theme in `localStorage`; update the Home initials and greeting immediately, and apply the theme to all five pages through `data-theme` CSS variables.
- Keep **Midnight Navy** (default, rich navy with mint accents) and **Clean Light** (white surfaces and dark text) available on Free. **Warm Paper**, **Emerald Dark**, and **Royal Gold** are Stay Scheduled Plus themes.
- Use active-theme CSS variables for Focus duration buttons so their backgrounds, numbers, and labels retain strong contrast in all four themes. Frame the Home panda image with a soft background that adapts to the selected theme.
- Present theme choices clearly in Profile's **Style & Panda** section. Clearly label Plus-only themes and extras, and provide a low-pressure link to the Plus page without gating core routines, Focus, Progress, or Goals behavior.
- On the first visit, show a short, mobile-friendly four-step **App Guide**. Use the `ss_onboarding_done` localStorage key to track completion; let users enter their name, skip or replay the guide, and optionally add one of the prepared example routines or start empty.
- Keep the App Guide visual, concise, and theme-aware. Explain the free, ad-free product; distinguish Routines from Focus; introduce streaks, Streak Freeze, and Daily Energy Check-in; and provide Back, Next, and Skip controls.
- Add **Replay App Guide** and **What's New** actions to Profile's **Help & Backup** section. The What's New view summarizes current app features and can be reopened at any time.
- Maintain an `APP_VERSION` and a persisted `seenFeatures` list for one-time feature tips. Increment the version when releasing new features. Show a short, dismissible **Got it** tip the first time a user opens Streak & Freezes or Focus Sound, and show version updates once until acknowledged. Keep tips restrained, accessible, and consistent with the active theme.
- Provide **Account & Cloud Sync** in Profile's **Account & Sync** section. Support Log In/Create Account, show the signed-in email and sync state, allow manual sync and log out, and show a small Home cloud indicator only after a successful sync.
- Keep local mode fully usable when signed out. On login, load that user's `public.user_app_state.app_data`; if no row exists, upload the current local app state as the starting point. Do not overwrite local data after a failed cloud read.
- After each app-state change, debounce an upsert to `user_app_state` by `user_id` for the signed-in user. Surface authentication and sync errors in clear English; require passwords to be at least six characters.

## Technical conventions

- Use clean HTML, CSS, and JavaScript. Keep the existing approach unless the codebase grows enough to justify splitting styles or scripts into modules.
- Implement timers from an absolute start/end time or monotonic elapsed time (for example, `Date.now()` or `performance.now()`), not by relying only on a `setInterval` countdown. Reconcile elapsed time after background-tab throttling, reloads, or pauses so timers remain accurate.
- Store user data in `localStorage` with a clear, consistent structure, and keep persisted state and rendered UI in sync.
- Keep focus-session records and linked goal updates in the shared `localStorage` data so Focus, Home, Goals, and Progress remain consistent.
- Generate focus sounds with Web Audio nodes and synthesized noise/tones only; keep them optional, quiet by default, and stopped or suspended whenever a session is not actively audible.
- Link `manifest.json` from every app page and keep PWA paths relative to support GitHub Pages subdirectories. Register `service-worker.js` only in secure contexts; cache all local pages, styles, scripts, the manifest, and referenced images, update the cache version when the shell changes, and handle notification clicks within the app scope.
- Use `images/panda.png` as the PWA icon and notification icon. Keep notification UI concise, permission-aware, and consistent with the English interface.
- Load the official Supabase JS v2 CDN, then `supabase-config.js`, before `script.js` on all five core pages and `plus.html`. Keep the project URL and publishable key in the root config; use only the browser-safe publishable/anon key, never a service-role or secret key.
- Use the project-specific Supabase URL and the existing `public.user_app_state` table (`user_id`, `app_data`, `updated_at`). Scope reads and upserts to the authenticated user's ID.
- Enable row-level security on `user_app_state`. Allow `SELECT` only when `auth.uid() = user_id`; allow `INSERT` only with that condition; and allow `UPDATE` only when the existing row and its new value both satisfy that condition. Never permit a user to read or change another account's row.
- Keep the five destinations and their shared navigation consistent across pages.
- Leave at least **130px** of bottom padding in the main app container so the final content can scroll clear of the fixed navigation.

## Project layout

- Keep the five core app pages and the supporting `plus.html` page in the project root: `index.html`, `routines.html`, `focus.html`, `progress.html`, `goals.html`, and `plus.html`.
- Keep the shared app styles and behavior in the root-level `style.css` and `script.js`.
- Keep all app images, including navigation icons and the panda, in the root-level `images/` directory. Use clean lowercase filenames with hyphens, such as `panda.png`, `panda-192.png`, `panda-512.png`, and `icon-progress.png`.
- Reference local images, stylesheets, scripts, and pages with relative paths and never a leading slash (for example, `images/panda.png`, `style.css`, or `routines.html`). This keeps links working when GitHub Pages serves the app from a repository subdirectory.
- Keep project specifications and reference notes in the root-level `docs/` directory.
- Keep the privacy policy in root-level `privacy.html`; it is a supporting page, not a sixth main-navigation destination.
- Keep the PWA `manifest.json` and `service-worker.js` in the project root.
- Keep the manifest app identity stable with `id`, a relative `start_url`/`scope`, standalone display, portrait orientation, theme/background colors, and a valid PNG icon marked for `any maskable` use.
- Keep the Supabase client configuration in the root-level `supabase-config.js`, loaded after the Supabase CDN script and before the shared app script on every page.
- Preserve these locations when adding or updating pages and assets. Keep every reference in sync when renaming an asset; do not remove image assets.

## Monetization

- Do not add external ads, disruptive pop-ups, or aggressive upgrade prompts.
- Keep the free version fully useful for the core product.
- Keep Cloud Sync and backups included for every account on both plans.
- Free includes up to three routines, two active goals, Midnight Navy and Clean Light themes, Off and Soft Rain focus sounds, the standard panda, and the 7-day chart.
- Stay Scheduled Plus includes unlimited routines and active goals, routine duplication and transition breaks, all themes (including Royal Gold), all Focus sounds (including Forest) and Pomodoro Auto-Cycle, Panda Studio accessories, and the 30-day activity heatmap.
- Everyone earns one Streak Freeze for each 7-day streak milestone; Plus grants five additional Freezes once per calendar month.
- Free routine/goal limits must be enforced when creating items and explained with a calm link to `plus.html`. Preserve existing data when a plan changes; do not delete over-limit routines or goals.
- Keep Plus demo and trial access clearly marked as local previews until a real billing provider and server-validated entitlement system exist. Never imply that a payment was taken or that the browser-only plan state is a secure subscription.
- Keep `plus.html` as an informational/preview page, not a sixth main-navigation destination. Retain the five shared navigation destinations and theme-aware, mobile-first app width.
- Keep `plus.html` compact and phone-scannable, with short comparison cells for Cloud Sync, Routines, Active Goals, Streak Freezes, App Themes, Focus Sounds, Focus Timer, Panda Outfits, and Progress Insights. Benefit cards should use at most one short sentence each; avoid long feature lists, sound names, theme names, or technical explanations.

## Change and verification rules

- Preserve existing functionality and image assets. When an asset needs a new filename or location, update all references and keep the path relative.
- Check mobile layouts and touch interactions for UI changes.
- Keep interface copy in English and follow the visual identity above in new or revised UI.
