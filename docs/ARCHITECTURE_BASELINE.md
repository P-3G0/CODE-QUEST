# CODE QUEST — Architecture Baseline

**Version:** 1.0  
**Date:** 2026-12-11  
**Status:** Baseline for rebuild planning; implementation has not started.  
**Repository baseline:** `main` at `6e1952da04b40b9d66f4e582c4bac42241f6d4b8`

## 1. Product requirements

CODE QUEST is a modular learning platform for Web and Android, aimed at users aged 16+. The product is online-first: network failures, timeouts and provider outages must be handled explicitly.

Initial subject catalog:
- Python
- SQL
- Data Analytics
- Excel
- Power BI
- Statistics
- Data Analysis
- AI

The full catalog structure must be supported from the beginning, while content is developed progressively, starting with Python and SQL. Learners choose which **AVVENTURA** to follow.

### Learning model
- Initial assessment and adaptive recommendations, with learner freedom to explore.
- Hierarchy: subject → modules → AVVENTURE → missions → lessons → exercises and assessments.
- Lessons are composed of reusable, typed content blocks. Adding a lesson must not require a bespoke React screen.
- Structured, reviewed and versioned learning content.
- Configurable assessment: entry tests, progressive checks, exams and practical projects.
- CODE QUEST certificates are internal attestations, not accredited professional qualifications.

### Experience and visual identity
- **Academy** and **Game** modes share the same learning content, exercises and progress; only presentation changes.
- **Modern** and **retro 16-bit game** presentations. The game world uses the supplied 16-bit reference; the interface theme may alter UI chrome, not replace the real-world setting.
- Current palette: cyan `#00E5F5`, blue `#087BFA`, violet `#5427E8`, magenta `#D000E8`.
- Essential profile only: username, email and settings.
- No social network, public profiles, chat, leaderboards or push notifications.

### Game worlds and real-world environments (updated 2026-12-16)

The adventure must use **recognizable real-life settings**, not fantasy kingdoms, castles, floating islands or generic magical landscapes. The visual treatment is **16-bit pixel art throughout the game environments**, following the supplied Kodree reference for visual density, character scale, color, HUD panels and integrated coding challenge. The reference's fantasy scenery is not adopted: CODE QUEST uses recognizable real-world settings. The setting is a playful simulation of real contexts, not a fantasy world.

Initial environment/world candidates:
- Supermarket: shelves, checkout, inventory, prices, promotions and stock control.
- Warehouse/logistics: racks, parcels, barcode scanning, orders, picking and dispatch.
- Office: spreadsheets, documents, email workflows, reporting and task automation.
- Analytical laboratory: samples, instruments, measurements, quality controls and results.
- Production/workshop: machines, process steps, sensors, defects and production data.
- Optional later settings: shop, hospital administration, transport, restaurant and customer service.

Each environment must provide its own visual identity, characters/NPCs, objects, tasks and progression, while reusing the same learning objectives and engine. Exercises should be contextual: Python variables can represent product stock or sample IDs; conditions can validate quality thresholds; loops can process orders or measurements; SQL missions can query inventory, production or laboratory datasets.

Progression is adventure-like but grounded in work and everyday situations: area → task/mission → short explanation with examples → several comprehension checks → practical code challenge → applied final task → unlock next area. Difficulty increases by concept and demonstrated mastery, not merely by elapsed time or XP. The entry assessment must sample multiple skills and determine an appropriate starting point; learners must not be forced back to the beginner path after a higher level is demonstrated.

Environment artwork stays pixel-art/16-bit even when the learner selects the Modern UI theme; the Modern/8-bit preference may change interface chrome and controls, but must not turn real-world game environments into fantasy art or erase their recognizable real-world setting.

### AI tutor
The tutor explains concepts, reviews code, diagnoses recurring mistakes, proposes tailored exercises and recommends next steps. Personalities selectable at any time:
- Professor
- Coach
- Technical mentor
- Study companion
- Game Master

Personality changes tone, never correctness or assessment criteria. Keep the learning engine independent from AI providers. Test local/self-hosted and external free providers before selecting defaults. No provider may be a permanent architectural dependency.

The target user price is zero and the initial operating budget is zero. This does **not** make unlimited AI for an arbitrary number of users technically or economically guaranteed. Design explicit quotas, queueing, fallbacks and cost guardrails; never create automatic paid usage.

