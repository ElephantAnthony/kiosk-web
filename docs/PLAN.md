# SENIOSK V2 plan

| Execution | Deliverable | State |
|---|---|---|
| 00 | Baseline, hygiene and harness | PASS |
| 01 | Spring / React foundation | PASS |
| 02 | Scenario contract / isolated sessions | PASS |
| 03 | Server grading / completion | PASS |
| 04 | Kiosk UI / fixture extension | PASS |
| 05 | Durable event ingestion / SDK | PASS: 45777346496 |
| 06 | Administrator / cohort funnel | PASS: 45920332880 and verified capture |
| 07 | Final release audit / screenshots / documentation | PASS: CI 45922321237, verified captures and release docs |

## FINAL CHECKPOINT
- Branch portfolio/seniosk-v2; main baseline 9477fe7ac6ebae0fbc2393d91dd7d1b0fc10756d preserved.
- Application/test source 09ff9d7af30907c4d9e713524b6d040eb9beea04. Admin gate source 83d4f80 and capture commit 64c4e16694f916dcb07ccfaaba82a31b90ab2028.
- Admin final CI 45920332880 all 5 jobs PASS, Java 48, Vitest 23, Chromium 10, V1 1; actual admin JPEG verified. Final capture/axe change passed CI 45922321237. 
- Final CI 45922321237: all five jobs PASS, 82 tests, six additional verified images. M1 application/test scope complete; evidence and README linked. Future work requires new scope and independent verification.
- [Checklist](release/CHECKLIST.md) / [review](release/REVIEW.md) / [evidence](evidence/INDEX.md) / [prompt](prompts/SEN-07.md).
- Out of scope: operational deployment, real participant experiments, bulk performance. Existing limitations in [security](release/SECURITY.md). Historical checkpoints and failures preserved in evidence and Git history.

- [Final release evidence](evidence/runs/SEN-07-pass-45922321237.md). Main unchanged; final documentation commit has the same application/test tree as tested source.

## SEN-08 / ACTIVE - yellow cafe visual prototype
- Scope: add a separate fictional cafe inspired by the approved yellow kiosk layout, original vector product art, paginated catalog, cart summary and simulated countdown display. Preserve M1 fixtures, machine, server contracts and grading.
- Acceptance: catalog exposes the new fixture, menu/category/page navigation works, generic mission completes with 100% server grade, existing scenarios still pass and keyboard/contrast remain usable.
- Initial implementation uses illustrative prices and fictional branding; no real brand assets. Packing remains per line, existing option/cart/payment workflow retained; countdown is informational and starts from existing active session time. Full reference fidelity and brand authorization are not verified.
- Verification: NOT_RUN locally (GitHub DNS unavailable in execution container). CI and browser verification required before release. M1 historical checkpoint remains unchanged.

### SEN-08 visual refinement
- Previous CI 45944926832: frontend/backend/legacy/secret scan passed; compose failed generic catalog browser test because a literal menu label containing parentheses was treated as regex. Dedicated yellow navigation passed.
- Refine dedicated kiosk surface, product SVG shading and toppings, cart table and yellow action styling. Preserve accessibility controls, machine and server contracts. Change generic menu locator to literal matching and capture actual yellow browser menu in CI.
- Verification: NOT_RUN in current editing environment; next action inspect new CI, screenshot and full mission completion before release.

### SEN-08 full checkout visual implementation
- Previous CI 45945648427 completed successfully. New scope: independent option, cart, payment selection, simulated terminal and completion receipt; separate learning result; direct cart quantity with guarded machine event and existing CART_EDITED telemetry. Preserve server payload and grading.
- Product photo paths support original generated WebP assets with vector fallback; binary assets are supplied separately because current GitHub connector accepts blob text/base64 but cannot ingest container file references directly. No actual coupon functionality or real payment. Prices remain illustrative. Full screenshot comparison pending.
- Verification: NOT_RUN locally. Added browser journey with server grade and stage screenshots; CI required.

### SEN-08 asset integration verification
- User uploaded all 12 generated drink WebP assets and card terminal WebP in c346fcd. Verified paths in remote tree.
- CI 45947029276 retry: Docker dependency resolution recovered; 11 browser tests passed, 1 failed because dedicated test used double-escaped parentheses in menu locator. Fix literal locator, assert all 12 photos and terminal decode in browser. New CI pending; visual inspection still required.

