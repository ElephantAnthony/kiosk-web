# SEN-16 final source audit

Reviewed source 015f7dd8ce8f59289c30e826db2ec575816ce818, V2 tree identical to tested 478a102. [CI 46373133246](https://github.com/ElephantAnthony/kiosk-web/actions/runs/46373133246): 95 tests and all five jobs passed. No CI run for 015f7dd. [Evidence](../evidence/runs/SEN-14-pass-46373133246.md). Review is targeted, not an exhaustive penetration test or independent certification.

## Observed implementation and limitations

| Severity | Finding | Source / disposition |
|---|---|---|
| High for public deployment | No admin login rate limiting, MFA, TLS deployment or account lifecycle | admin/AdminSecurity.java, docker-compose.yml; local-only scope, production gate not met |
| Medium | Maximum Retry-After can overflow delay+1 timer | analytics-sdk/sdk.ts, transport.ts; clamped timer argument and regression test PASS in CI 46376680962 |
| Medium | Session start response loss may leave an orphan; order draft not persisted on reload | session/SessionService.java, kiosk/machine.ts; contract change needed, deferred |
| Medium | Full outbox getAll and sort per drain, no retention/load test | analytics-sdk/outbox.ts; deferred pending retention policy and workload |
| Medium | Cash/card gesture checks are local UI practice, not server-authoritative | brands/yellow/YellowStages.tsx, grading/SubmissionRequest.java; documented scope, no real payment |
| Low | Generic request errors limit learner-specific feedback | common/ApiExceptionHandler.java; avoids exposing details, future typed error codes |
| Low | Branded screen components and layered CSS are dense; only tested flows have accessibility evidence | YellowStages.tsx, DoranDetail.tsx, branded-accessibility.spec.ts; no full WCAG certification |
| Low | Mutable image tags and local demo only | docker-compose.yml; deployment reproducibility beyond local CI unverified |

No critical defect identified in inspected paths; this is not proof of absence. GradingService locks owned row and atomically stores completion/result; OrderGrader normalizes sorted option IDs and quantities; SubmissionRequest uses Bean Validation; Flyway V1-V3 enforce keys, ranges and consistency. EventService validates ownership, version, batch and identity in transaction; EventSdk deletes only exact ACK; IndexedOutbox assigns sequence and event in one transaction. AdminSecurity separates context, BCrypt and CSRF; FunnelRepository aggregates one row per session. XState freezes payload and gates retry/cancel. Compose loopback and healthchecks verified by CI. Tests include real PostgreSQL, four scenario journeys, eight recovered events, admin smoke, accessibility and V1 reproduction.

## V1 and main
Compared Git blob SHA for 195 files in each tree: baseline 9477fe7 and 015f7dd. Scope: introapp, megacoffeeapp, mcdonaldapp, kiosk_web, dataapp, templates, static; root manage.py, data.py, requirements.txt, package.json, package-lock.json; excludes caches and .DS_Store. 194 equal, zero added/deleted, only mcdonaldapp/tests.py changed (characterization of shared cart). Generated environment removal is outside comparison. Main e0cb5cd (PR #96), read only; unchanged by current task.

## Evaluation of verified prototype (not individual skill)
| Category | Points | Reason |
|---|---:|---|
| Problem/value | 8/10 | Clear digital literacy problem, no learner study |
| Backend | 17/20 | Service/repository, DTO validation, transaction, idempotency; no start idempotency or operational error handling depth |
| Database | 13/15 | Constraints, real PostgreSQL and indexes; no workload/retention validation |
| Frontend | 12/15 | Four scenarios, branded UI and explicit machine; visual whitespace, draft recovery and dense styling |
| Reliability | 8/10 | Frozen retries and durable ACK recovery; untested termination/storage and outbox scale |
| Tests | 13/15 | 96 passing tests, integration/browser evidence; no load, multi-browser or exhaustive coverage |
| Security/accessibility | 3/5 | Ownership, CSRF, BCrypt, axe/touch checks; no public deployment security or participant testing |
| Documentation | 4/5 | README, ADRs, evidence; inline gallery now registered; documentation score retained |
| Harness | 4/5 | Prompt gates, traceable corrections; repeated handoffs and CI gaps |
| Total | 82/100 | Strong verified local prototype, not production-ready |

Visual scores retained Yellow 80 and Doran 81; no new visual design changes. No percentile, learner improvement or individual implementation ability claim.

## Screenshot handoff
Browser ZIP independently hashed: f3930501d75d643c92b3528fbe4733c83ac8f5edc261be6c7f03a9a1311a1b7c. Extracted 16 original JPEGs (1080x1920) with manifest, no generated mockups. ZIP local handoff target docs/evidence/images/sen14. Gallery anchor in README must be replaced only once files exist remotely. Current connector cannot ingest local binary file references; no inline image completion claim.

## Final gate
Application CI 46376680962 passed all five jobs and 96 tests, including the new timer regression. User upload 8e36286 supplies all 16 screenshots. Local SHA-256 and remote Git blob identity checks match the original report for all 16. README gallery added. Local prototype gate closed; production readiness not claimed. Do not modify main or V1.