### Accounts, privacy and security
- Guest access convertible to a registered account without losing or duplicating progress.
- Email/password, email verification, Google sign-in, account recovery.
- MFA/2FA, session management, API protection, role-based permissions, user-data isolation and abuse controls.
- Admin and editor roles with distinct privileges.
- Privacy controls for retention, export and deletion; collect only data required for a stated purpose.
- Audience starts at age 16; apply relevant rules for minors.
- AI conversation history, user code and detailed learning telemetry should not be retained by default without a defined purpose and transparent user choice.

### Content administration and languages
- Visual editor for subjects, modules, lessons, quizzes, exercises, missions and translations.
- AI-assisted drafting/review/translation, followed by editorial review.
- Draft → review → approval → publication workflow.
- Version history and rollback.
- Italian default, English second language.
- Shared technical glossary and independent versioning of each locale.

### Progress and analytics
- Configurable XP, levels, badges, goals, challenges and rewards.
- Award XP for verified learning outcomes, not clicks or time spent.
- Configurable educational and technical telemetry, minimized and aggregated/anonymized where possible.
- Responsive layout for phone, tablet and desktop; baseline accessibility remains mandatory.

### Delivery and quality
- One codebase for Web, PWA and Android APK; prepare for later Google Play publication.
- Separate development, test and production environments.
- Unit, integration, security, performance, accessibility, browser and Android tests.
- Release blocked when any mandatory check fails.
- Backup, migration validation, export and tested restore.
- The user performs only final practical installation/use testing; implementation and automated QA are technical responsibilities.

## 2. Repository audit baseline

Repository: `P-3G0/CODE-QUEST`  
Default branch: `main`  
Baseline commit: `6e1952da04b40b9d66f4e582c4bac42241f6d4b8`

**Visibility observed during audit: public.** Do not commit credentials, secrets, private user data or operational keys. Repository visibility has not been changed.

### Latest verified CI
Run #112: https://github.com/P-3G0/CODE-QUEST/actions/runs/48787012850

| Check | Result |
|---|---|
| TypeScript | Passed |
| Production Web build | Passed |
| Asset/course checks | Passed |
| Playwright | Failed |
| Mobile E2E | 3 failures |
| Android debug build | Skipped because verification failed |

The mobile failures concern taps/navigation in Python lessons and MiniLab. Playwright reports that elements including `.completion-note` and/or `.next-step.lesson-next-step` intercept pointer events intended for controls. Increasing timeouts or forcing clicks is not a valid fix.

### Existing implementation observed
- React 19, TypeScript, Vite 7, Capacitor 9 and Pyodide.
- Navigation, much application state and progress logic are concentrated in `src/App.tsx`.
- Python lessons 1–5 are dedicated React components rather than being fully rendered from course data.
- Pyodide runs in a Web Worker.
- Progress and assessment data are stored locally in `localStorage`; no account-backed cross-device sync is implemented.
- No complete backend/account system, SQL runtime, AI tutor, admin/editor workflow or central database was found in the audited implementation.
- Existing PWA/service-worker support is not equivalent to cloud synchronization.
- Existing docs describe offline-first behavior, which conflicts with the later product decision that the app requires Internet. Update docs and architecture to reflect online-first behavior, while still handling transient network loss gracefully.

### Reusable assets
Preserve and evaluate:
- Existing UI/design components and palette work.
- Python lessons, quizzes and entry assessment.
- Pyodide worker/runtime.
- Existing progress and XP model.
- PWA manifest/service worker and Capacitor setup.
- Playwright tests, after fixing test design and product behavior.

Do not claim these reusable pieces already constitute the full platform.

## 3. Mobile failure: required diagnosis

This is an interaction/hit-testing defect, not a TypeScript or compilation defect.

Required procedure:
1. Reproduce each failing scenario at the exact mobile viewport used by CI.
2. Capture screenshot, DOM structure, bounding boxes, computed layout/stacking and the element returned by `document.elementFromPoint` at the intended tap coordinates.
3. Identify the actual overlapping/covering element and why it occupies that region.
4. Fix the source layout/DOM structure, not merely the test timeout.
5. Add a regression assertion that the intended control is the hit-tested target and that its action completes.
6. Run the complete desktop and mobile suites.
7. Only then allow Android build to run.