## SEN-09 / ACTIVE - Doran Burger kiosk
- Approved muted white/gray kiosk with burgundy prices and yellow action buttons; original fictional brand. Preserve old Doran and cafe fixtures, add 21-menu doran-burger-lite fixture with set options and server mission. Use existing shared machine/checkout, guarded preferred packing and product switch. No real payments, coupons, loyalty, or invented order numbers. Set side/drink changes are supported; partial bundles are not yet offered.
- Add dedicated menu, packing, product detail/customization, shared receipt and terminal with Doran theme. Original SVG fallback and local WebP paths; photorealistic binary assets not yet committed. Browser journey and captures added; verification NOT_RUN locally; CI required.

## SEN-09-Fix / ACTIVE
- Run 45952078834: four jobs passed, Compose services started, Chromium 12 passed / 1 failed. Generic catalog click used a substring regex matching both Doran stores. Repair exact title click. Add portrait capture, cash, required options, cart edit/removal, wrong payment, identical retry and server cancellation coverage; reset image fallback on product identity change.
- New tests NOT_RUN locally. Next: inspect CI, retrieve actual report, verify product WebP assets and compare captures. Do not mark release complete.

## SEN-10 / ACTIVE - portrait visual refinements
- SEN-09 functional gate PASS: CI 46357195281, five jobs, 15 Chromium tests, all four scenarios completed. Historical browser artifact 15347924862.
- Refine portrait grid sizing, sticky Doran order summary, brand start screen, compact options, receipt and terminal guidance; add horizontal viewport and terminal image decoding tests. Preserve state machine and contracts. New CI required.
- Generated 21 independent WebP product images outside repository. Container GitHub DNS unavailable and connector blob creation requires explicit base64 rather than a local file reference; ZIP handoff required. Product image gate pending actual asset commit. Visual score pending new browser capture. No release completion claim.

## SEN-10-Final / ACTIVE
- CI 46358847417 passed all five jobs and 16 browser tests, artifact 15349068070. Downloaded archive SHA-256 verified against provider metadata: 7411e878ad13331d90ff5af38ff613f67b3fdf5bab4ad5be4ca77e381724fa5d. Remote still has zero Doran WebP assets. Local ZIP contains 21 320x320 images; GitHub DNS failed in container. Add strict catalog asset test (expected to fail until assets registered), uniform portrait cafe captures and grade capture. New CI pending. Do not treat missing assets as pass.

## SEN-11-Final / ACTIVE - blocked asset integration
- Latest source 8be38188: run 46362836781, four jobs passed; Compose failed only the strict Doran asset Content-Type assertion; 16/17 browser tests passed. Remote tree still contains 0/21 photos. Local ZIP checked: 21 WebP, each 320x320; git ls-remote failed DNS. Keep strict test and require user asset upload. No final release pass.
- Reviewed actual report 15350408600, 17 named brand captures, all portrait; customization 1920px, cart/terminal 1925-1932px. Improve explicit brand tokens, receipt text, action sizes, terminal spacing and Doran detail. New CSS NOT_RUN, new capture required. Evidence in SEN-11-fail-46362836781.md.

## SEN-11 asset gate / PASS; SEN-12 / ACTIVE
- Source 6c8ad3f, CI 46369608180: five jobs PASS, 17 Chromium tests, 21 WebP checks including HTTP/type/320x320/no fallback. Report 15354435593 independently verified archive digest and 17 portrait captures all 1080x1920. Visual review subjective: Yellow 79/100, Doran 80/100; remaining gaps empty checkout space and inconsistent detail navigation. No user study claim.
- SEN-12 initial increment: selected set options and required choices summary, simulated payment method feedback and focus restoration between choice and terminal, larger payment targets and high contrast fixes. Add brand-specific keyboard, axe, and portrait captures. No real payment, no server/fixture/state machine change. New checks NOT_RUN locally; CI pending. Cash denomination simulation and deeper bundle behavior not implemented in this increment.

