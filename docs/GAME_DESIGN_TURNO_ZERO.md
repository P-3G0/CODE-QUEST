# CODE QUEST — TURNO ZERO
## Game design and visual direction

**Status:** Approved direction for demo  
**Date:** 2026-12-16  
**Branch:** `rebuild/architecture-baseline`

## Product promise
CODE QUEST is an adventure game in which the player learns programming and data analysis by solving practical problems inside recognizable workplaces. It must feel like a game first, not like a course dashboard decorated with game elements.

## Visual direction — canonical environment reference
The user's supplied supermarket screenshot is the canonical art-direction reference for **all game environments**. Reuse its visual language consistently:
- detailed, high-density 16-bit pixel art;
- isometric / elevated three-quarter view with a readable floor plan;
- bold dark pixel outlines, rich saturated cyan/blue/violet/magenta lighting;
- warm tiled floors, strong perspective, layered shelves, counters, crates and small props;
- characters and environmental storytelling integrated into the scene;
- dense but legible composition, with enough open floor space for navigation and interaction.

This exact supermarket scene is the style base for future levels. Change the location-specific architecture, props, NPCs and palette accents while preserving pixel scale, perspective, outline weight, lighting, texture density and scene readability. Do not substitute generic flat vector art, geometric placeholder shapes, low-detail 8-bit art, or fantasy landscapes. The reference's supermarket layout itself is not copied into other settings; only its art direction is reused.

**Asset status:** The user supplied the reference image in chat (1672 × 941, WEBP). The GitHub connector available in this workflow supports text files and does not support binary upload from the chat attachment. The binary still needs to be committed as `public/art-reference/supermarket-base.webp`; do not claim that it has been saved until the file exists in the repository. This document records the approved art direction in the meantime.

Official palette: cyan `#00E5F5`, blue `#087BFA`, violet `#5427E8`, magenta `#D000E8`.

The supplied LUCIDEAS SOLUTIONS logo is the official intro logo. Preserve its original artwork and transparency; do not pixelate, redraw or place it on an opaque black rectangle. It is a brand asset, separate from the 16-bit game-world art.

## Selectable protagonists
The demo must offer four selectable avatars:
1. **Il Nerd Tranquillo:** deliberately chubby gamer, acne, messy hair, glasses, hoodie, cola and potato chips. His initial appearance should be humorous and endearing, never cruelly caricatured.
2. **La Mente Brillante:** preserve the approved magenta-haired girl with headphones and dark/purple outfit.
3. **Il Preciso:** classic office employee, short-sleeve white shirt, dark tie, thick glasses and briefcase.
4. **La Ribelle Digitale:** preserve the approved rebellious girl with dark long coat and cyan accents. The previously proposed fourth male avatar is removed.

Each avatar has five visual evolution stages, tied to demonstrated progress:
- Level 1: novice / original look.
- Level 5: apprentice, first practical accessories.
- Level 10: hacker, technical clothing and tools.
- Level 20: elite operator, advanced outfit and digital effects.
- Level 30: Matrix-inspired legendary form, dark coat, digital aura and signature effects.

The final forms must remain recognizably the same four characters, not four copies of one generic hacker. All avatars have identical learning mechanics and difficulty.

## Narrative frame
The protagonist joins a specialist intervention team called in when organizations face operational failures nobody can explain. Each assignment takes the player to a different workplace. The apparent one-off incidents gradually reveal a shared anomaly affecting records, processes and systems.

The player learns Python, SQL, Excel and analytics as tools needed to investigate and solve each case. The subjects are not separate fantasy worlds: they are practical tools used across the same connected adventure. The recurring mystery is a narrative thread, not an excuse to make workplaces magical or supernatural.

## Mission loop — mandatory demo sequence
1. **Briefing:** Ada introduces the incident, the people involved and a concrete objective.
2. **Exploration:** navigate the 16-bit environment, inspect objects and speak with NPCs; gather clues.
3. **Problem discovery:** connect clues to the operational issue and identify what data is needed.
4. **Short explanation:** teach one Python concept with a concise example.
5. **Guided walkthrough:** show code and output step by step, with the active line and changing values clearly visible.
6. **Progressive comprehension checks:** multiple questions/tasks, from recognition to application; feedback explains mistakes.
7. **Python lab:** write and execute code against the mission's actual data using the existing isolated Pyodide worker.
8. **Applied boss challenge:** solve a complete inventory problem independently; validate result and code behavior.
9. **Mission result:** explain what was fixed, award XP only for verified completion, evolve avatar when a threshold is reached, and reveal a narrative clue.

A player must understand where they are, what happened, what to do next and why the skill matters. Back/continue navigation must preserve the mission state.

## Demo scope — vertical slice
**Playable:** Prologue / Mission 001 — *Il supermercato impazzito*, Python only.

The demo proves:
- four-avatar selection and persistence;
- character evolution model and preview across five stages;
- the canonical 16-bit art direction applied to the supermarket scene;
- the complete nine-step mission loop above;
- real Python execution through the existing Pyodide Web Worker;
- mission completion, XP and progress persistence;
- responsive interaction on phone, tablet and desktop.

**Coming soon:** SQL, Excel, Data Analytics, Power BI, Statistics, Data Analysis and AI. These must appear as clearly marked locked/coming-soon subjects on the world map/catalog, not as fake playable lessons.

## Increasingly absurd world progression
The tone becomes more absurd with each assignment while educational rigor and difficulty increase. Use the user's approved environment catalogue, including the glass-eye factory, wax museum in August heat, defective mannequin warehouse, airport lost-property office, running hot-tub showroom, inflatable car-dealership mascot factory, impound yard, taxidermy lab, ventriloquist convention, goose-down pillow factory, motor-vehicle paper archive, haunted-castle removal company, orthopedic shop, nativity-figure factory, retired TV-set warehouse, truffle-dog training center, wig shop, dismantled amusement-ride depot, antique-doll clinic, alarm-siren factory, sacred-furnishings shop, snail/worm farm, mattress-testing center, denture factory and the other approved settings.

The absurdity is in the situation, dialogue and operational edge cases; the underlying tasks remain realistic and transferable. Complexity grows by skill mastery, not merely by making the story stranger.

## Screen architecture
- Intro: official transparent LUCIDEAS SOLUTIONS logo.
- Avatar selection: four protagonists, short profiles and evolution preview.
- HQ / case board: team, active assignment, player progress and coming-soon subjects.
- World scene: full 16-bit environment, character, clickable objects and concise dialogue.
- Mission HUD: objective, level, XP, skill focus and progress without obscuring play.
- Learning interaction: concise explanation and synchronized code walkthrough.
- Python terminal/lab: editor, run action, output and mission-specific validation.
- Mission result: verified outcome, reward, avatar evolution and next narrative clue.

## Acceptance gates
Do not call the demo complete until all are true:
- supplied base artwork is committed at `public/art-reference/supermarket-base.webp` and rendered in the game scene;
- official intro logo is the newly supplied LUCIDEAS asset, not the old logo;
- all four avatars can be selected and persist after refresh;
- evolution is deterministic, level-based and visually distinct for each avatar;
- every mission step is navigable and state is preserved;
- Python runs in the worker and the boss challenge validates correct and incorrect solutions;
- XP is awarded once, only after verified completion;
- coming-soon subjects are visible but not falsely playable;
- desktop, tablet and mobile E2E tests pass;
- production build and Android debug build pass; no APK/release is declared ready before mandatory CI passes.

Names and character designs can be refined after the user reviews the demo. Do not merge the existing draft PR without explicit approval.
