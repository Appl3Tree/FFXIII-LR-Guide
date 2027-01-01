# Lightning Returns: Final Fantasy XIII — 6-Persona Independent Multi-Pass Review & Remediation Log

**Repository:** `FFXIII-LR-Guide` (`VITE_GUIDE_SLUG=ff13-lr`)  
**Review Methodology:** Three independent read-only review agents (`LRReviewCodePerfA11y`, `LRReviewDesignContent`, `LRReviewSecurity`) audited the build across all 6 required specialist personas prior to Browser QA. Every Critical, High, and Medium finding (plus actionable Low findings) was remediated across three isolated parallel slices (`LRFixDataAndSpoiler`, `LRFixShellModalsCss`, `LRFixAllViews`) and verified by the parent integration gate.

---

## Summary Scorecard

| Pass | Specialist Role | Critical | High | Medium | Low | Status After Remediation |
|---|---|---:|---:|---:|---:|---|
| 1 | Senior Full-Stack Developer | 1 | 3 | 5 | 1 | All Critical/High/Medium/Low Resolved |
| 2 | Principal UI/UX Designer | 0 | 2 | 4 | 1 | All High/Medium/Low Resolved |
| 3 | Veteran FF 100% Completionist & Fact-Checker | 1 | 2 | 2 | 1 | All Critical/High/Medium/Low Resolved |
| 4 | Application Security Engineer (`security-reviewer`) | 0 | 1 | 4 | 6 | All High/Medium + Key Lows Resolved |
| 5 | Performance Engineer | 1 | 2 | 2 | 1 | All Critical/High/Medium/Low Resolved |
| 6 | QA & Accessibility Engineer | 1 | 5 | 3 | 1 | All Critical/High/Medium/Low Resolved |

---

## Pass 1 — Senior Full-Stack Developer (`LRReviewCodePerfA11y`)

1. **[Critical] `src/components/ui/BackupModal.tsx:22-35, 86-91` — Unhandled exceptions in `handleDownload` & `handleReset` could unmount React tree.**
   - *Fix:* Wrapped both `exportBackup()` and `resetProgress()` in `try/catch` blocks surfacing plain-English inline alerts.
2. **[High] `src/components/ui/BackupModal.tsx:52, 68-91` — Auth-generation race guard read at execution time instead of capture time; transient modal state retained on close.**
   - *Fix:* Captured `openedAuthGenRef` and async `sessionRef` when modal opens; passed captured generation to `importBackup` and `resetProgress`; cleared transient state on open/close.
3. **[High] `src/components/ui/BackupModal.tsx:58-65` & `src/lib/storage.ts:451-539` — Backup import error messages leaked internal field names, `JSON`/`object`/`array`, `ff13-lr` slug, and raw untrusted keys.**
   - *Fix:* Replaced partial regex with explicit `toFriendlyImportError` mapper returning fixed plain-English copy; stripped raw `${k}` interpolation from `storage.ts`.
4. **[High] `src/App.tsx:624-641` — `SyncConflictModal` could stack simultaneously atop `AuthSyncModal`.**
   - *Fix:* Auto-closed `AuthSyncModal` on successful sign-in/sign-up/Google sign-in and auto-cleared `activeModal` whenever `conflict` becomes non-null.
5. **[Medium] `src/data/bestiary.ts:236, 366, 1227, 1285` — Internal `"Verified"` jargon appeared in client Bestiary copy.**
   - *Fix:* Rewrote all four notes into natural player-facing prose and added a regression check in `scripts/audit-data.mjs`.
6. **[Medium] `src/data/daysWalkthrough.ts` — Seven multi-day Side Quest `checkIds` (`sq-11`, `sq-15`, `sq-28`, `sq-26`, `sq-65`, `sq-59`, `sq-18`) duplicated on non-completion blocks.**
   - *Fix:* Retained each quest ID strictly on its terminal completion block while keeping `linkedQuestId` on earlier blocks; added uniqueness check in `scripts/audit-data.mjs`.
7. **[Medium] `src/components/views/ClockworkHubView.tsx:266, 276` — Active Day Hero rendered `summary` and `cutoffWarning` without `cleanSpoilerText`.**
   - *Fix:* Wrapped both strings in `cleanSpoilerText(..., spoilerSafe)`.