Do not use Playwright `force: true`, JavaScript-triggered clicks or longer timeouts to hide a real touch defect.

## 4. Target architecture

Retain React + TypeScript + Vite + Capacitor as the initial application foundation unless a proof-of-concept demonstrates a concrete blocker. Avoid an unnecessary technology rewrite. Separate concerns through modules and explicit interfaces; begin as a modular monolith, not a microservice system.

### Application modules
1. **App Shell:** navigation, session state, layout and settings.
2. **Identity & Access:** guest identity, registration, login, OAuth, MFA, sessions and roles.
3. **Course Registry:** catalog, versions, locales, prerequisites and course loading.
4. **Content Engine:** versioned schemas and generic lesson-block renderer.
5. **Learning Engine:** lesson flow, exercise lifecycle, assessments, feedback and adaptation.
6. **Execution Runtime:** language adapters independent of UI.
7. **Progress Engine:** attempts, skill mastery, XP, levels, goals and statistics.
8. **AI Orchestrator:** tutor policies, personalities, versioned prompts, provider routing and fallback.
9. **Admin Studio:** authoring, translation, review, approval, publication and rollback.
10. **Data & Privacy:** profile, consent, retention, export, deletion and audit.
11. **Design System:** components, icons, palette, Academy/Game and Modern/8-bit.
12. **Observability:** minimized technical logs, error reporting and aggregate metrics.

### Suggested source layout
```
src/
  app/
  features/
    identity/
    catalog/
    learning/
    progress/
    tutor/
    admin/
    settings/
  core/
    domain/
    contracts/
    validation/
  infrastructure/
    auth/
    database/
    ai/
    storage/
    telemetry/
  runtimes/
    python/
    sql/
  design-system/
  content-renderer/
courses/
  python/
  sql/
  data-analytics/
tests/
  unit/
  integration/
  e2e/
docs/
```

### Data-driven lesson format
Create a versioned, validated schema for course, locale, module, adventure, mission, prerequisite graph, lesson, objective, exercise, quiz and scoring rubric.

Initial reusable block types:
- `explanation`
- `callout`
- `code-example`
- `visualization`
- `interactive-demo`
- `quiz`
- `short-answer`
- `code-exercise`
- `mini-lab`
- `checkpoint`
- `mission-complete`

The renderer owns the implementation of block types; course content supplies validated data. A new lesson should be addable without a bespoke React component.

### Runtime adapters
Define a common contract such as `initialize`, `execute`, `cancel`, `reset` and `dispose`.

- Python: retain Pyodide in a Web Worker; add typed message protocol, timeout, cancellation/termination, bounded output and controlled restart.
- SQL: evaluate PGlite (PostgreSQL in WASM) against SQLite WASM in a proof of concept. Compare startup time, bundle size, IndexedDB persistence, SQL compatibility and Android WebView behavior before choosing.
- A Web Worker improves responsiveness but is not a complete security boundary for hostile code. Never expose backend secrets or privileged data to exercise code.

### Backend and provider independence
Keep provider-facing code behind interfaces:
- `AuthProvider`
- `UserDataRepository`
- `CourseRepository`
- `ProgressRepository`
- `AIProvider`
- `FileStorageProvider`
- `TelemetryProvider`

Supabase may be evaluated as an initial proof of concept because it offers PostgreSQL and authentication capabilities, but it is not pre-approved as an irreversible choice. Compare free-tier limits, pause behavior, MFA, RLS, backup/export, migration path and operational constraints against a self-hosted alternative before selecting. Keep all privileged keys server-side. Enforce row-level authorization for every user-owned record. Version database migrations and test restore procedures.

### Guest-to-account migration
- Store guest progress locally (prefer IndexedDB for structured records).
- Use stable event IDs and idempotent merge logic.
- Prevent duplicate XP, completions and assessment results.
- Define deterministic conflict handling between local and account progress.
- Clearly explain that guest data remains on the original device until account conversion and cannot sync to another device beforehand.

### AI orchestration
All AI requests go through a backend-controlled adapter; never embed provider secrets in the client. Version prompts and tutor policies. The learning engine, not the model, owns assessment outcomes, XP and mission unlocks. Add explicit fallback when AI is unavailable. Apply technical abuse controls without silently triggering paid usage.