## SEN-12 payment practice / ACTIVE
- Source b79eb8f, CI 46371380679: all five jobs and 19 Chromium tests PASS; brand high-contrast menu/option/cart/payment/card/cash audit passed serious/critical axe gate. Report 15355125625. New local tender simulation: coin/note selection, undo/reset, shortage/change, card insert/tag choice, guarded completion, reset on return; existing server cancel and frozen submission unchanged. Only UI practice, no payment data or server tender scoring. Updated existing journeys and accessibility checks. New CI NOT_RUN locally; pending. Visual reevaluation of new tender requires fresh captures.

## SEN-12 payment gate PASS / SEN-13 ACTIVE
- Source 95d79d2, CI 46372041304 all five jobs PASS, Chromium 19 passed (34.5s). Artifact 15354448749 digest independently matched. 35 named brand captures decoded 1080x1920. Local tender UI, card actions and guarded checkout passed tested flows. Exact numeric ledger assertions and full normal-mode axe/touch audit still needed.
- Add normal and contrast audit journeys, exact/short/overpaid ledger assertions, card insert and tag captures, minimum 48px control checks; cart review guidance and larger receipt/tender controls. Existing server/fixture/machine untouched. New CI NOT_RUN. No final release or 85-point claim.

## SEN-13 / SEN-14 verified; SEN-15 documentation
- Source 478a102, CI 46373133246: five jobs PASS, JUnit 22 + PostgreSQL IT 26 + Vitest 25 + Chromium 21 + V1 reproduction 1 = 95 tests. Four scenarios, ADMIN_UI_PASS and OUTBOX_RECOVERY_PASS 8 events observed. Gitleaks 253 commits, no leaks under configured rules. Browser artifact 15356015041, archive independently hashed and 69 named brand captures decoded 1080x1920. See evidence. Normal/contrast exact ledger and minimum touch checks passed; no WCAG certification.
- Main read-only review: e0cb5cd is merge PR #96, 57 commits ahead of initial baseline 9477fe7; relative to tested branch source, main is 1 ahead / 14 behind. Do not modify main or attribute merge to current execution. README update documents current verified scope. New documentation commit CI not yet observed. SEN-16 final assessment pending.

## SEN-16 / ACTIVE - final audit
- Read-only comparison: V2 tree at 015f7dd equals tested 478a102; no CI run for docs-only 015f7dd. Main remains e0cb5cd. V1 scoped tree: 195 files each, 194 identical, only mcdonaldapp/tests.py characterization test differs; no added/deleted files in scope. Scope includes six Django app/project/data directories, templates/static and root manage/data/dependency manifests, excludes caches and generated metadata.
- Verified browser artifact 15356015041 again, 16 representative JPEGs extracted at 1080x1920 with SHA-256 manifest. Binary gallery upload blocked by connector boundary; user ZIP handoff. README gallery anchor added; no broken image links. Final audit and provisional evidence-based score 82/100 recorded.
- Fix maximum Retry-After timer overflow in EventSdk and add regression test; no server/contract changes. New code CI NOT_RUN. Release gate remains open until new CI and actual screenshot upload.

## SEN-16-CLOSE / ACTIVE
- Application gate PASS at 46ff040, CI 46376680962: all five jobs, 22 JUnit + 26 PostgreSQL IT + 26 Vitest + 21 Chromium + 1 legacy = 96. SDK suite 7 tests; new maximum Retry-After regression passed. Four scenario markers, admin UI and eight recovered events observed.
- Remote gallery directory still absent (0/16); Doran product assets 21/21. Main unchanged e0cb5cd. Gallery/hash/link gate BLOCKED until user binary upload. Do not add broken links or mark final close. No application changes required in this checkpoint.

## SEN-16-CLOSE / DONE (local prototype)
- User upload 8e36286: 16 JPEGs and SHA256.md registered. All 16 local JPEG SHA-256 values match manifest and actual report 15356015041 bytes; calculated Git blob SHA-1 matches remote tree for all 16. Archive SHA-256 matches provider. README embeds eight paired stages using existing paths.
- V2 tree identical to tested 46ff040; 96 tests / five jobs PASS in 46376680962. Main e0cb5cd unchanged. Documentation-only close; no new application changes. Local prototype development closed; production readiness, real learner research and known limitations remain out of scope. Next: source comprehension and interview preparation.