8. **[Medium] `src/components/views/GarbsGearView.tsx:36-43` & `ClockworkHubView.tsx:194-202` — Guard unrecognized anchor fallback & wire Canvas/LastOne cutoff jumps.**
   - *Fix:* Guarded `indexInTab < 0`, added `'abl-'` prefix support, wired `onJumpToCanvas` / `onJumpToLastOne`, and verified every `targetAnchorId` in `scripts/audit-search.mjs`.
9. **[Medium] `src/hooks/useGuideProgress.tsx:90-97` & `src/main.tsx:14-21` — Legacy guest record detection & multi-account theme flash.**
   - *Fix:* Checked legacy unscoped key in `hasScopedLocalRecord(null)` and mirrored active theme to non-sensitive `ff13-lrGuide.theme` for `applyInitialTheme()`.
10. **[Low] Triplicated `Noel`/`Snow` spoiler regexes & dead `SpoilerString` / unused `gear-notes` key.**
    - *Fix:* Consolidated all spoiler rules into `src/lib/spoiler.ts`, deleted unused `SpoilerString`, and rendered `<ScratchpadBox noteKey="gear-notes" />` in `GarbsGearView`.

---

## Pass 2 — Principal UI/UX Designer (`LRReviewDesignContent`)

1. **[High] `src/data/daysWalkthrough.ts:743, 783` & `ScheduleWalkthroughView.tsx:395-403` — `day08-02` (`cop-04`) and `day09-01` (`cop-83`) routed Canvas of Prayers IDs to `SideQuestsView`.**
   - *Fix:* Passed `onJumpToCanvas` into `ScheduleWalkthroughView` and branched `cop-*` IDs to `"Open Linked Canvas Prayer"`.
2. **[High] Six `role="tablist"` groups lacked WAI-ARIA roving `tabIndex`, arrow-key navigation, and `role="tabpanel"` wiring.**
   - *Fix:* Implemented shared `handleTabListKeyDown` + roving `tabIndex` + `aria-controls`/`role="tabpanel"` on `ScheduleWalkthroughView`, `GarbsGearView`, `ClockworkHubView`, and `AuthSyncModal`; converted pure filter bars (`SideQuestsView`, `CanvasView`) to `role="group"` + `aria-pressed`.
3. **[Medium] `src/index.css:68, 71` — Dark Mode destructive button (`#fff5f7` on `#e11d48`) measured `4.40:1` (< `4.5:1` AA).**
   - *Fix:* Darkened `.dark --accent-crimson` to `#be123c` (`5.88:1` AA).
4. **[Medium] `ClockworkHubView.tsx:373, 408-415` & `src/index.css:43` — Interactive Hub cards (`1.48:1`–`1.87:1`) and Light Mode `--border-brass` (`2.84:1`) fell below WCAG 1.4.11 `3:1`.**
   - *Fix:* Applied `border-[var(--border-control)]` to interactive Hub cards and darkened Light Mode `--border-brass` to `#8a6526` (`4.23:1`).
5. **[Medium] `DoomsdayClockCrest.tsx:25, 58-59, 99` — Static crimson pointer overlapped `'XIII'` and Day 14 pointed the brass spire to `'I'`.**
   - *Fix:* Clamped `dialIndex = clampedDay >= 13 ? 0 : clampedDay`, shortened crimson pointer tip to `L40 18`, and updated `'XIII'` fill to `var(--accent-crimson-strong)`.
6. **[Medium] `App.tsx` & `ScheduleWalkthroughView.tsx` — Play-along route lost scroll position on cross-view jumps and multi-quest `checkIds` lacked inspect links.**
   - *Fix:* Added sticky `returnOrigin` (`"← Return to Day X Schedule"`) banner in `App.tsx` and compact inspect buttons beside `sq-*` / `cop-*` / `ach-*` pills.
7. **[Low] Horizontal `overflow-x-auto` SVG/table wrappers lacked keyboard-focusable scroll regions & active-day auto-centering.**
   - *Fix:* Added `tabIndex={0} role="region" aria-label="..."` and auto-centered `activeDay` inside `ScheduleMatrixSvg`.

---

## Pass 3 — Veteran FF 100% Completionist & Fact-Checker (`LRReviewDesignContent`)

1. **[Critical] Unredacted spoilers (`Fang`, `Sazh`, `Grendel`, `Parandus`, `Vanille`) leaked in default Spoiler-Safe Mode across `ClockworkHubView`, `achievements.ts`, `bestiary.ts`, `daysWalkthrough.ts`, and `sideQuests.ts`.**
   - *Fix:* Consolidated all spoiler rules into `src/lib/spoiler.ts` (including guarded `Fang` lookbehind preserving `Chipped Fang`, `Sinister Fang`, `Gale Fang`, and `Hades' Fang`), added `conditionReal` on `ach-lr-09` and `spoilerSafeName` on `enemy-grendel`/`enemy-parandus`, and expanded `scripts/audit-search.mjs` spoiler leak assertions.
