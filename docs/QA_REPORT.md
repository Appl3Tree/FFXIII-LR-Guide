# Lightning Returns: Final Fantasy XIII — Automated Audit & Browser QA Report

**Repository:** `FFXIII-LR-Guide` (`VITE_GUIDE_SLUG=ff13-lr`)  
**Verification Date:** 2026-12-27  
**Final Automated Gate Status:** ALL GREEN (executed after final source edit)

---

## 1. Automated Repository Checks

| Check | Command | Result | Key Metrics |
|---|---|---|---|
| TypeScript Strict Check | `npm run typecheck` | **PASSED** | `0` errors (`tsc -b`) |
| ESLint | `npm run lint` | **PASSED** | `0` errors, `0` warnings |
| Unit Tests (Vitest) | `npm test` | **PASSED** | `2` files, `19/19` tests passed (`storage.test.ts`, `syncEngine.test.ts`) |
| Data Integrity Audit | `npm run audit:data` | **PASSED** | 15 days (50 blocks, `DAY_META` synced), 66 Side Quests (20/16/22/8), 83 Canvas (13/14/25/18/13), 31 Last Ones (`bestiaryId` linked) + 33 Lair floors, 56 Bestiary entries (0 `"Verified"` jargon), 92 Garbs (90 stock PC), 87 Weapons, 57 Shields, 93 Accessories, 68 Items, 27 Abilities, 122 enemy drop links, 43 Trophies (42 = 1,000G), unique terminal `checkIds`, 0 broken refs |
| Missable Cutoff Audit | `npm run audit:missables` | **PASSED** | Day 1 23:45 `Whither Faith` & 06:00 `Holmes`, `Avid Reader ↔ To Save the Sinless`, NG+ `Last One Standing`, 48 Canvas extinction warnings, Extra Day Eradia rules, Day 13/14 Door of Creation PONR, Floor 16 `Meonekton Ω` guard |
| Search & Spoiler Audit | `npm run audit:search` | **PASSED** | `813` indexed entries, `30` top-5 relevance & target anchor queries verified, `0` spoiler leaks (`Bhunivelze`, `Ereshkigal`, `Aeronite`, `Caius`, `Noel`, `Snow`, `Grendel`, `Parandus`, `Sazh`, `Vanille`, guarded `Fang`) |
| Production Security Audit | `npm audit --omit=dev` | **PASSED** | `0` critical, `0` high, `0` moderate, `0` low (`140` prod deps) |
| Production Build + SPA Fallback | `npm run build` | **PASSED** | Built in `2.74s`; `dist/404.html` generated |

### Production Bundle & Code-Splitting Metrics
- `dist/assets/index-*.js`: **`123.76 kB` (`36.38 kB` gzip)** — slashed **61%** from initial `337.32 kB` (`92.98 kB` gzip) after Pass 5 refactoring (`progressIds.ts` zero-import split, `dayMeta.ts`, `forgeRules.ts`, `LastOneEntry.bestiaryId`, and `React.lazy` on all 7 secondary views & all 4 modals).
- `dist/assets/index-*.css`: `28.90 kB` (`6.75 kB` gzip).
- Lazy-loaded chunks: `daysWalkthrough` (`47.50 kB`), `bestiary` (`46.83 kB`), `sideQuests` (`36.76 kB`), `canvasOfPrayers` (`31.41 kB`), `gearAndShops` (`151.74 kB` / `30.94 kB` gzip), `firebase` (`328.40 kB` / `72.57 kB` gzip, loaded only on Cloud Sync interaction).

---

## 2. Real Headless Chromium QA (3 Viewports × Dark & Light Themes)

Tested against production `vite preview` (`http://127.0.0.1:4178/FFXIII-LR-Guide/`) in managed headless Chromium:

| Viewport & Theme | Screen / State | Horizontal Overflow | Visible `<h1>` | A11y Tree `<h1>` (`ariaSnapshot`) | Console / Page / Network Errors |
|---|---|---:|---:|---:|---:|
| Desktop `1440×900` · Obsidian Belfry Dark | Doomsday Hub, Schedule + `ScheduleMatrixSvg`, Last Ones + `UltimateLairSvg`, Bestiary, Garbs/Gear + `Abilities & Synthesis` | `0 px` | `1` | `1` | `0 / 0 / 0` |
| Desktop `1440×900` · Cathedral Vellum Light | Doomsday Hub, Schedule + `ScheduleMatrixSvg`, Bestiary, NG+ & Achievements | `0 px` | `1` | `1` | `0 / 0 / 0` |
| Tablet `768×1024` · Light & Dark | Doomsday Hub, NG+ & Achievements | `0 px` | `1` | `1` | `0 / 0 / 0` |
| Mobile `390×844` · Dark & Light | Doomsday Hub, Celestial Index Slide-Over Drawer, Schedule + `ScheduleMatrixSvg` | `0 px` | `1` | `1` | `0 / 0 / 0` |

### Browser QA Catches Fixed Before Final Gate
1. **CSP `upgrade-insecure-requests` on HTTP preview:** Caught subresource blocking on local HTTP preview; removed `upgrade-insecure-requests` from the `<meta>` CSP (GitHub Pages enforces HTTPS at the edge) while keeping strict `style-src 'self'`, `worker-src 'none'`, and scoped Firebase origins.
2. **Mobile `390px` Header `14px` Overflow:** Caught the `Index` button extending to `404px` on `390px` viewports; added `min-w-0 truncate` on the header title block and `hidden sm:inline-flex xl:hidden` on the intermediate `Day X` pill, eliminating overflow cleanly (`scrollWidth === 390`, `0 px` overflow).

