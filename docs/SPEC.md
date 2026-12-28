# Lightning Returns: Final Fantasy XIII — Bespoke Doomsday Clockwork Guide Spec

## 1. Visual Identity & Navigation Paradigm (100% Distinct from FFXIII & FFXIII-2)
- **Theme:** **Doomsday Clockwork / Gothic Celestial Timepiece** inspired directly by the 13-Day Doomsday Clock in Luxerion, the Ark's brass astrolabe, and Nova Chrysalia's cathedral stonework.
- **Navigation Shell (Zero Clone of FFXIII or FFXIII-2):**
  - **Sticky Top 13-Day Clockwork Ribbon (`60px`):** Displays the custom `DoomsdayClockCrest` (13-hour Roman numeral dial), interactive horizontal **Day Ribbon (`D0`–`D14`)** for immediate day-jumping, wide `Ctrl K` Search trigger, and `Save & Sync` status control.
  - **Right-Docked Celestial Index Spine (`252px` on `lg:`, accessible slide-over drawer on `<lg`):** Holds the Doomsday Completion Gauge (`overallDone / overallTotal`), vertical Codex sector links (`Clockwork Hub`, `13-Day Schedule`, `Side Quests`, `Canvas of Prayers`, `Last Ones & Lair`, `Bestiary`, `Garbs & Gear`, `NG+ & Trophies`) with live counts, and pinned `Spoilers` / `Theme` / `Backup` controls.
  - **Accessible `<h1>` across all viewports:** Strictly one visible/accessible `<h1>` at every breakpoint (never nested inside `<button>`, never hidden solely inside a `display: none` desktop aside).
- **Palette & Typography (`Playfair Display` + `Rajdhani` clock numerals + `Inter` reading copy):**
  - **Obsidian Belfry Dark Mode (default):** `#0b0908` blackened bronze-obsidian canvas with GPU-composited faint brass clockwork tick marks (`body::before`), `#141110` solid forged-iron `.lr-plate` surfaces (zero `backdrop-filter`), burnished brass gold (`#d4a24c`), cathedral crimson (`#e11d48`) Doomsday/cutoff accents, `#f5efe6` warm ivory ink.
  - **Cathedral Vellum Light Mode:** `#f8f4ec` warm illuminated vellum canvas, `#ffffff` crisp plates, `#1c1613` espresso ink, deep bronze (`#9a6b1e`) & crimson (`#be123c`).
  - **Framing:** Sharp `2px` architectural double-ruled gothic brass borders (`.lr-plate`) and beveled gold CTAs (`.lr-bevel-cta`) — zero rounded SaaS card bubbles.

## 2. Completionist Scope & Full Reference Encyclopedia
- **Day 0–14 Time-Managed Hourly Schedule:** Balanced first-playthrough 100% route clearing day-scaling bosses before Day 6/7, locking in Extra Day (Day 13 Ultimate Lair) via all 5 Main Quests + 40–50+ Side Quests, flagging every hard time-window cutoff (`Whither Faith` 23:45 Day 1, `Where Are You, Holmes?` Day 1 only, `The Avid Reader` vs. `To Save the Sinless` mutual exclusion, `The Angel's Tears` 4-day cadence, `Last One Standing` NG+ turn-in), and Day 14 Final Day Cathedral PONR.
- **Full Trackers:** All 66 Side Quests (`20` Luxerion, `16` Yusnaan, `22` Wildlands, `8` Dead Dunes), all 83 Canvas of Prayers (`13/14/25/18/13`) with species-extinction warnings, all 31 `Ω` Last One extinction counters + Floor 1–33 Ultimate Lair schematic, and all 43 PS3 / 42 Steam-Xbox Trophies & Achievements (clearly marking the 6 NG+ Forge achievements and zero Hard Mode requirement).
- **Full Reference Encyclopedia (Open by Default):**
  - **Bestiary:** Complete species roster with base Normal HP + Day/Difficulty scaling formula, exact extinction counts, 6-element damage affinities, verbatim Stagger conditions, Normal/Hard/Last One drops, plus detailed boss/superboss telegraphs (`Noel+`, `Snow+/++`, `Caius`, `Grendel/Parandus`, `Aeronite`, `Ereshkigal`, `Bhunivelze` & 2-phase `Bhunivelze+`).
  - **Garbs, Weapons, Shields, Accessories, Items & Shops:** Complete 92-Garb catalog (`90` on stock PC — documenting `Tomb Raider` inclusion and `Midgar's Flower Girl` / `Siegfried` PC exclusions!), Weapons, Shields, Accessories, Recovery Items, Day-scaled Outfitter/Forge shops, and NG+ Forge Upgrading rules with clickable `Dropped By` Bestiary links and `Ctrl+K` global lookup.
- **Custom Inline SVGs (Light + Dark Adaptive):** `DoomsdayClockCrest`, `DayHorizonBanner`, `ScheduleMatrixSvg` (verified Day 1–14 regional/cutoff window matrix), and `UltimateLairSvg` (verified Floor 1–33 Last One species descent schematic).

## 3. Sync, Security & Edition Contract
- Standalone `firestore.rules` scoped strictly to `/users/{userId}/guides/ff13-lr` (`schemaVersion: 2`), conditional strict CSP, lazy Firebase loading (`authHint`), 3-way merge (`checked`, `notes`, `reviewedCutoffs`, `platform`), validated backup export/import, and zero developer/backend jargon.