2. **[High] Incorrect `Bhunivelze+` trigger rule claimed clearing the Ultimate Lair or Hard Mode was required.**
   - *Fix:* Corrected across `daysWalkthrough.ts`, `bestiary.ts`, `spoiler.ts`, and `docs/CONTENT_VERIFICATION.md`: on Clear-Save NG+ (any difficulty), unlocking the Extra Day (reaching Day 14) automatically upgrades the Final Boss to 2-phase `Bhunivelze+` regardless of Ultimate Lair completion; ending on Day 13 keeps standard 4-form `Bhunivelze`.
3. **[High] `src/data/bestiary.ts:127` — `Goblot` listed `'Niblet Hairball'` instead of `'Goblot Hairball'`.**
   - *Fix:* Updated `enemy-goblot.normalDrops` to `'Goblot Hairball'`.
4. **[Medium] `src/data/gearAndShops.ts` — `Purple Lightning` wrong region (`Wildlands` -> `Luxerion`), `Nightmare` missing `Flame Lv.3` locked ability, `Siegfried` auto-abilities corrected (`Physical & Magic Resistance +15%`, `Strength +80`), and Head Accessory count comment fixed (`46` -> `56`).**
   - *Fix:* Applied all four corrections in `src/data/gearAndShops.ts`.
5. **[Medium] `src/data/gearAndShops.ts` & `GarbsGearView.tsx` — Encyclopedia gaps (Abilities & Sorcery Synthesis reference, 18 missing individual monster Canvas materials & key items, `Organic Carapace` count `×10` -> `×6`, Adornments 50-milestone summary).**
   - *Fix:* Added 7th `Abilities & Synthesis` tab (`LR_ABILITIES_GUIDE`), expanded `LR_ITEMS` with all 24 individual monster Canvas drops (fixing `Organic Carapace` to `×6`), key quest items, and Adornments 50-milestone guidance, and indexed all new entries in `src/lib/search.ts`.
6. **[Low] `The Avid Reader` (`sq-13`) missed Mitka (`05:00–01:00`), `Dull Grudge Knife`, and returning the read journal to Ranulph after *Buried Passion*; Day 14 `Holy Revelations` unlabeled as Adornment.**
   - *Fix:* Updated `sideQuests.ts` and `daysWalkthrough.ts`.

---

## Pass 4 — Application Security Engineer (`LRReviewSecurity`)

1. **[High] `src/components/ui/BackupModal.tsx:55, 70-96` — Cross-account auth-generation guard bypassed at execution time + unhandled exceptions.**
   - *Fix:* Captured `openedAuthGenRef` on modal open, guarded async `FileReader`, and wrapped `handleDownload` & `handleReset` in `try/catch`.
2. **[Medium] `firestore.rules:18, 34-36, 47-49` — Missing server-side bounds on `checked` values, `activeScopes`, `routeBookmark` pattern, `reviewedCutoffs` allowlist, and `notes`/`preferences` sizes.**
   - *Fix:* Tightened `firestore.rules` (`p.size() <= 8`, `routeBookmark` regex + `<= 87`, `reviewedCutoffs` allowlist `<= 6`, `activeScopes` allowlist `1..6`, `checked.size() <= 500` + `values().hasOnly([true])`, `notes.size() <= 50`).
3. **[Medium] `src/components/ui/AuthSyncModal.tsx` — Plaintext password/email retained across close, tab switch, Google sign-in, and sign-out.**
   - *Fix:* Cleared `password` on close, tab switch, and Google sign-in; cleared both `email` and `password` on sign-out.
4. **[Medium] `vite.config.ts:5, 10-21` — CSP `guideSlug` parity, production `'unsafe-inline'`, Firebase `frame-src 'self'`, `worker-src 'none'`, and `upgrade-insecure-requests`.**
   - *Fix:* Matched `configuredSlug === 'ff13-lr'`, gated `'unsafe-inline'` to `development`, removed `'self'` from Firebase `frame-src`, added `worker-src 'none'` and production `upgrade-insecure-requests`.
