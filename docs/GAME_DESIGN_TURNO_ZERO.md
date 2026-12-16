# CODE QUEST — TURNO ZERO
## Game design and visual direction

**Status:** Approved direction for redesign  
**Date:** 2026-12-16  
**Branch:** `rebuild/architecture-baseline`

## Product promise
CODE QUEST is an adventure game in which the player learns programming and data analysis by solving practical problems inside recognizable workplaces. It must feel like a game first, not like a course dashboard decorated with game elements.

## Visual direction
The supplied Kodree mobile advertisement is the visual reference for detailed 16-bit pixel-art environments and characters; readable HUD with level, XP and mission status; clear progression; compact progress and quest panels; and an executable coding challenge visibly connected to the current mission. Do not copy Kodree's fantasy setting, branding, layout pixel-for-pixel or proprietary assets. CODE QUEST settings remain grounded in real places and work situations.

Official palette: cyan `#00E5F5`, blue `#087BFA`, violet `#5427E8`, magenta `#D000E8`.

The supplied LUCIDEAS SOLUTIONS logo is the official intro logo. Preserve its original artwork and transparency; do not pixelate, redraw or place it on an opaque black rectangle. It is a brand asset, separate from the 16-bit game-world art.

## Narrative frame
The protagonist joins a specialist intervention team called in when organizations face operational failures nobody can explain. Each assignment takes the player to a different workplace. The apparent one-off incidents gradually reveal a shared anomaly affecting records, processes and systems.

The player learns Python, SQL, Excel and analytics as tools needed to investigate and solve each case. The subjects are not separate fantasy worlds: they are practical tools used across the same connected adventure. The recurring mystery is a narrative thread, not an excuse to make workplaces magical or supernatural.

## Core cast (working names)
- **Ada — Operations lead:** assigns cases, explains objectives and connects the story.
- **Beppe — Technician:** understands systems and equipment; helps inspect operational clues.
- **Marta — Data analyst:** helps interpret tables, measurements, anomalies and relationships.
- **The Supervisor:** an unexplained presence associated with the recurring data anomaly.

Names and character designs remain editable until their in-game presentation is reviewed.

## Mission loop
1. Short narrative hook and concrete operational problem.
2. Explore the environment; inspect objects and speak with characters.
3. Collect evidence and identify what needs fixing.
4. Learn the required concept through a short explanation, worked example and synchronized code walkthrough.
5. Complete several comprehension checks with progressive difficulty.
6. Write and execute code against the mission's actual data/problem.
7. Complete an applied final challenge or boss task.
8. Receive a verified reward, see the consequence and unlock the next story beat.

Progression depends on demonstrated mastery, not merely elapsed time, clicks or XP. The entry assessment must place the learner appropriately and must not reset a demonstrated intermediate/advanced learner to beginner content.

## Season one — proposed sequence
- **Prologue — The supermarket is wrong:** impossible stock and inconsistent prices; Python fundamentals and first data checks.
- **Case 02 — Airport lost property:** duplicated records and missing owners; structured data, search and introductory SQL.
- **Case 03 — Glass-eye factory:** production and quality-control records disagree; grouping, counts and joins.
- **Case 04 — Defective-mannequin warehouse:** inventory and classification failures; Excel cleaning, filters and summaries.
- **Case 05 — Motor Vehicle archive:** incompatible records and incorrect associations; relational data and reconciliation.
- **Season finale — The central system:** combine Python, SQL, Excel and analytics to trace the shared anomaly.

The user's collection of unusual real-world environments remains part of the wider world catalogue. This six-case sequence is the proposed first season, not a deletion of other environments.

## Screen architecture
- **Intro:** official LUCIDEAS SOLUTIONS logo, original transparent asset, then title/entry.
- **HQ:** team, case briefing, current objective, player progress and next available assignment.
- **World scene:** full 16-bit environment with navigable character, interactive objects and concise dialogue.
- **Mission HUD:** objective, status, skill focus and progress; must not obscure the playable scene.
- **Learning interaction:** concise explanation and visual/code walkthrough embedded in the story.
- **Code terminal/lab:** editor, run action, output and mission-specific validation.
- **Mission result:** what was fixed, skills demonstrated, reward and next narrative hook.
- **World map/case board:** clear linear story order with optional replay/exploration.

Phone layout is the primary reference, but the same experience must adapt to tablet and desktop without stretching a mobile HUD awkwardly.

## Learning and game design constraints
- Academy and Game presentations share learning content, assessments and progress.
- Python and SQL are the first developed subjects; Excel and analytics enter through shared operational cases.
- Every environment must teach transferable skills, not merely act as a decorative background.
- Keep dialogue concise and information scannable.
- Reward verified learning outcomes, not XP farming.
- The player must always understand where they are, what happened, what to do next and why the skill matters.

## Implementation sequence and acceptance gates
1. Audit existing screens, navigation, world scene, assets and learning engine against this direction.
2. Establish 16-bit art direction, HUD grid, typography, sprites, environment scale and responsive rules.
3. Integrate the supplied logo as a distinct transparent brand asset.
4. Redesign intro, HQ/case board and first supermarket mission as one coherent vertical slice.
5. Connect explanation, multiple checks, executable code and mission completion to the narrative.
6. Validate phone, tablet and desktop interactions, accessibility, performance and mandatory tests.
7. Expand the proven system to subsequent cases.

Do not declare the redesign complete or publish an APK until mandatory CI checks pass and the actual build artifact is verified. Do not merge the existing draft PR without the user's explicit approval.