### Verified Interactive Flows
- **Checkbox & Reload Persistence:** Checked a walkthrough item, reloaded the page, verified checked state persisted in device storage, then restored cleanly.
- **Cross-View Play-Along Navigation:** Switched to Day 8 (`day08-02`), clicked `"Open Linked Canvas Prayer"` → jumped to `Canvas of Prayers` with sticky `"← Return to Day 8 Schedule"` bar → clicked return bar and returned directly to Day 8.
- **Command Palette (`Ctrl+K`):** Opened via keyboard shortcut, searched `"Goblot Hairball"`, verified both `Goblot Hairball` item and `Goblot` Bestiary entry matched, cleared and closed cleanly via `Escape`.
- **Backup & Restore Validation Hygiene:** Submitted malformed/wrong-guide backup text (`{"guideSlug":"wrong-slug","checked":"bad"}`) and verified plain-English alert (`"That file or text is not a valid Lightning Returns guide backup."`) with zero `JSON`/`object`/`array`/`ff13-lr` jargon or untrusted key reflection.
- **Auth & Sync Offline Fallback:** Opened `"Save & Sync"` modal and confirmed zero developer/backend jargon and clean handoff to `"Backup & Restore"`.
- **Default Spoiler-Safe Mode:** Confirmed zero raw `Bhunivelze`, `Fang`, `Sazh`, `Grendel`, or `Parandus` leaks across default rendered surfaces.
- **Native `<select>` Controls:** Exercised region/edition `<select>` dropdowns in Dark & Light modes with zero stacking-context occlusion or clipping.

### Custom Inline SVG Visual Inspection (All 4 SVGs Verified)
- `DoomsdayClockCrest`: Verified 13-hour Roman dial (`I`–`XIII`), non-overlapping crimson pointer (`L40 18`), accurate `XIII` pointing on Days 13–14, crisp contrast in Dark & Light.
- `DayHorizonBanner`: Verified gothic Nova Chrysalia horizon skyline silhouettes clipped cleanly across `1440px`, `768px`, and `390px` in Dark & Light.
- `ScheduleMatrixSvg`: Visually inspected expanded Day 0–14 regional grid in Desktop Dark, Desktop Light, and Mobile `390px` — zero text overlap, crisp crimson cutoff annotations, keyboard-focusable horizontal scroll region on mobile.
- `UltimateLairSvg`: Visually inspected expanded Floor 1–33 4-tier descent schematic (`F1–14`, `F15–28` with `DO NOT SKIP F16 Meonekton Ω`, `F29–32` spheres, `F33 Superboss`) — zero overlap or clipping, spoiler-safe labels.

---

## 3. T2-04 Follow-Up Verification (Complete Bestiary Variants & 123-Sphere Regional Treasure Atlas)

- **Automated Checks (Post-Final-Edit, Exit Code 0):**
  - `npm run typecheck`: **0 errors**
  - `npm run lint`: **0 errors, 0 warnings**
  - `npm test`: **3 files, 28/28 passed**
  - `npm run audit:data`: **PASSED** (`58` Bestiary entries, `11` Slaughterhouse Arena & `3` Story variants resolved, `123` Treasure Spheres [`16`/`27`/`31`/`38`/`4`/`7`] with 100% Head/Arm `LR_ACCESSORIES` parity, zero `"Verified"` jargon)
  - `npm run audit:missables`: **PASSED**
  - `npm run audit:search`: **PASSED** (`939` indexed entries, `38` top-5 relevance queries, **0 spoiler leaks**)
  - `node ff-guides-orchestration/scripts/audit-player-voice.mjs --check FFXIII-LR-Guide`: **PASSED (0 copy candidates)**
  - `npm run build`: **PASSED** (`dist/assets/treasureSpheres-*.js` cleanly lazy-loaded at `53.99 kB` / `11.58 kB` gzip; `dist/assets/bestiary-*.js` `56.95 kB` / `14.78 kB` gzip; `dist/404.html` copied)
- **4-Viewport Headless Chromium QA (`1440×900`, `1024×768`, `768×1024`, `390×844`):**
  - **0 horizontal overflow** (`scrollWidth === innerWidth`), `h1Count === 1`, **0 console errors**, **0 page errors**, **0 failed network requests** across Bestiary & Garbs/Gear → Treasure Spheres (Dark & Light themes visually verified via screenshots).
  - Live checks confirmed: right dock & Bestiary heading synced at `58`; expanding Day/Difficulty Scaling in Spoiler-Safe mode redacted `"Fang"` → `"Desert Bandit Leader"` (zero leak); `Desmond` showed `Fire Weak`, `Lightning Weak`, `Ice Halved`; `"Infernal Fanatic"` & `"Final Boss Summon Mine"` matched cleanly with zero `"Bhunivelze"` leak; `Treasure Spheres` (`123`) accordions toggled cleanly both unfiltered and filtered (`luxOpenWhileFiltered: true → false`), `Gold Dust` showed `4,800 Gil`, Command Palette `"White Strap Treasure Sphere"` focused `#sph-ddn-25` (`Resist Fog +100%`), and switching tabs cleared `pendingSphereFocus` cleanly (`afterManualReturnActiveId: null`).