5. **[Medium] `.github/workflows/deploy.yml` — Mutable action tags and missing dependency audit step.**
   - *Fix:* Pinned all 4 GitHub Actions to immutable 40-char commit SHAs, added `npm audit --omit=dev --audit-level=high`, and created `.github/dependabot.yml`.
6. **[Low] Hardening applied:** Added `<meta name="referrer" content="strict-origin-when-cross-origin" />` to `index.html`; cleared synced local storage entries on clean sign-out in `useGuideProgress.tsx`; added strict character allowlist & fast-path size check in `storage.ts`; enforced 10-char signup minimum + fail-closed `formatAuthError`; added `*firebase-adminsdk*.json`, `*.p12`, `*.pfx`, and Firebase debug logs to `.gitignore`.

---

## Pass 5 — Performance Engineer (`LRReviewCodePerfA11y`)

1. **[Critical] Initial `index-*.js` was `337.3 kB` (`93.0 kB` gzip) due to eager dataset imports via `progressIds.ts`, `ClockworkHubView.tsx`, and non-lazy modals.**
   - *Fix:* Split `getProgressLabel` into `src/data/progressLabels.ts`, extracted lightweight `src/data/dayMeta.ts`, and `React.lazy`-loaded all 4 modals (`AuthSyncModal`, `BackupModal`, `CommandPalette`, `SyncConflictModal`).
2. **[High] `GarbsGearView.tsx` recomputed all catalog filters on every keystroke.**
   - *Fix:* Precomputed lowercase search haystacks once at module load and filtered only the active tab.
3. **[High] `LastOnesLairView` eagerly pulled 55 KB `bestiary.ts` and `NgPlusTrophiesView` eagerly pulled 122 KB `gearAndShops.ts`.**
   - *Fix:* Added `bestiaryId` directly to `LastOneEntry` and extracted `src/data/forgeRules.ts`.
4. **[Medium] `.dark body::before` promoted a 3× DPR full-viewport GPU layer (`transform: translateZ(0)`); view filters re-ran on every checkbox toggle.**
   - *Fix:* Removed `transform: translateZ(0)` from `.dark body::before`, precomputed view search haystacks, and gated `state.checked` memo dependencies on `uncheckedOnly`.
5. **[Low] `DoomsdayClockCrest` & `ScheduleMatrixSvg` minor per-render allocations.**
   - *Fix:* Hoisted static 13-hour Roman dial coordinates to module level and used a `Set` for `CUTOFF_DAYS`.

---

## Pass 6 — QA & Accessibility Engineer (`LRReviewCodePerfA11y`)

1. **[Critical] `ModalShell.tsx` & `App.tsx` mobile drawer focus traps failed when `activeElement === dialog` or `focusables.length === 0`, and omitted `body` scroll lock.**
   - *Fix:* Fixed edge-case focus wrapping, switched to `getClientRects().length > 0`, ignored `e.isComposing`, locked `document.body.style.overflow = 'hidden'`, and wired `aria-describedby`.
2. **[High] Six `role="tablist"` groups lacked WAI-ARIA keyboard pattern.**
   - *Fix:* Implemented roving `tabIndex` + arrow-key navigation + `role="tabpanel"` (and `role="group"`/`aria-pressed` on filter bars).
3. **[High] Dark Mode crimson CTA (`4.40:1`) and Light Mode Bestiary affinity chip (`opacity-85` -> `4.36:1`) failed WCAG AA `4.5:1`.**
   - *Fix:* Darkened `.dark --accent-crimson` to `#be123c` (`5.88:1`) and removed `opacity-85` on `BestiaryView` affinity chip labels (`6.09:1`).
4. **[High] `CommandPalette` keyboard navigation broke when Tabbing to `Clear`/`Close`, and `aria-controls` referenced unmounted listbox.**
   - *Fix:* Handled `ArrowDown`/`ArrowUp`/`Home`/`End` on the container, added `onMouseDown={(e) => e.preventDefault()}` on options, and conditionally set `aria-controls`.
5. **[High] 25+ interactive controls missed 44px mobile touch targets.**
   - *Fix:* Applied `.lr-touch-target` across view tabs, Clear buttons, Bookmark/Jump/Drop chips, `SpoilerText` toggle, and modal controls.