### Core data entities (initial proposal)
`profiles`, `user_preferences`, `consents`, `courses`, `course_versions`, `course_translations`, `enrollments`, `lesson_progress`, `exercise_attempts`, `skill_mastery`, `xp_events`, `badges`, `ai_sessions` (optional and retention-controlled), `content_reviews`, `admin_roles`, `audit_events`.

## 5. Rebuild phases and acceptance gates

### Phase 0 — Baseline and safety
- Keep `main` as historical reference; do not rewrite Git history.
- Work on a dedicated rebuild branch.
- Record baseline commit, current tests and artifacts.
- Decide repository visibility before adding any non-public material.
- Design migration for existing `codequest.learning-progress.v1` data; no silent reset.

**Gate:** reproducible baseline and approved architecture.

### Phase 1 — App foundations
Modular shell, navigation, themes, Academy/Game, network/error handling and responsive UI.

**Gate:** desktop/mobile navigation and preference persistence pass automated tests.

### Phase 2 — Content Engine
Versioned course schema, validation, generic renderer, Python lesson migration, prerequisite graph.

**Gate:** add a lesson by editing data only.

### Phase 3 — Execution runtimes
Python worker hardening and SQL runtime proof of concept.

**Gate:** exercises execute, timeout, cancel and reset without freezing UI; no access to privileged credentials.

### Phase 4 — Identity, backend and progress
Guest conversion, auth, MFA, database policies, sync, export/deletion, backup and restore.

**Gate:** isolation tests, idempotent guest merge, export and restore tests pass.

### Phase 5 — AI tutor
Provider comparison, adapter layer, tutor personalities, code review, tailored exercise generation and fallback.

**Gate:** provider can be replaced without changing the learning engine; no provider secret in client bundle.

### Phase 6 — Admin Studio
Visual editor, role permissions, drafts/review/approval/publication, version history, rollback, translations and glossary.

**Gate:** editor submits content, admin approves/publishes it, and rollback is verified.

### Phase 7 — Progress and analytics
Idempotent XP events, levels, badges, goals, dashboard and privacy-aware telemetry.

**Gate:** no duplicate XP; progress is consistent across devices.

### Phase 8 — Web/PWA/Android release
Separate environments, CI gates, security/performance/accessibility tests, Android build and real-device smoke test.

**Gate:** all mandatory checks pass; Web and APK artifacts point to the same verified commit.

## 6. Mandatory CI checks

A release is blocked by any failure in:
1. lint and typecheck;
2. unit tests;
3. course schema/content integrity;
4. integration tests;
5. database migration tests;
6. authorization/RLS and cross-user isolation tests;
7. desktop browser E2E;
8. mobile browser E2E;
9. Python and SQL runtime tests;
10. PWA/service-worker tests;
11. baseline accessibility checks;
12. production Web build;
13. Android build;
14. artifact and commit identity verification.

Tests must verify actual behavior, not merely DOM presence. Never mask interaction defects with forced clicks.

## 7. Known constraints and unresolved proof points

1. **Zero-cost hosting:** free tiers may pause, throttle or change. Continuous production availability cannot be guaranteed at zero cost without self-hosted infrastructure.
2. **Unlimited AI:** not technically guaranteed for unlimited users without compute capacity. Benchmark and provide fallback.
3. **Backups:** some free tiers do not include automated backups. Maintain independent export and tested restore.
4. **Untrusted code:** browser workers are not a complete sandbox security boundary.
5. **Public repository:** visibility must be explicitly confirmed before adding secrets or private operational data.
6. **Android:** a successful build is not equivalent to successful real-device testing.
7. **Certificates:** internal attestations only unless an accredited partnership is established.

## 8. Immediate next steps

1. Inspect and document the failing mobile test's DOM/hit-test evidence.
2. Fix the touch-target defect and add a regression test.
3. Run full CI and verify the Android job is no longer skipped.
4. Prototype SQL runtime alternatives.
5. Compare backend options and free-tier constraints.
6. Begin modular foundations only after the baseline gates are green.

**No application refactor or release is authorized by this document alone.** It is the technical baseline for controlled implementation.