6. **[Medium/Low] Skip-link target `#main-content` missing `tabIndex={-1}`, `ScrollToTopButton` focus recovery, `SpoilerText` stale reveal on day switch, SVG scroll container keyboard access, and `.lr-boss-bar` `overflow: hidden` around `<select>`.**
   - *Fix:* Added `tabIndex={-1}` on `<main>`, focused `#main-content` on scroll-to-top, reset `SpoilerText` on `[safe, real, spoilerSafe]` change, added `tabIndex={0} role="region"` on horizontal wrappers, and removed `overflow: hidden` from `.lr-boss-bar`.

---

## T2-04 Independent Multi-Pass Review (`ReviewLR_T204` — Bestiary Variants & 123-Sphere Regional Treasure Atlas)

| ID | Severity | Location | Finding | Resolution |
|---|---|---|---|---|
| **T204-01** | **Critical** | `src/data/treasureSpheres.ts` | 28 sphere `itemEffect` / `ngPlusOutcome` summaries diverged from `gearAndShops.ts` (7 Dead Dunes status-resist armbands scrambled, 4 Wildlands `Auto En*` bracelets, 3 Temple Ruins armbands, 13+2 Head Accessories, `Gold Dust` `4,800 Gil`, `Refresher`, `Phoenix Down`). | Reconciled all 28+ sphere descriptions verbatim against `gearAndShops.ts` and added an automated Head/Arm slot parity check in `scripts/audit-data.mjs`. |
| **T204-02** | **Critical** | `src/components/views/BestiaryView.tsx:268` | `BESTIARY_SCALING_NOTES.extinctionPoolNotes` rendered raw without `cleanSpoilerText`, leaking `"Fang"` when `spoilerSafe === true`. | Wrapped `extinctionPoolNotes` (and Arena/Story/Sphere lock labels) in `cleanSpoilerText(..., spoilerSafe)`; verified zero leak in live Chromium. |
| **T204-03 / 07** | **High / Med** | `src/components/views/TreasureSpheresPanel.tsx` | Controlled `<details open={autoExpandAll || openRegions[r]}>` fought native `<summary>` toggles, hid chevrons via `list-none`, and skipped regional `<h3>` outline headings. | Replaced with accessible `<section aria-labelledby>` + `<h3><button aria-expanded aria-controls>` accordions with `<ChevronUp>`/`<ChevronDown>` and clean filter-transition expansion. |
| **T204-04** | **High** | `GarbsGearView.tsx`, `TreasureSpheresPanel.tsx` | `pendingSphereFocus` stored `string | null` and was not cleared in `switchTab`, replaying stale focus on manual return and skipping repeat jumps to the same sphere. | Switched to `SimpleJumpRequest` (`{ anchorId, nonce }`) guarded by `handledNonceRef`, and cleared `pendingSphereFocus` inside `switchTab`. |
| **T204-05** | **High** | `src/data/treasureSpheres.ts` | 4 Global Canvas key items (`Moogle Dust`, `Old-Fashioned Photo Frame`, `Broken Gyroscope`, `Golden Scarab`) were labeled `Side Quest`. | Updated all 4 to `Key Item · Global Canvas of Prayers (...)`. |
| **T204-06** | **High** | `sideQuests.ts`, `ClockworkRightDock.tsx`, `lastOnesAndLair.ts`, `gearAndShops.ts` | Cross-file drift after Bestiary expansion (`sq-31` Desmond weakness, dock hardcoded `56 Enemies`, `Niblet Ω`/`Gremlin Ω`/`Skata'ne Ω` notes, `Gremlin` Hard Malistone condition). | Synced `sq-31`, bound dock to `BESTIARY_TOTAL_COUNT`, updated `lo-02`/`lo-05`/`lo-23`, and updated `enemy-gremlin` Hard Malistone to `Mythril (Hard Ω)`. |
| **T204-08..12** | **Med / Low** | `bestiary.ts`, `BestiaryView.tsx`, `audit-data.mjs`, `treasureSpheres.ts` | Story variants disappeared under regional/category filters; bibliography names (`Brakkis`/`Krystal109`/`Piggyback`/`TrueAchievements`) & `MQ` shorthand in player text; uncanceled rAF in `jumpToBaseSpecies`; `TREASURE_SPHERE_REGION_META` omitted from audit; unexplained `(Keep +5)`. | Added `region` to `StoryEncounterVariantEntry` + category/region filtering, rewrote into plain 13+ player voice (`0` voice candidates), canceled nested rAF on re-call/unmount, added `TREASURE_SPHERE_REGION_META` + accessory parity to `audit-data.mjs`, and glossed `Defender Lv. 1 (reduces flinching when hit)`. |
